import type { Result } from "./result";

/**
 * Structured validation issue safe for public or form feedback.
 */
export type ValidationIssue = Readonly<{
  field?: string;
  code: string;
  message: string;
}>;

/**
 * Expected validation failure payload.
 */
export type ValidationFailure = Readonly<{
  code: "VALIDATION_ERROR";
  message: string;
  issues: readonly ValidationIssue[];
}>;

/**
 * Result type returned by pure runtime validation helpers.
 */
export type ValidationResult<T> = Result<T, ValidationFailure>;

/**
 * Normalized pagination metadata for list queries and future API responses.
 */
export type PaginationMeta = Readonly<{
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}>;
