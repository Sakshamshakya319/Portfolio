import type { ValidationIssue } from "@/types/common";
import {
  isAppError,
  toPublicErrorPayload,
  type ErrorContext,
  type PublicErrorPayload,
} from "./app-error";
import { ERROR_CODES, ERROR_CODE_METADATA, type ErrorCode } from "./error-codes";

export type NormalizedError = Readonly<{
  code: ErrorCode;
  httpStatus: number;
  isExpected: boolean;
  publicMessage: string;
  issues?: readonly ValidationIssue[];
  internalName: string;
  internalMessage?: string;
  context?: ErrorContext;
}>;

/**
 * Normalize any thrown value into a predictable structure without exposing internal details publicly.
 */
export function normalizeError(error: unknown): NormalizedError {
  if (isAppError(error)) {
    return {
      code: error.code,
      httpStatus: error.httpStatus,
      isExpected: error.isExpected,
      publicMessage: error.publicMessage,
      issues: error.issues,
      internalName: error.name,
      internalMessage: error.internalMessage ?? error.message,
      context: error.context,
    };
  }

  const fallback = ERROR_CODE_METADATA[ERROR_CODES.INTERNAL_ERROR];

  if (error instanceof Error) {
    return {
      code: ERROR_CODES.INTERNAL_ERROR,
      httpStatus: fallback.httpStatus,
      isExpected: false,
      publicMessage: fallback.defaultPublicMessage,
      internalName: error.name || "Error",
      internalMessage: error.message,
    };
  }

  return {
    code: ERROR_CODES.INTERNAL_ERROR,
    httpStatus: fallback.httpStatus,
    isExpected: false,
    publicMessage: fallback.defaultPublicMessage,
    internalName: "UnknownThrownValue",
    internalMessage: `Non-Error thrown value of type ${typeof error}`,
  };
}

/**
 * Convert an unknown error directly into a safe public response payload.
 */
export function toSafePublicError(error: unknown): PublicErrorPayload {
  if (isAppError(error)) {
    return toPublicErrorPayload(error);
  }

  const normalized = normalizeError(error);
  return {
    code: normalized.code,
    message: normalized.publicMessage,
  };
}
