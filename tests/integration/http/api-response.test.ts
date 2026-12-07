import { describe, expect, it, vi } from "vitest";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({
  unstable_rethrow: () => {},
}));

import { apiError, apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

describe("API response builders", () => {
  it("constructs standardized JSON success responses with explicit status and headers", async () => {
    const response = apiSuccess(
      { items: ["alpha"] },
      { status: 201, headers: { "X-Request-Id": "req-123" } },
    );

    expect(response.status).toBe(201);
    expect(response.headers.get("Content-Type")).toBe("application/json; charset=utf-8");
    expect(response.headers.get("X-Request-Id")).toBe("req-123");
    await expect(response.json()).resolves.toEqual({
      success: true,
      data: { items: ["alpha"] },
    });
  });

  it("constructs standardized JSON error responses with Cache-Control: no-store", async () => {
    const response = apiError({ code: "NOT_FOUND", message: "Resource missing." }, 404);

    expect(response.status).toBe(404);
    expect(response.headers.get("Content-Type")).toBe("application/json; charset=utf-8");
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    await expect(response.json()).resolves.toEqual({
      success: false,
      error: { code: "NOT_FOUND", message: "Resource missing." },
    });
  });

  it("guards against invalid or null-body HTTP status codes on apiSuccess", async () => {
    for (const invalidStatus of [204, 205, 500, 200.5, Number.NaN]) {
      const response = apiSuccess({ ok: true }, { status: invalidStatus });
      expect(response.status).toBe(200);
    }
  });

  it("guards against invalid or non-error HTTP status codes on apiError", async () => {
    for (const invalidStatus of [200, 302, 404.5, Number.NaN, 999]) {
      const response = apiError(
        { code: "INTERNAL_ERROR", message: "Error" },
        invalidStatus,
      );
      expect(response.status).toBe(500);
    }
  });

  it("normalizes unknown thrown values safely via apiErrorFromUnknown", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});

    const expectedResponse = apiErrorFromUnknown(
      new AppError({
        code: ERROR_CODES.RATE_LIMITED,
        publicMessage: "Slow down.",
      }),
      { event: "contact.rate_limited" },
    );
    expect(expectedResponse.status).toBe(429);
    await expect(expectedResponse.json()).resolves.toEqual({
      success: false,
      error: { code: "RATE_LIMITED", message: "Slow down." },
    });

    const unexpectedResponse = apiErrorFromUnknown(
      new Error("Internal credential=synthetic_secret"),
      { event: "contact.submit_failed" },
    );
    expect(unexpectedResponse.status).toBe(500);
    const body = (await unexpectedResponse.json()) as {
      success: boolean;
      error: { code: string; message: string };
    };
    expect(body.success).toBe(false);
    expect(body.error.code).toBe("INTERNAL_ERROR");
    expect(body.error.message).not.toContain("synthetic_secret");
  });
});
