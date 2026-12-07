import type { ValidationIssue } from "@/types/common";
import { ERROR_CODE_METADATA, type ErrorCode } from "./error-codes";

export type PrimitiveLogValue = string | number | boolean | null;
export type ErrorContext = Readonly<Record<string, PrimitiveLogValue>>;

/**
 * Public-safe error representation suitable for API responses and UI boundaries.
 */
export type PublicErrorPayload = Readonly<{
  code: ErrorCode;
  message: string;
  issues?: readonly ValidationIssue[];
}>;

export type AppErrorOptions = Readonly<{
  code: ErrorCode;
  publicMessage?: string;
  internalMessage?: string;
  issues?: readonly ValidationIssue[];
  context?: ErrorContext;
  cause?: unknown;
}>;

/**
 * Centralized application error carrying a safe public message separately from internal diagnostics.
 */
export class AppError extends Error {
  readonly code: ErrorCode;
  readonly httpStatus: number;
  readonly isExpected: boolean;
  readonly publicMessage: string;
  readonly internalMessage?: string;
  readonly issues?: readonly ValidationIssue[];
  readonly context?: ErrorContext;

  constructor(options: AppErrorOptions) {
    const metadata = ERROR_CODE_METADATA[options.code];
    const publicMessage = options.publicMessage ?? metadata.defaultPublicMessage;
    super(publicMessage, options.cause !== undefined ? { cause: options.cause } : undefined);

    this.name = "AppError";
    this.code = options.code;
    this.httpStatus = metadata.httpStatus;
    this.isExpected = metadata.isExpected;
    this.publicMessage = publicMessage;
    this.internalMessage = options.internalMessage;
    this.issues = options.issues ? Object.freeze([...options.issues]) : undefined;
    this.context = options.context ? Object.freeze({ ...options.context }) : undefined;
  }
}

/**
 * Runtime type guard for AppError instances.
 */
export function isAppError(value: unknown): value is AppError {
  return value instanceof AppError;
}

/**
 * Extract only the safe public error fields from an AppError.
 */
export function toPublicErrorPayload(error: AppError): PublicErrorPayload {
  if (error.issues && error.issues.length > 0) {
    return {
      code: error.code,
      message: error.publicMessage,
      issues: error.issues,
    };
  }

  return {
    code: error.code,
    message: error.publicMessage,
  };
}
