import type { ValidationFailure, ValidationResult } from "@/types/common";
import { err, ok } from "@/types/result";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const INTEGER_PATTERN = /^[+-]?\d+$/;

function validationFailure(
  field: string | undefined,
  code: string,
  message: string,
): ValidationFailure {
  return {
    code: "VALIDATION_ERROR",
    message,
    issues: [{ ...(field ? { field } : {}), code, message }],
  };
}

/**
 * Check whether a hostname targets a local loopback or unspecified address.
 */
export function isLoopbackHostname(hostname: string): boolean {
  const normalizedHostname = hostname.toLowerCase().replace(/\.$/, "");

  return (
    normalizedHostname === "localhost" ||
    normalizedHostname.endsWith(".localhost") ||
    normalizedHostname === "[::1]" ||
    normalizedHostname === "0.0.0.0" ||
    normalizedHostname.startsWith("127.")
  );
}

/**
 * Validate a required non-empty string with optional trimming and length bounds.
 */
export function validateRequiredString(
  value: unknown,
  options: Readonly<{
    field: string;
    minLength?: number;
    maxLength?: number;
    trim?: boolean;
  }>,
): ValidationResult<string> {
  if (typeof value !== "string") {
    return err(
      validationFailure(options.field, "INVALID_TYPE", `${options.field} must be a string.`),
    );
  }

  const normalized = options.trim === false ? value : value.trim();
  const minLength = options.minLength ?? 1;

  if (normalized.length < minLength) {
    const message =
      minLength <= 1
        ? `${options.field} is required.`
        : `${options.field} must be at least ${minLength} characters.`;
    return err(validationFailure(options.field, "TOO_SHORT", message));
  }

  if (options.maxLength !== undefined && normalized.length > options.maxLength) {
    return err(
      validationFailure(
        options.field,
        "TOO_LONG",
        `${options.field} must not exceed ${options.maxLength} characters.`,
      ),
    );
  }

  return ok(normalized);
}

/**
 * Validate an optional string; blank values normalize to undefined.
 */
export function validateOptionalString(
  value: unknown,
  options: Readonly<{
    field: string;
    minLength?: number;
    maxLength?: number;
    trim?: boolean;
  }>,
): ValidationResult<string | undefined> {
  if (value === undefined || value === null) {
    return ok(undefined);
  }

  if (typeof value !== "string") {
    return err(
      validationFailure(options.field, "INVALID_TYPE", `${options.field} must be a string.`),
    );
  }

  const normalized = options.trim === false ? value : value.trim();
  if (normalized === "") {
    return ok(undefined);
  }

  return validateRequiredString(normalized, {
    field: options.field,
    minLength: options.minLength ?? 1,
    maxLength: options.maxLength,
    trim: false,
  });
}

/**
 * Parse and bound an integer from a number or base-10 string input.
 */
export function parseBoundedInteger(
  value: unknown,
  options: Readonly<{
    field: string;
    min: number;
    max: number;
    defaultValue?: number;
  }>,
): ValidationResult<number> {
  if (value === undefined || value === null || value === "") {
    if (options.defaultValue !== undefined) {
      return ok(options.defaultValue);
    }

    return err(validationFailure(options.field, "REQUIRED", `${options.field} is required.`));
  }

  let parsed: number;
  if (typeof value === "number") {
    parsed = value;
  } else if (typeof value === "string") {
    const trimmed = value.trim();
    if (!INTEGER_PATTERN.test(trimmed)) {
      return err(
        validationFailure(options.field, "INVALID_INTEGER", `${options.field} must be an integer.`),
      );
    }
    parsed = Number(trimmed);
  } else {
    return err(
      validationFailure(options.field, "INVALID_INTEGER", `${options.field} must be an integer.`),
    );
  }

  if (!Number.isSafeInteger(parsed)) {
    return err(
      validationFailure(options.field, "INVALID_INTEGER", `${options.field} must be an integer.`),
    );
  }

  if (parsed < options.min || parsed > options.max) {
    return err(
      validationFailure(
        options.field,
        "OUT_OF_RANGE",
        `${options.field} must be between ${options.min} and ${options.max}.`,
      ),
    );
  }

  return ok(parsed);
}

/**
 * Validate a string against a finite allowlist of enum values.
 */
export function validateEnumValue<const T extends readonly string[]>(
  value: unknown,
  allowedValues: T,
  options: Readonly<{ field: string }>,
): ValidationResult<T[number]> {
  if (typeof value !== "string") {
    return err(
      validationFailure(
        options.field,
        "INVALID_ENUM",
        `${options.field} must be one of the supported values.`,
      ),
    );
  }

  if (!allowedValues.includes(value)) {
    return err(
      validationFailure(
        options.field,
        "INVALID_ENUM",
        `${options.field} must be one of the supported values.`,
      ),
    );
  }

  return ok(value as T[number]);
}

/**
 * Parse a strict boolean or boolean string ("true" / "false").
 */
export function validateBooleanInput(
  value: unknown,
  options: Readonly<{ field: string }>,
): ValidationResult<boolean> {
  if (typeof value === "boolean") {
    return ok(value);
  }

  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (normalized === "true") {
      return ok(true);
    }
    if (normalized === "false") {
      return ok(false);
    }
  }

  return err(
    validationFailure(options.field, "INVALID_BOOLEAN", `${options.field} must be a boolean.`),
  );
}

/**
 * Validate a lowercase hyphen-delimited URL slug segment.
 */
export function validateSlug(
  value: unknown,
  options?: Readonly<{
    field?: string;
    maxLength?: number;
  }>,
): ValidationResult<string> {
  const field = options?.field ?? "slug";
  const maxLength = options?.maxLength ?? 100;

  if (typeof value !== "string") {
    return err(validationFailure(field, "INVALID_SLUG", `${field} must be a string.`));
  }

  if (value.length === 0 || value.length > maxLength || !SLUG_PATTERN.test(value)) {
    return err(
      validationFailure(
        field,
        "INVALID_SLUG",
        `${field} must contain lowercase letters, numbers, and single hyphens only.`,
      ),
    );
  }

  return ok(value);
}

/**
 * Validate an HTTP(S) URL without embedded credentials or unsafe schemes.
 */
export function validateSafeHttpUrl(
  value: unknown,
  options: Readonly<{
    field: string;
    allowHttp?: boolean;
    allowLocalhost?: boolean;
    allowPath?: boolean;
  }>,
): ValidationResult<URL> {
  if (typeof value !== "string") {
    return err(
      validationFailure(options.field, "INVALID_URL", `${options.field} must be a valid URL.`),
    );
  }

  const trimmed = value.trim();
  if (trimmed === "" || trimmed !== value) {
    return err(
      validationFailure(options.field, "INVALID_URL", `${options.field} must be a valid URL.`),
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return err(
      validationFailure(options.field, "INVALID_URL", `${options.field} must be a valid URL.`),
    );
  }

  const allowHttp = options.allowHttp ?? true;
  const allowLocalhost = options.allowLocalhost ?? true;
  const allowPath = options.allowPath ?? true;

  const validProtocol =
    parsed.protocol === "https:" || (allowHttp && parsed.protocol === "http:");
  const hasCredentials = parsed.username !== "" || parsed.password !== "";
  const hasSuffix = parsed.pathname !== "/" || parsed.search !== "" || parsed.hash !== "";

  if (!validProtocol || hasCredentials) {
    return err(
      validationFailure(options.field, "INVALID_URL", `${options.field} is not a permitted URL.`),
    );
  }

  if (!allowPath && hasSuffix) {
    return err(
      validationFailure(options.field, "INVALID_URL", `${options.field} must be an origin URL.`),
    );
  }

  if (!allowLocalhost && isLoopbackHostname(parsed.hostname)) {
    return err(
      validationFailure(
        options.field,
        "INVALID_URL",
        `${options.field} may not target a loopback hostname.`,
      ),
    );
  }

  return ok(parsed);
}

/**
 * Validate and normalize bounded pagination inputs.
 */
export function validatePaginationParams(
  input: Readonly<{
    page?: unknown;
    pageSize?: unknown;
  }>,
  options?: Readonly<{
    defaultPageSize?: number;
    maxPageSize?: number;
  }>,
): ValidationResult<Readonly<{ page: number; pageSize: number; offset: number }>> {
  const defaultPageSize = options?.defaultPageSize ?? 20;
  const maxPageSize = options?.maxPageSize ?? 100;

  const pageResult = parseBoundedInteger(input.page, {
    field: "page",
    min: 1,
    max: 10000,
    defaultValue: 1,
  });
  if (!pageResult.ok) {
    return pageResult;
  }

  const pageSizeResult = parseBoundedInteger(input.pageSize, {
    field: "pageSize",
    min: 1,
    max: maxPageSize,
    defaultValue: defaultPageSize,
  });
  if (!pageSizeResult.ok) {
    return pageSizeResult;
  }

  return ok({
    page: pageResult.data,
    pageSize: pageSizeResult.data,
    offset: (pageResult.data - 1) * pageSizeResult.data,
  });
}
