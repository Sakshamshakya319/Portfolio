import "server-only";
import type { PublicErrorPayload } from "@/lib/errors/app-error";
import { handleServerError } from "@/server/errors/handle-server-error";
import type { SafeLogContext } from "@/server/logging/logger";

export type ApiSuccessBody<T> = Readonly<{
  success: true;
  data: T;
}>;

export type ApiErrorBody = Readonly<{
  success: false;
  error: PublicErrorPayload;
}>;

function buildJsonHeaders(extraHeaders?: HeadersInit, defaultCacheControl?: string): Headers {
  const headers = new Headers(extraHeaders);
  headers.set("Content-Type", "application/json; charset=utf-8");
  if (defaultCacheControl && !headers.has("Cache-Control")) {
    headers.set("Cache-Control", defaultCacheControl);
  }
  return headers;
}

/**
 * Create a standardized JSON success response for future Route Handlers.
 */
export function apiSuccess<T>(
  data: T,
  init?: Readonly<{
    status?: number;
    headers?: HeadersInit;
  }>,
): Response {
  const rawStatus = init?.status ?? 200;
  const status =
    Number.isInteger(rawStatus) &&
    rawStatus >= 200 &&
    rawStatus <= 299 &&
    rawStatus !== 204 &&
    rawStatus !== 205
      ? rawStatus
      : 200;
  const body: ApiSuccessBody<T> = {
    success: true,
    data,
  };

  return new Response(JSON.stringify(body), {
    status,
    headers: buildJsonHeaders(init?.headers),
  });
}

/**
 * Create a standardized JSON error response with an appropriate 4xx/5xx HTTP status.
 */
export function apiError(
  error: PublicErrorPayload,
  status: number,
  init?: Readonly<{
    headers?: HeadersInit;
  }>,
): Response {
  const safeStatus =
    Number.isInteger(status) && status >= 400 && status <= 599 ? status : 500;
  const body: ApiErrorBody = {
    success: false,
    error,
  };

  return new Response(JSON.stringify(body), {
    status: safeStatus,
    headers: buildJsonHeaders(init?.headers, "no-store"),
  });
}

/**
 * Normalize and log an unexpected server failure and return a safe JSON error response.
 * Rethrows Next.js framework control-flow exceptions via handleServerError.
 */
export function apiErrorFromUnknown(
  error: unknown,
  options?: Readonly<{
    event?: string;
    context?: SafeLogContext;
    headers?: HeadersInit;
  }>,
): Response {
  const handled = handleServerError(error, {
    event: options?.event,
    context: options?.context,
  });

  return apiError(handled.payload, handled.httpStatus, {
    headers: options?.headers,
  });
}
