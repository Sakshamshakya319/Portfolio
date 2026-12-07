import { describe, expect, it } from "vitest";
import { AppError, isAppError, toPublicErrorPayload } from "@/lib/errors/app-error";
import {
  ERROR_CODES,
  ERROR_CODE_METADATA,
  isErrorCode,
  type ErrorCode,
} from "@/lib/errors/error-codes";
import { normalizeError, toSafePublicError } from "@/lib/errors/normalize-error";

describe("Application error taxonomy and normalization", () => {
  it("maps every supported ErrorCode with expected HTTP status and classification", () => {
    const expectedEntries: Array<[ErrorCode, number, boolean]> = [
      ["VALIDATION_ERROR", 400, true],
      ["INVALID_CONFIGURATION", 500, false],
      ["NOT_FOUND", 404, true],
      ["UNAUTHORIZED", 401, true],
      ["FORBIDDEN", 403, true],
      ["CONFLICT", 409, true],
      ["RATE_LIMITED", 429, true],
      ["SERVICE_UNAVAILABLE", 503, true],
      ["INTERNAL_ERROR", 500, false],
    ];

    expect(Object.keys(ERROR_CODES)).toHaveLength(expectedEntries.length);

    for (const [code, status, isExpected] of expectedEntries) {
      expect(isErrorCode(code)).toBe(true);
      expect(ERROR_CODE_METADATA[code].httpStatus).toBe(status);
      expect(ERROR_CODE_METADATA[code].isExpected).toBe(isExpected);
      expect(ERROR_CODE_METADATA[code].defaultPublicMessage.length).toBeGreaterThan(0);
    }

    expect(isErrorCode("UNKNOWN_CODE")).toBe(false);
    expect(isErrorCode(404)).toBe(false);
    expect(isErrorCode(null)).toBe(false);
  });

  it("constructs AppError instances without leaking internal diagnostics in public payloads", () => {
    const cause = new Error("synthetic-db-password-leak");
    const appError = new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Invalid slug supplied.",
      internalMessage: "Slug rejected; internal_secret_token=synthetic_123",
      issues: [{ field: "slug", code: "INVALID_SLUG", message: "Invalid slug" }],
      context: { route: "/work", attempt: 1 },
      cause,
    });

    expect(appError).toBeInstanceOf(Error);
    expect(isAppError(appError)).toBe(true);
    expect(appError.httpStatus).toBe(400);
    expect(appError.isExpected).toBe(true);
    expect(appError.message).toBe("Invalid slug supplied.");
    expect(appError.cause).toBe(cause);

    const payload = toPublicErrorPayload(appError);
    expect(payload).toEqual({
      code: "VALIDATION_ERROR",
      message: "Invalid slug supplied.",
      issues: [{ field: "slug", code: "INVALID_SLUG", message: "Invalid slug" }],
    });
    expect(JSON.stringify(payload)).not.toContain("internal_secret_token");
    expect(JSON.stringify(payload)).not.toContain("synthetic-db-password-leak");
    expect(JSON.stringify(payload)).not.toContain("attempt");
  });

  it("uses safe default public messages when no custom publicMessage is supplied", () => {
    const errWithoutIssues = new AppError({
      code: ERROR_CODES.NOT_FOUND,
      internalMessage: "Row id=99 missing in D1",
    });

    expect(toPublicErrorPayload(errWithoutIssues)).toEqual({
      code: "NOT_FOUND",
      message: ERROR_CODE_METADATA.NOT_FOUND.defaultPublicMessage,
    });
  });

  it("normalizes native Error and unknown thrown values to safe generic internal errors", () => {
    const nativeErr = new Error("Connection refused postgres://synthetic:secret@localhost:5432/db");
    const normalizedNative = normalizeError(nativeErr);

    expect(normalizedNative.code).toBe("INTERNAL_ERROR");
    expect(normalizedNative.httpStatus).toBe(500);
    expect(normalizedNative.isExpected).toBe(false);
    expect(normalizedNative.publicMessage).toBe(
      ERROR_CODE_METADATA.INTERNAL_ERROR.defaultPublicMessage,
    );
    expect(normalizedNative.publicMessage).not.toContain("postgres://");
    expect(normalizedNative.internalName).toBe("Error");

    for (const thrownValue of [
      "synthetic raw string secret",
      { token: "sk_test_synthetic" },
      null,
      undefined,
      42,
    ]) {
      const normalized = normalizeError(thrownValue);
      expect(normalized.code).toBe("INTERNAL_ERROR");
      expect(normalized.httpStatus).toBe(500);
      expect(normalized.isExpected).toBe(false);
      expect(normalized.publicMessage).toBe(
        ERROR_CODE_METADATA.INTERNAL_ERROR.defaultPublicMessage,
      );

      const safePublic = toSafePublicError(thrownValue);
      expect(safePublic).toEqual({
        code: "INTERNAL_ERROR",
        message: ERROR_CODE_METADATA.INTERNAL_ERROR.defaultPublicMessage,
      });
    }
  });
});
