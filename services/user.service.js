import db from "../db/index.js";
import { userTable } from "../models/user.model.js";
import { eq } from "drizzle-orm"

export async function findUserByEmail(email) {
    const [existingUser] = await db
    .select({
        id: userTable.id,
        firstName: userTable.firstName,
        lastName: userTable.lastName,
        email: userTable.email,
    })
    .from(userTable)
    .where(eq(userTable.email, email));

    return existingUser;
};

export async function getUserSaltAndHashedPasswordByEmail(email) {
    const [existingUser] = await db
    .select({
        salt: userTable.salt,
        password: userTable.password,
    })
    .from(userTable)
    .where(eq(userTable.email, email));

    return existingUser;
};

export async function insertUserAndGetId({firstName, lastName, email, salt, hashedPassword}) {
    const [newUser] = await db.insert(userTable).values({
        firstName, lastName, email, salt, password: hashedPassword
    })
    .returning({ id: userTable.id });

    return newUser;
}
