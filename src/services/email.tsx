import { render } from "@react-email/render";
import * as nodemailer from "nodemailer";
import VerifyEmail from "../../emails/verify";
import { EmailCommand } from "../commands/email.command";
import { env } from "../config/env";
import { VerifyEmailTemplate } from "../templates/verify-email";

const transporter = nodemailer.createTransport({
  host: env.EMAIL_HOST,
  port: env.EMAIL_PORT,
  secure: env.EMAIL_PORT === 465,
  auth: {
    user: env.EMAIL_USER,
    pass: env.EMAIL_PASS,
  },
});

export const sendVerifyEmail = async ({
  data,
  subject,
  to,
}: EmailCommand<VerifyEmailTemplate>) => {
  console.log(`[EMAIL] Rendering template for ${to.email}`);
  const emailHtml = await render(
    <VerifyEmail name={to.name} verificationCode={data.code} />,
  );

  const options = {
    from: "InterDrive <no-reply@interdriveapp.com>",
    to: `${to.name} <${to.email}>`,
    subject,
    html: emailHtml,
  };

  console.log(`[EMAIL] Sending email to ${to.email}...`);
  const info = await transporter.sendMail(options);
  console.log(`[EMAIL] Email sent: ${info.messageId}`);
  return info;
};
