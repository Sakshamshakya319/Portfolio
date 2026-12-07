import { describe, expect, it } from "vitest";
import {
  isLoopbackHostname,
  parseBoundedInteger,
  validateBooleanInput,
  validateEnumValue,
  validateOptionalString,
  validatePaginationParams,
  validateRequiredString,
  validateSafeHttpUrl,
  validateSlug,
} from "@/lib/validation/primitives";

describe("Validation primitives", () => {
  describe("validateRequiredString & validateOptionalString", () => {
    it("trims and accepts valid required strings within bounds", () => {
      const result = validateRequiredString("  Living Portfolio  ", {
        field: "title",
        minLength: 3,
        maxLength: 30,
      });
      expect(result).toEqual({ ok: true, data: "Living Portfolio" });
    });

    it("preserves whitespace when trim=false and rejects short, long, blank, or non-string input", () => {
      expect(validateRequiredString(" ab ", { field: "code", trim: false })).toEqual({
        ok: true,
        data: " ab ",
      });
      expect(validateRequiredString("   ", { field: "title" }).ok).toBe(false);
      expect(validateRequiredString("ab", { field: "title", minLength: 3 }).ok).toBe(false);
      expect(validateRequiredString("abcdef", { field: "title", maxLength: 5 }).ok).toBe(false);
      expect(validateRequiredString(123, { field: "title" }).ok).toBe(false);
      expect(validateRequiredString(null, { field: "title" }).ok).toBe(false);
    });

    it("normalizes undefined, null, and whitespace-only optional strings to undefined", () => {
      expect(validateOptionalString(undefined, { field: "bio" })).toEqual({
        ok: true,
        data: undefined,
      });
      expect(validateOptionalString(null, { field: "bio" })).toEqual({
        ok: true,
        data: undefined,
      });
      expect(validateOptionalString("   ", { field: "bio" })).toEqual({
        ok: true,
        data: undefined,
      });
      expect(validateOptionalString("  Engineer  ", { field: "bio", maxLength: 20 })).toEqual({
        ok: true,
        data: "Engineer",
      });
      expect(validateOptionalString(42, { field: "bio" }).ok).toBe(false);
      expect(validateOptionalString("a", { field: "bio", minLength: 3 }).ok).toBe(false);
    });
  });

  describe("parseBoundedInteger", () => {
    it("parses valid integers and applies defaults for missing inputs", () => {
      expect(parseBoundedInteger("42", { field: "limit", min: 1, max: 100 })).toEqual({
        ok: true,
        data: 42,
      });
      expect(parseBoundedInteger(1, { field: "limit", min: 1, max: 100 })).toEqual({
        ok: true,
        data: 1,
      });
      expect(parseBoundedInteger(100, { field: "limit", min: 1, max: 100 })).toEqual({
        ok: true,
        data: 100,
      });
      expect(
        parseBoundedInteger(undefined, { field: "limit", min: 1, max: 100, defaultValue: 20 }),
      ).toEqual({
        ok: true,
        data: 20,
      });
    });

    it("rejects missing without default, out-of-range, non-integer, Infinity, and NaN", () => {
      expect(parseBoundedInteger(undefined, { field: "limit", min: 1, max: 100 }).ok).toBe(false);
      expect(parseBoundedInteger(0, { field: "limit", min: 1, max: 100 }).ok).toBe(false);
      expect(parseBoundedInteger(101, { field: "limit", min: 1, max: 100 }).ok).toBe(false);
      expect(parseBoundedInteger("12.5", { field: "limit", min: 1, max: 100 }).ok).toBe(false);
      expect(parseBoundedInteger("12px", { field: "limit", min: 1, max: 100 }).ok).toBe(false);
      expect(parseBoundedInteger("   ", { field: "limit", min: 1, max: 100 }).ok).toBe(false);
      expect(parseBoundedInteger(Number.POSITIVE_INFINITY, { field: "limit", min: 1, max: 100 }).ok).toBe(false);
      expect(parseBoundedInteger(Number.NaN, { field: "limit", min: 1, max: 100 }).ok).toBe(false);
      expect(parseBoundedInteger({}, { field: "limit", min: 1, max: 100 }).ok).toBe(false);
    });
  });

  describe("validateEnumValue & validateBooleanInput", () => {
    it("enforces exact case-sensitive enum membership", () => {
      const themes = ["obsidian", "canvas", "terminal", "blueprint", "focus"] as const;
      expect(validateEnumValue("obsidian", themes, { field: "theme" })).toEqual({
        ok: true,
        data: "obsidian",
      });
      expect(validateEnumValue("Obsidian", themes, { field: "theme" }).ok).toBe(false);
      expect(validateEnumValue("unknown", themes, { field: "theme" }).ok).toBe(false);
      expect(validateEnumValue(undefined, themes, { field: "theme" }).ok).toBe(false);
    });

    it("parses booleans and case-insensitive boolean strings", () => {
      expect(validateBooleanInput(true, { field: "published" })).toEqual({ ok: true, data: true });
      expect(validateBooleanInput(false, { field: "published" })).toEqual({ ok: true, data: false });
      expect(validateBooleanInput(" TRUE ", { field: "published" })).toEqual({
        ok: true,
        data: true,
      });
      expect(validateBooleanInput("false", { field: "published" })).toEqual({
        ok: true,
        data: false,
      });
      expect(validateBooleanInput("yes", { field: "published" }).ok).toBe(false);
      expect(validateBooleanInput(1, { field: "published" }).ok).toBe(false);
      expect(validateBooleanInput(undefined, { field: "published" }).ok).toBe(false);
    });
  });

  describe("validateSlug", () => {
    it("accepts valid lowercase hyphenated slugs", () => {
      expect(validateSlug("living-portfolio-2026")).toEqual({
        ok: true,
        data: "living-portfolio-2026",
      });
      expect(validateSlug("a")).toEqual({ ok: true, data: "a" });
    });

    it("rejects traversal, separators, uppercase, whitespace, percent-encoding, and empty strings", () => {
      for (const bad of [
        "",
        "UpperCase",
        "with space",
        "../admin",
        "a/b",
        "a\\b",
        "a%2fb",
        "-leading",
        "trailing-",
        "double--hyphen",
      ]) {
        expect(validateSlug(bad).ok).toBe(false);
      }
      expect(validateSlug(123).ok).toBe(false);
      expect(validateSlug("a".repeat(101)).ok).toBe(false);
    });
  });

  describe("validateSafeHttpUrl & isLoopbackHostname", () => {
    it("validates safe HTTPS and development HTTP URLs", () => {
      const httpsRes = validateSafeHttpUrl("https://portfolio.example.com/work", { field: "url" });
      expect(httpsRes.ok).toBe(true);
      if (httpsRes.ok) {
        expect(httpsRes.data.origin).toBe("https://portfolio.example.com");
      }

      const devRes = validateSafeHttpUrl("http://localhost:3000", {
        field: "url",
        allowHttp: true,
        allowLocalhost: true,
        allowPath: false,
      });
      expect(devRes.ok).toBe(true);
    });

    it("rejects unsafe protocols, credentials, whitespace, paths when disallowed, and loopback hosts", () => {
      expect(validateSafeHttpUrl("javascript:alert(1)", { field: "url" }).ok).toBe(false);
      expect(validateSafeHttpUrl("data:text/html,hi", { field: "url" }).ok).toBe(false);
      expect(validateSafeHttpUrl("https://user:pass@example.com", { field: "url" }).ok).toBe(false);
      expect(validateSafeHttpUrl(" https://example.com ", { field: "url" }).ok).toBe(false);
      expect(validateSafeHttpUrl("not a url", { field: "url" }).ok).toBe(false);
      expect(
        validateSafeHttpUrl("https://example.com/subpath", { field: "url", allowPath: false }).ok,
      ).toBe(false);
      expect(
        validateSafeHttpUrl("http://example.com", { field: "url", allowHttp: false }).ok,
      ).toBe(false);
      expect(
        validateSafeHttpUrl("https://127.0.0.1", { field: "url", allowLocalhost: false }).ok,
      ).toBe(false);

      expect(isLoopbackHostname("localhost")).toBe(true);
      expect(isLoopbackHostname("LOCALHOST.")).toBe(true);
      expect(isLoopbackHostname("sub.localhost")).toBe(true);
      expect(isLoopbackHostname("[::1]")).toBe(true);
      expect(isLoopbackHostname("0.0.0.0")).toBe(true);
      expect(isLoopbackHostname("127.0.0.1")).toBe(true);
      expect(isLoopbackHostname("example.com")).toBe(false);
    });
  });

  describe("validatePaginationParams", () => {
    it("normalizes defaults and valid bounded pagination params", () => {
      expect(validatePaginationParams({})).toEqual({
        ok: true,
        data: { page: 1, pageSize: 20, offset: 0 },
      });
      expect(validatePaginationParams({ page: "3", pageSize: "25" })).toEqual({
        ok: true,
        data: { page: 3, pageSize: 25, offset: 50 },
      });
    });

    it("rejects invalid ranges and excessively large limits", () => {
      expect(validatePaginationParams({ page: "0" }).ok).toBe(false);
      expect(validatePaginationParams({ page: "-1" }).ok).toBe(false);
      expect(validatePaginationParams({ pageSize: "101" }).ok).toBe(false);
      expect(validatePaginationParams({ page: "abc" }).ok).toBe(false);
    });
  });
});
