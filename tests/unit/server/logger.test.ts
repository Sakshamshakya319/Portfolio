import { describe, expect, it, vi } from "vitest";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";

vi.mock("server-only", () => ({}));

import { serverLogger, summarizeErrorForLog } from "@/server/logging/logger";

describe("Structured server logger", () => {
  it("emits structured JSON across debug, info, warn, and error levels", () => {
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const d = serverLogger.debug("test.debug", { step: 1 });
    const i = serverLogger.info("test.info", { route: "/work", ok: true });
    const w = serverLogger.warn("test.warn", { context: { reason: "rate_limit" } });
    const e = serverLogger.error("test.error", {
      context: { route: "/contact" },
      error: new Error("synthetic upstream failure"),
    });

    expect(d.level).toBe("debug");
    expect(i.level).toBe("info");
    expect(w.level).toBe("warn");
    expect(e.level).toBe("error");

    expect(debugSpy).toHaveBeenCalledTimes(1);
    expect(infoSpy).toHaveBeenCalledTimes(1);
    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(errorSpy).toHaveBeenCalledTimes(1);

    const parsedInfo = JSON.parse(String(infoSpy.mock.calls[0]?.[0])) as Record<string, unknown>;
    expect(parsedInfo.event).toBe("test.info");
    expect(parsedInfo.context).toEqual({ route: "/work", ok: true });
  });

  it("redacts sensitive context keys as defense-in-depth and truncates long strings", () => {
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    const entry = serverLogger.info("auth.check", {
      route: "/admin",
      password: "synthetic-password-value",
      authorization: "Bearer synthetic-jwt-value",
      cookie: "cf_auth=synthetic-cookie",
      turnstileToken: "synthetic-turnstile",
      contactEmail: "visitor@example.com",
      rawMessage: "hello secret",
      longTag: "a".repeat(300),
    });

    expect(entry.context).toEqual({
      route: "/admin",
      password: "[REDACTED]",
      authorization: "[REDACTED]",
      cookie: "[REDACTED]",
      turnstileToken: "[REDACTED]",
      contactEmail: "[REDACTED]",
      rawMessage: "[REDACTED]",
      longTag: "a".repeat(256),
    });

    const serialized = String(infoSpy.mock.calls[0]?.[0]);
    expect(serialized).not.toContain("synthetic-password-value");
    expect(serialized).not.toContain("synthetic-jwt-value");
    expect(serialized).not.toContain("synthetic-cookie");
    expect(serialized).not.toContain("visitor@example.com");
  });

  it("summarizes AppError, native Error, and unknown thrown values without stack traces", () => {
    const appErr = new AppError({
      code: ERROR_CODES.CONFLICT,
      publicMessage: "Slug already exists.",
      internalMessage: "Unique constraint slug_idx violated",
    });

    expect(summarizeErrorForLog(appErr)).toEqual({
      name: "AppError",
      code: "CONFLICT",
      isExpected: true,
      message: "Unique constraint slug_idx violated",
    });

    const nativeErr = new TypeError("Invalid payload");
    const nativeSummary = summarizeErrorForLog(nativeErr);
    expect(nativeSummary).toEqual({
      name: "TypeError",
      isExpected: false,
      message: "Invalid payload",
    });
    expect("stack" in nativeSummary).toBe(false);

    expect(summarizeErrorForLog({ arbitrary: "secret" })).toEqual({
      name: "UnknownThrownValue",
      isExpected: false,
    });
  });
});
