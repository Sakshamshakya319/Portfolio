import "server-only";
import nodemailer from "nodemailer";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";

export type SmtpConfigInput = Readonly<{
  host?: string;
  port?: string;
  user?: string;
  pass?: string;
}>;

export type SmtpConfig = Readonly<{
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
}>;

/**
 * Validates SMTP credentials for Node.js Nodemailer delivery.
 * Note: Cloudflare Workers hard-blocks outbound Port 25 and standard Nodemailer TCP streams
 * are unsupported on Cloudflare V8 isolates even though Ports 465/587 are permitted by cloudflare:sockets.
 */
export function parseSmtpConfig(input: SmtpConfigInput): SmtpConfig {
  const user = input.user?.trim();
  const pass = input.pass?.trim();

  if (!user || !pass) {
    const message = "Missing required Gmail SMTP credentials (`SMTP_USER` and `SMTP_PASS`).";
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: "Email delivery service is not configured.",
      internalMessage: message,
    });
  }

  const rawPort = input.port?.trim() || "465";
  const port = Number.parseInt(rawPort, 10);
  if (port !== 465 && port !== 587) {
    const message = `Unsupported SMTP_PORT (${rawPort}). Use 465 (TLS) or 587 (STARTTLS); port 25 is blocked on Cloudflare.`;
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: "Email port configuration is invalid.",
      internalMessage: message,
    });
  }

  return Object.freeze({
    host: input.host?.trim() || "smtp.gmail.com",
    port,
    secure: port === 465,
    user,
    pass,
  });
}

/**
 * Sends a single-use administrative OTP email via Nodemailer in Node.js server runtimes.
 */
export async function sendAdminOtpEmail(
  input: Readonly<{
    toEmail: string;
    otpCode: string;
    expiresMinutes?: number;
  }>,
  config: SmtpConfig = parseSmtpConfig({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  }),
): Promise<{ messageId: string }> {
  const expiresMinutes = input.expiresMinutes ?? 10;
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: `"Portfolio Studio" <${config.user}>`,
      to: input.toEmail,
      subject: "Portfolio Studio Admin Verification Code",
      text: `Your Portfolio Studio verification code is: ${input.otpCode}\n\nThis code expires in ${expiresMinutes} minutes. Never share it with anyone.`,
    });

    return { messageId: info.messageId };
  } catch (cause) {
    const smtpErr = cause as { code?: string; responseCode?: number } | null;
    if (smtpErr?.code === "EAUTH" || smtpErr?.responseCode === 535) {
      throw new AppError({
        code: ERROR_CODES.SERVICE_UNAVAILABLE,
        publicMessage:
          "Email delivery authentication failed. Verify SMTP_USER and your Gmail App Password in .env.",
        internalMessage: "Gmail SMTP authentication rejected with 535 EAUTH.",
        cause,
      });
    }

    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Unable to deliver OTP verification email right now.",
      internalMessage: `SMTP delivery failed (${smtpErr?.code ?? "unknown"}).`,
      cause,
    });
  }
}
