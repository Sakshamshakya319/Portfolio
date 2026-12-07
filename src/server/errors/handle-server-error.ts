import "server-only";
import { unstable_rethrow } from "next/navigation";
import type { PublicErrorPayload } from "@/lib/errors/app-error";
import { normalizeError } from "@/lib/errors/normalize-error";
import { serverLogger, type SafeLogContext } from "@/server/logging/logger";

export type HandledServerError = Readonly<{
  httpStatus: number;
  payload: PublicErrorPayload;
}>;

/**
 * Safely handle an unknown server failure while preserving Next.js redirect/notFound control flow.
 */
export function handleServerError(
  error: unknown,
  options?: Readonly<{
    event?: string;
    context?: SafeLogContext;
  }>,
): HandledServerError {
  unstable_rethrow(error);

  const normalized = normalizeError(error);
  const event = options?.event ?? "server.error.handled";
  const logContext: SafeLogContext = {
    ...options?.context,
    errorCode: normalized.code,
    httpStatus: normalized.httpStatus,
    isExpected: normalized.isExpected,
  };

  if (normalized.isExpected) {
    serverLogger.warn(event, { context: logContext, error });
  } else {
    serverLogger.error(event, { context: logContext, error });
  }

  return {
    httpStatus: normalized.httpStatus,
    payload: {
      code: normalized.code,
      message: normalized.publicMessage,
      ...(normalized.issues && normalized.issues.length > 0
        ? { issues: normalized.issues }
        : {}),
    },
  };
}
