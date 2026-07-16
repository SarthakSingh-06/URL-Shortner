import jwt from "jsonwebtoken";
import { userTokenSchema } from "../validations/token.validation.js";
import "dotenv/config";

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

export async function createUserToken(payload) {
    const validationResult = await userTokenSchema.safeParseAsync(payload);
    if (validationResult.error)
        throw new Error(validationResult.error.format());

    const payloadValidatedData = validationResult.data;
    const token = jwt.sign(payloadValidatedData, JWT_SECRET_KEY);
    return token;
};

export function validateUserToken(token) {
    try{
        const decoded = jwt.verify(token, JWT_SECRET_KEY);
        return decoded;
    } catch{
        return null; // invalid token
    };
};
