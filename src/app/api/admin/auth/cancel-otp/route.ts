import { NextResponse } from "next/server";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { ADMIN_PENDING_COOKIE_NAME } from "@/server/auth/session";
import { apiErrorFromUnknown } from "@/server/http/api-response";

/**
 * Clears the short-lived pending OTP cookie when an administrator returns to step 1.
 */
export async function POST(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);

    const response = NextResponse.json(
      { success: true, data: { cancelled: true } },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
    response.cookies.set(ADMIN_PENDING_COOKIE_NAME, "", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 0,
    });
    return response;
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.auth.cancel_otp.failed" });
  }
}
