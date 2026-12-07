/**
 * Stable machine-readable application error codes.
 */
export const ERROR_CODES = {
  VALIDATION_ERROR: "VALIDATION_ERROR",
  INVALID_CONFIGURATION: "INVALID_CONFIGURATION",
  NOT_FOUND: "NOT_FOUND",
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",
  CONFLICT: "CONFLICT",
  RATE_LIMITED: "RATE_LIMITED",
  SERVICE_UNAVAILABLE: "SERVICE_UNAVAILABLE",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

export type ErrorCodeMetadata = Readonly<{
  httpStatus: number;
  isExpected: boolean;
  defaultPublicMessage: string;
}>;

/**
 * Canonical HTTP status, expectation classification, and safe generic public messages.
 */
export const ERROR_CODE_METADATA: Readonly<Record<ErrorCode, ErrorCodeMetadata>> = {
  VALIDATION_ERROR: {
    httpStatus: 400,
    isExpected: true,
    defaultPublicMessage: "The supplied information is invalid.",
  },
  INVALID_CONFIGURATION: {
    httpStatus: 500,
    isExpected: false,
    defaultPublicMessage: "The application configuration is invalid.",
  },
  NOT_FOUND: {
    httpStatus: 404,
    isExpected: true,
    defaultPublicMessage: "The requested resource could not be found.",
  },
  UNAUTHORIZED: {
    httpStatus: 401,
    isExpected: true,
    defaultPublicMessage: "Authentication is required to access this resource.",
  },
  FORBIDDEN: {
    httpStatus: 403,
    isExpected: true,
    defaultPublicMessage: "You do not have permission to perform this action.",
  },
  CONFLICT: {
    httpStatus: 409,
    isExpected: true,
    defaultPublicMessage: "The request conflicts with the current resource state.",
  },
  RATE_LIMITED: {
    httpStatus: 429,
    isExpected: true,
    defaultPublicMessage: "Too many requests. Please try again later.",
  },
  SERVICE_UNAVAILABLE: {
    httpStatus: 503,
    isExpected: true,
    defaultPublicMessage: "This service is currently unavailable.",
  },
  INTERNAL_ERROR: {
    httpStatus: 500,
    isExpected: false,
    defaultPublicMessage: "An unexpected error occurred.",
  },
};

const errorCodeSet: ReadonlySet<string> = new Set(Object.values(ERROR_CODES));

/**
 * Runtime guard for known ErrorCode identifiers.
 */
export function isErrorCode(value: unknown): value is ErrorCode {
  return typeof value === "string" && errorCodeSet.has(value);
}
