import { NextResponse } from "next/server";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { verifyOtpChallengeDetailed } from "@/server/auth/otp";
import { assertSameOriginRequest, extractClientIp } from "@/server/auth/request-origin";
import {
  ADMIN_PENDING_COOKIE_NAME,
  buildAdminSessionCookieOptions,
  getVerifiedPendingOtpChallenge,
  signAdminSessionToken,
} from "@/server/auth/session";
import { verifyTurnstileToken } from "@/server/auth/turnstile";
import { createNeonSqlClient, findVerifiedNeonAdminByEmail } from "@/server/db/neon";
import { apiErrorFromUnknown } from "@/server/http/api-response";

type VerifyOtpBody = Readonly<{
  challengeId?: unknown;
  email?: unknown;
  otpCode?: unknown;
  turnstileToken?: unknown;
}>;

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);

    let body: VerifyOtpBody;
    try {
      body = (await request.json()) as VerifyOtpBody;
    } catch {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Invalid JSON request body.",
        internalMessage: "Failed to parse JSON body in /api/admin/auth/verify-otp.",
      });
    }

    const challengeId = typeof body.challengeId === "string" ? body.challengeId.trim() : "";
    const pendingCookie = await getVerifiedPendingOtpChallenge();
    const rawEmail = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const email = rawEmail || pendingCookie?.email || "";
    const otpCode = typeof body.otpCode === "string" ? body.otpCode.trim() : "";
    const turnstileToken =
      typeof body.turnstileToken === "string" ? body.turnstileToken.trim() : "";

    if (!UUID_PATTERN.test(challengeId) || !email || !/^\d{6}$/.test(otpCode)) {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Please enter the complete 6-digit verification code.",
        internalMessage: "Invalid challengeId, email, or otpCode format.",
      });
    }

    await verifyTurnstileToken({
      token: turnstileToken,
      remoteIp: extractClientIp(request),
      expectedAction: "admin_verify_otp",
    });

    const sql = createNeonSqlClient();
    const outcome = await verifyOtpChallengeDetailed(sql, { challengeId, email, otpCode });
    if (outcome.status === "expired") {
      throw new AppError({
        code: ERROR_CODES.UNAUTHORIZED,
        publicMessage: "This verification code has expired. Please request a new code.",
        internalMessage: "Admin OTP challenge expired or already used.",
      });
    }
    if (outcome.status === "locked") {
      throw new AppError({
        code: ERROR_CODES.RATE_LIMITED,
        publicMessage: "Too many incorrect attempts. Please request a new verification code.",
        internalMessage: "Admin OTP challenge exceeded maximum attempts.",
      });
    }
    if (outcome.status !== "verified") {
      throw new AppError({
        code: ERROR_CODES.UNAUTHORIZED,
        publicMessage: "Invalid 6-digit verification code. Please check your email and try again.",
        internalMessage: "Admin OTP verification failed.",
      });
    }

    const admin = await findVerifiedNeonAdminByEmail(sql, email);
    if (!admin) {
      throw new AppError({
        code: ERROR_CODES.UNAUTHORIZED,
        publicMessage: "Administrative access denied.",
        internalMessage: "Admin record missing or unverified after OTP match.",
      });
    }

    const token = await signAdminSessionToken(admin);
    const cookieOpts = buildAdminSessionCookieOptions();

    const response = NextResponse.json(
      {
        success: true,
        data: {
          email: admin.email,
          name: admin.name,
          role: "admin",
        },
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      },
    );
    response.cookies.set(cookieOpts.name, token, {
      httpOnly: cookieOpts.httpOnly,
      sameSite: cookieOpts.sameSite,
      secure: cookieOpts.secure,
      path: cookieOpts.path,
      maxAge: cookieOpts.maxAge,
    });
    response.cookies.set(ADMIN_PENDING_COOKIE_NAME, "", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.auth.verify_otp.failed" });
  }
}
