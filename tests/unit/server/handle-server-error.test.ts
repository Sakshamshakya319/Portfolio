import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";

const mockState = vi.hoisted(() => ({
  unstableRethrow: vi.fn((error: unknown) => {
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof (error as { digest: unknown }).digest === "string" &&
      ((error as { digest: string }).digest.startsWith("NEXT_REDIRECT") ||
        (error as { digest: string }).digest.startsWith("NEXT_HTTP_ERROR_FALLBACK"))
    ) {
      throw error;
    }
  }),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({
  unstable_rethrow: mockState.unstableRethrow,
}));

import { handleServerError } from "@/server/errors/handle-server-error";

describe("handleServerError (mocked next/navigation boundary)", () => {
  beforeEach(() => {
    mockState.unstableRethrow.mockClear();
  });

  it("invokes unstable_rethrow first and propagates Next.js redirect/notFound exceptions untouched", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const redirectSignal = Object.assign(new Error("NEXT_REDIRECT"), {
      digest: "NEXT_REDIRECT;replace;/;307;",
    });
    const notFoundSignal = Object.assign(new Error("NEXT_HTTP_ERROR_FALLBACK;404"), {
      digest: "NEXT_HTTP_ERROR_FALLBACK;404",
    });

    expect(() => handleServerError(redirectSignal)).toThrow(redirectSignal);
    expect(() => handleServerError(notFoundSignal)).toThrow(notFoundSignal);
    expect(mockState.unstableRethrow).toHaveBeenCalledTimes(2);
    expect(warnSpy).not.toHaveBeenCalled();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("logs expected AppError as warn and returns safe public payload", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const err = new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Invalid slug.",
      internalMessage: "Rejected traversal pattern",
      issues: [{ field: "slug", code: "INVALID_SLUG", message: "Invalid slug." }],
    });

    const handled = handleServerError(err, {
      event: "work.lookup.failed",
      context: { route: "/work" },
    });

    expect(mockState.unstableRethrow).toHaveBeenCalledWith(err);
    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(errorSpy).not.toHaveBeenCalled();
    expect(handled).toEqual({
      httpStatus: 400,
      payload: {
        code: "VALIDATION_ERROR",
        message: "Invalid slug.",
        issues: [{ field: "slug", code: "INVALID_SLUG", message: "Invalid slug." }],
      },
    });
  });

  it("logs unexpected errors as error and strips internal details from public payload", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const handled = handleServerError(new Error("D1 syntax error near secret_table"), {
      event: "db.query.failed",
    });

    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(handled.httpStatus).toBe(500);
    expect(handled.payload.code).toBe("INTERNAL_ERROR");
    expect(handled.payload.message).not.toContain("secret_table");
  });
});
