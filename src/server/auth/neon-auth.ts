import "server-only";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import {
  createNeonSqlClient,
  findVerifiedNeonAdminByEmail,
  type NeonAdminUserRecord,
} from "@/server/db/neon";

/**
 * Verifies admin email & password directly against Neon Auth (`Auth_URL`) and confirms
 * `role === 'admin'` and `emailVerified === true` inside `neon_auth."user"`.
 */
export async function verifyNeonAuthAdminCredentials(
  input: Readonly<{
    email: string;
    password: string;
    authUrl?: string;
    fetchImpl?: typeof fetch;
  }>,
): Promise<NeonAdminUserRecord | null> {
  const authUrl = (input.authUrl ?? process.env.Auth_URL)?.trim().replace(/\/+$/, "");
  if (!authUrl) {
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: "Authentication service is not configured.",
      internalMessage: "Missing required Auth_URL environment variable.",
    });
  }

  const email = input.email.trim().toLowerCase();
  if (!email || !input.password) {
    return null;
  }

  let origin: string;
  try {
    origin = new URL(authUrl).origin;
  } catch (cause) {
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: "Authentication service configuration is invalid.",
      internalMessage: "Invalid Auth_URL environment variable URL.",
      cause,
    });
  }

  const fetchFn = input.fetchImpl ?? fetch;

  let authRes: Response;
  try {
    authRes = await fetchFn(`${authUrl}/sign-in/email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: origin,
      },
      body: JSON.stringify({
        email,
        password: input.password,
      }),
      signal: AbortSignal.timeout(8000),
    });
  } catch (cause) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Authentication service is temporarily unreachable. Please try again.",
      internalMessage: "Neon Auth sign-in verification request failed.",
      cause,
    });
  }

  if (authRes.status >= 500) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Authentication service is temporarily unavailable. Please try again shortly.",
      internalMessage: `Neon Auth returned HTTP ${authRes.status}.`,
    });
  }

  if (!authRes.ok) {
    return null;
  }

  const sql = createNeonSqlClient();
  return findVerifiedNeonAdminByEmail(sql, email);
}
