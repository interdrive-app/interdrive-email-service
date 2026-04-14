import { Context, Next } from "hono";
import { HTTPException } from "hono/http-exception";
import { env } from "../config/env";

export const apiMiddleware = async (c: Context, next: Next) => {
    const apiKey = c.req.header("X-Api-Key");
    const appSecret = env.APP_SECRET;

    if (!apiKey || apiKey !== appSecret) {
        throw new HTTPException(401, { message: "Unauthorized: Invalid API Key" });
    }

    await next();
};
