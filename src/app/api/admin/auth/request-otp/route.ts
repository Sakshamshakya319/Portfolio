import { NextResponse } from "next/server";
import { maskEmailAddress } from "@/lib/auth/mask-email";
import { AppError, isAppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { verifyNeonAuthAdminCredentials } from "@/server/auth/neon-auth";
import {
  createOtpChallenge,
  deleteOtpChallenge,
  OTP_RESEND_COOLDOWN_SECONDS,
} from "@/server/auth/otp";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { buildPendingOtpCookieOptions, signPendingOtpToken } from "@/server/auth/session";
import { createNeonSqlClient } from "@/server/db/neon";
import { sendAdminOtpEmail } from "@/server/email/mailer";
import { apiErrorFromUnknown } from "@/server/http/api-response";

type RequestOtpBody = Readonly<{
  email?: unknown;
  password?: unknown;
}>;

const EMAIL_FORMAT_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);

    let body: RequestOtpBody;
    try {
      body = (await request.json()) as RequestOtpBody;
    } catch {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Invalid JSON request body.",
        internalMessage: "Failed to parse JSON body in /api/admin/auth/request-otp.",
      });
    }

    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!EMAIL_FORMAT_PATTERN.test(email) || !password) {
      throw new AppError({
        code: ERROR_CODES.UNAUTHORIZED,
        publicMessage: "Please enter a valid email address and password.",
        internalMessage: "Missing or malformed email or password on admin OTP request.",
      });
    }

    const admin = await verifyNeonAuthAdminCredentials({ email, password });
    if (!admin) {
      throw new AppError({
        code: ERROR_CODES.UNAUTHORIZED,
        publicMessage: "Invalid email or password.",
        internalMessage: "Admin credential or role verification failed.",
      });
    }

    const sql = createNeonSqlClient();
    const challenge = await createOtpChallenge(sql, admin.email);

    try {
      await sendAdminOtpEmail({
        toEmail: admin.email,
        otpCode: challenge.otpCode,
        expiresMinutes: challenge.expiresMinutes,
      });
    } catch (emailError) {
      await deleteOtpChallenge(sql, challenge.challengeId).catch(() => {});
      throw emailError;
    }

    const pendingToken = await signPendingOtpToken({
      id: admin.id,
      email: admin.email,
      name: admin.name,
      challengeId: challenge.challengeId,
    });
    const pendingCookieOpts = buildPendingOtpCookieOptions();

    const response = NextResponse.json(
      {
        success: true,
        data: {
          challengeId: challenge.challengeId,
          maskedEmail: maskEmailAddress(admin.email),
          expiresMinutes: challenge.expiresMinutes,
          cooldownSeconds: OTP_RESEND_COOLDOWN_SECONDS,
        },
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );

    response.cookies.set(pendingCookieOpts.name, pendingToken, {
      httpOnly: pendingCookieOpts.httpOnly,
      sameSite: pendingCookieOpts.sameSite,
      secure: pendingCookieOpts.secure,
      path: pendingCookieOpts.path,
      maxAge: pendingCookieOpts.maxAge,
    });

    return response;
  } catch (error) {
    const retryAfter =
      isAppError(error) &&
      error.code === ERROR_CODES.RATE_LIMITED &&
      typeof error.context?.retryAfterSeconds === "number"
        ? { "Retry-After": String(error.context.retryAfterSeconds) }
        : undefined;

    return apiErrorFromUnknown(error, {
      event: "admin.auth.request_otp.failed",
      headers: retryAfter,
    });
  }
}
