import { randomBytes, createHmac } from "node:crypto";

export function hashPasswordWithSalt(password, userSalt=undefined) {
    const salt = userSalt ?? randomBytes(512).toString('hex');
    const hashedPassword = createHmac("sha512", salt).update(password).digest('hex');

    return { salt, hashedPassword };
};
