import "server-only";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";

/**
 * Enforces same-origin requests on cookie-authenticated or credential-bearing POST/DELETE handlers,
 * comparing the Origin host against Host / X-Forwarded-Host headers cleanly across proxies.
 */
export function assertSameOriginRequest(request: Request): void {
  const originHeader = request.headers.get("origin");
  if (!originHeader) {
    return;
  }

  let originUrl: URL;
  try {
    originUrl = new URL(originHeader);
  } catch {
    throw new AppError({
      code: ERROR_CODES.FORBIDDEN,
      publicMessage: "Invalid request origin.",
      internalMessage: "Failed to parse Origin header.",
    });
  }

  const forwardedHost = request.headers
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const hostHeader = request.headers.get("host")?.trim();
  let urlHost: string | undefined;
  try {
    urlHost = new URL(request.url).host;
  } catch {
    urlHost = undefined;
  }

  const expectedHost = forwardedHost || hostHeader || urlHost;
  if (!expectedHost || originUrl.host.toLowerCase() !== expectedHost.toLowerCase()) {
    throw new AppError({
      code: ERROR_CODES.FORBIDDEN,
      publicMessage: "Cross-origin administrative requests are forbidden.",
      internalMessage: `Blocked cross-origin request from ${originUrl.host} to ${expectedHost ?? "unknown"}.`,
    });
  }
}

/**
 * Extracts best-effort client IP for Turnstile verification and diagnostic logging.
 */
export function extractClientIp(request: Request): string | null {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) {
    return cfIp;
  }
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) {
      return firstIp;
    }
  }
  return null;
}
