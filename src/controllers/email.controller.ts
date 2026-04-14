import { Context } from "hono";
import { EmailCommand } from "../commands/email.command";
import { sendVerifyEmail } from "../services/email";
import { VerifyEmailTemplate } from "../templates/verify-email";

export const emailController = async (c: Context) => {
    try {
        const body = await c.req.json<EmailCommand<unknown>>();

        if (body.template === "user_verify") {
            const data = body as EmailCommand<VerifyEmailTemplate>;
            const result = await sendVerifyEmail(data);
            return c.json({ success: true, messageId: result.messageId }, 200);
        }

        return c.json({ success: false, message: "Template not found" }, 404);
    } catch (error: any) {
        console.error("[ERROR] Failed to send email:", error);
        return c.json({ success: false }, 500);
    }
};
