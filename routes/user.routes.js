import "dotenv/config";
import express from "express";
import db from "../db/index.js";
import { userTable } from "../models/user.model.js";
import { hashPasswordWithSalt } from "../utils/hash.js";
import { createUserToken } from "../utils/token.js"
import {
    signupPostRequestBodySchema,
    loginPostRequestBodySchema
} from "../validations/request.validation.js";
import {
    findUserByEmail,
    getUserSaltAndHashedPasswordByEmail,
    insertUserAndGetId
} from "../services/user.service.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
    const validationResult = await signupPostRequestBodySchema.safeParseAsync(req.body);
    if ( validationResult.error )
        return res.status(400).json({ error: validationResult.error.format() });

    const { firstName, lastName, email, password } = validationResult.data;

    const existingUser = await findUserByEmail(email);

    if (existingUser)
        return res.status(400).json({ error: `user with email ${email} already exists` });

    const { salt, hashedPassword } =  hashPasswordWithSalt(password);

    const newUser = await insertUserAndGetId({firstName, lastName, email, salt, hashedPassword});

    return res.status(201).json({ status: "success", userId: newUser.id });
});

router.post("/login", async (req, res) => {
    const validationResult = await loginPostRequestBodySchema.safeParseAsync(req.body);
    if (validationResult.error)
        return res.status(400).json({ error: validationResult.error.format() });

    const { email, password } = validationResult.data;

    const existingUser = await findUserByEmail(email);
    if (!existingUser)
        return res.status(400).json({ error: `user with email ${email} does not exist` });

    const existingUserCredentials = await getUserSaltAndHashedPasswordByEmail(email);
    const { hashedPassword: newHash } = hashPasswordWithSalt(password, existingUserCredentials.salt);

    if (newHash !== existingUserCredentials.password)
        return res.status(400).json({ error: "Invalid password!" });

    const token = await createUserToken(existingUser);

    return res.status(200).json({ status: 'success', token });
});

export default router;
