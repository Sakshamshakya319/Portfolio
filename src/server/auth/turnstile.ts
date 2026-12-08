import "server-only";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";

const TURNSTILE_VERIFY_ENDPOINT =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

type TurnstileVerifyApiResponse = Readonly<{
  success?: boolean;
  hostname?: string;
  action?: string;
  "error-codes"?: readonly string[];
}>;

/**
 * Verifies a Cloudflare Turnstile response token server-side before accepting admin login attempts.
 */
export async function verifyTurnstileToken(
  input: Readonly<{
    token: string;
    remoteIp?: string | null;
    secretKey?: string;
    expectedAction?: string;
    allowedHostnames?: readonly string[];
    fetchImpl?: typeof fetch;
  }>,
): Promise<void> {
  const secretKey = (input.secretKey ?? process.env.TURNSTILE_SECRET_KEY)?.trim();
  if (!secretKey) {
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: "Security verification service is not configured.",
      internalMessage: "Missing required TURNSTILE_SECRET_KEY environment variable.",
    });
  }

  const token = input.token.trim();
  if (!token) {
    throw new AppError({
      code: ERROR_CODES.FORBIDDEN,
      publicMessage: "Please complete the Turnstile security check.",
      internalMessage: "Missing Cloudflare Turnstile token.",
    });
  }

  const body = new URLSearchParams({
    secret: secretKey,
    response: token,
  });
  if (input.remoteIp?.trim()) {
    body.set("remoteip", input.remoteIp.trim());
  }

  const fetchFn = input.fetchImpl ?? fetch;
  let response: Response;
  try {
    response = await fetchFn(TURNSTILE_VERIFY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      signal: AbortSignal.timeout(8000),
    });
  } catch (cause) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Unable to verify security check. Please try again.",
      internalMessage: "Turnstile verification network request failed.",
      cause,
    });
  }

  if (!response.ok) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Unable to verify security check. Please try again.",
      internalMessage: `Turnstile endpoint returned HTTP ${response.status}.`,
    });
  }

  let data: TurnstileVerifyApiResponse;
  try {
    data = (await response.json()) as TurnstileVerifyApiResponse;
  } catch (cause) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Security verification returned an invalid response. Please try again.",
      internalMessage: "Failed to parse JSON response from Turnstile siteverify.",
      cause,
    });
  }

  if (data.success !== true) {
    const errorCodes = data["error-codes"] ?? [];
    const publicMessage = errorCodes.includes("timeout-or-duplicate")
      ? "Your Turnstile security check expired. Please verify again."
      : "Security verification failed. Please retry the Turnstile check.";

    throw new AppError({
      code: ERROR_CODES.FORBIDDEN,
      publicMessage,
      internalMessage: `Turnstile verification rejected token (${errorCodes.join(",") || "unknown"}).`,
    });
  }

  if (
    input.expectedAction &&
    typeof data.action === "string" &&
    data.action.length > 0 &&
    data.action !== input.expectedAction
  ) {
    throw new AppError({
      code: ERROR_CODES.FORBIDDEN,
      publicMessage: "Security verification mismatch. Please refresh and try again.",
      internalMessage: `Turnstile action mismatch: expected ${input.expectedAction}, received ${data.action}.`,
    });
  }

  if (
    input.allowedHostnames &&
    input.allowedHostnames.length > 0 &&
    typeof data.hostname === "string" &&
    data.hostname.length > 0 &&
    !input.allowedHostnames.includes(data.hostname.toLowerCase())
  ) {
    throw new AppError({
      code: ERROR_CODES.FORBIDDEN,
      publicMessage: "Security verification host mismatch. Please try again from an authorized origin.",
      internalMessage: `Turnstile hostname ${data.hostname} is not in allowed list.`,
    });
  }
}
