import  db from "../db/index.js";
import { urlsTable } from "../models/url.model.js";
import { nanoid } from "nanoid";
import { eq } from "drizzle-orm";

export async function insertShortURL(url, userId, shortCode = undefined) {
    const [result] = await db.insert(urlsTable).values({
        targetURL: url,
        shortURL: shortCode ?? nanoid(6),
        userId: userId,
    }).returning({
        URL_ID: urlsTable.id,
        shortURL: urlsTable.shortURL,
        targetURL: urlsTable.targetURL
    });
    return result;
};

export async function findTargetURL_ByShortCode(shortCode) {
    const [target] = await db
    .select({
        targetURL: urlsTable.targetURL
    })
    .from(urlsTable)
    .where(eq(urlsTable.shortURL, shortCode));

    return target;
};

export async function getURLsByUserID(userId) {
    const all_URLs = await db.
    select({
        id: urlsTable.id,
        shortURL: urlsTable.shortURL,
        targetURL: urlsTable.targetURL
    })
    .from(urlsTable)
    .where(eq(urlsTable.userId, userId));

    return all_URLs;
};
