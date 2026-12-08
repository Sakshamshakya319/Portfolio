import { NextResponse } from "next/server";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import {
  ADMIN_PENDING_COOKIE_NAME,
  ADMIN_SESSION_COOKIE_NAME,
} from "@/server/auth/session";
import { apiErrorFromUnknown } from "@/server/http/api-response";

export async function POST(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);

    const response = NextResponse.json(
      { success: true, data: { loggedOut: true } },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
    const expiredOptions = {
      httpOnly: true,
      sameSite: "lax" as const,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 0,
    };
    response.cookies.set(ADMIN_SESSION_COOKIE_NAME, "", expiredOptions);
    response.cookies.set(ADMIN_PENDING_COOKIE_NAME, "", expiredOptions);
    return response;
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.auth.logout.failed" });
  }
}
