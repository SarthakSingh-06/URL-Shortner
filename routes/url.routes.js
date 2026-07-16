import express from "express";
import db from "../db/index.js";
import { ensureAuthenticated } from "../middlewares/auth.middleware.js"
import { insertShortURL, findTargetURL_ByShortCode, getURLsByUserID } from "../services/url.service.js"
import { shortenPostRequestBodySchema } from "../validations/request.validation.js";
import { urlsTable } from "../models/url.model.js";
import { eq, and } from "drizzle-orm";

const router = express.Router();

router.post("/shorten", ensureAuthenticated, async (req, res,) => {
    const validationResult = await shortenPostRequestBodySchema.safeParseAsync(req.body);
    if (validationResult.error)
        return res.status(400).json({ error: validationResult.error.format() });

    const { url, code } = validationResult.data;
    const result = await insertShortURL(url, req.user.id, code);

    return res.status(201).json({ status: "success", ...result });
});

router.get("/my_urls", ensureAuthenticated, async (req, res) => {
    const all_URLs = await getURLsByUserID(req.user.id);
    return res.status(200).json(all_URLs);
});

// these kind of dynamic routes must always be at the last or end of the code file
router.delete("/:id", ensureAuthenticated, async (req, res) => { // delete by URL id
    await db
    .delete(urlsTable)
    .where(and(
        eq(urlsTable.id, req.params.id),
        eq(urlsTable.userId, req.user.id)
    ));
    return res.status(200).json({ deleted: true });
});

router.get("/:shortURL", async (req, res) => {
    const shortURL = req.params.shortURL;
    const target = await findTargetURL_ByShortCode(shortURL);
    if (!target)
        return res.status(404).json({ error: "Invalid URL provided" });

    res.redirect(301, target.targetURL);
});

export default router;
