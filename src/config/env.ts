import z from "zod";

const envSchema = z.object({
    APP_SECRET: z.string(),
    EMAIL_HOST: z.string(),
    EMAIL_PORT: z.coerce.number(),
    EMAIL_USER: z.string(),
    EMAIL_PASS: z.string(),
});

export const env = envSchema.parse(process.env);
