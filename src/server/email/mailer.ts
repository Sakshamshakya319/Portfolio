import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";

const ADMIN_OTP_SENDER = "security@sakshamshakya.in";

/**
 * Sends an administrator OTP through the native Cloudflare Email Service binding.
 * The recipient is supplied only after Neon Auth has confirmed an eligible admin.
 */
export async function sendAdminOtpEmail(
  input: Readonly<{
    toEmail: string;
    otpCode: string;
    expiresMinutes?: number;
  }>,
): Promise<{ messageId: string }> {
  if (!/^\d{6}$/.test(input.otpCode) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.toEmail)) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Unable to prepare the verification email.",
      internalMessage: "Invalid recipient or OTP format passed to Cloudflare Email Service.",
    });
  }

  const expiresMinutes = input.expiresMinutes ?? 10;
  let email: CloudflareEnv["EMAIL"];
  try {
    email = (await getCloudflareContext({ async: true })).env.EMAIL;
  } catch (cause) {
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: "Email delivery service is not configured.",
      internalMessage: "Cloudflare Email Service binding is unavailable in this runtime.",
      cause,
    });
  }

  if (!email) {
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: "Email delivery service is not configured.",
      internalMessage: "Missing Cloudflare Email Service binding `EMAIL`.",
    });
  }

  const text = [
    "Portfolio Studio administrator verification",
    "",
    `Your one-time verification code is ${input.otpCode}.`,
    `It expires in ${expiresMinutes} minutes and can only be used once.`,
    "",
    "If you did not request this code, you can ignore this email.",
  ].join("\n");
  const html = [
    "<!doctype html>",
    '<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>',
    '<body style="margin:0;background:#f5f4ef;color:#191917;font-family:Arial,Helvetica,sans-serif">',
    '<main style="max-width:520px;margin:32px auto;padding:32px;background:#fff;border:1px solid #e3e1d9">',
    '<p style="margin:0 0 12px;color:#77766f;font-size:12px;letter-spacing:.14em;text-transform:uppercase">Always Building · Portfolio Studio</p>',
    '<h1 style="margin:0 0 20px;font-size:24px;line-height:1.25">Administrator verification</h1>',
    '<p style="margin:0 0 20px;line-height:1.6">Use this one-time code to continue signing in:</p>',
    `<p style="margin:0 0 20px;padding:18px;background:#f5f4ef;font-family:monospace;font-size:32px;font-weight:700;letter-spacing:.28em;text-align:center">${input.otpCode}</p>`,
    `<p style="margin:0 0 16px;color:#595851;line-height:1.6">This code expires in ${expiresMinutes} minutes and can only be used once.</p>`,
    '<p style="margin:0;color:#77766f;font-size:13px;line-height:1.6">If you did not request this code, you can ignore this email.</p>',
    '</main></body></html>',
  ].join("");

  try {
    const result = await email.send({
      from: { email: ADMIN_OTP_SENDER, name: "Portfolio Studio" },
      to: input.toEmail,
      subject: "Your Portfolio Studio verification code",
      text,
      html,
    });
    return { messageId: result.messageId };
  } catch (cause) {
    const providerCode = getSafeEmailProviderCode(cause);
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Unable to deliver OTP verification email right now.",
      internalMessage: providerCode
        ? `Cloudflare Email Service send failed (${providerCode}).`
        : "Cloudflare Email Service send failed with an unclassified provider error.",
      cause,
    });
  }
}

function getSafeEmailProviderCode(error: unknown): string | null {
  if (!error || typeof error !== "object" || !("code" in error)) {
    return null;
  }

  const code = error.code;
  return typeof code === "string" && /^[A-Z0-9_]{2,64}$/.test(code) ? code : null;
}
