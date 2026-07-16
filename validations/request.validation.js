import { z } from "zod";

export const signupPostRequestBodySchema = z.object({
    firstName: z.string(),
    lastName: z.string().optional(),
    email: z.email(),
    password: z.string().min(8) // min-length is 8
});

export const loginPostRequestBodySchema = z.object({
    email: z.email(),
    password: z.string()
});

export const shortenPostRequestBodySchema = z.object({
    url: z.url(),
    code: z.string().optional() // short code for URL
});
