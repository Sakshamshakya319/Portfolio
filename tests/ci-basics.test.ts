import { describe, expect, it } from "vitest";
import { hasSensitiveAuthQueryKey } from "@/lib/auth/sensitive-auth-query";
import { isErrorCode } from "@/lib/errors/error-codes";
import { isValidCmsSlug, slugifyCmsText } from "@/lib/cms/slug";

describe("CI baseline utility tests", () => {
  it("recognizes supported application error codes only", () => {
    expect(isErrorCode("UNAUTHORIZED")).toBe(true);
    expect(isErrorCode("NOT_A_REAL_ERROR")).toBe(false);
    expect(isErrorCode(null)).toBe(false);
  });

  it("normalizes article titles into safe route slugs", () => {
    expect(slugifyCmsText("  Café Notes: Building in Public! ")).toBe(
      "cafe-notes-building-in-public",
    );
    expect(isValidCmsSlug("cafe-notes-building-in-public")).toBe(true);
    expect(isValidCmsSlug("not a safe/slug")).toBe(false);
  });

  it.each(["email", "password", "otp", "otpCode", "turnstileToken"])(
    "detects sensitive authentication query key %s case-insensitively",
    (key) => {
      expect(hasSensitiveAuthQueryKey({ [key]: "fixture" })).toBe(true);
    },
  );

  it("allows safe internal navigation parameters", () => {
    expect(hasSensitiveAuthQueryKey({ next: "/admin/settings" })).toBe(false);
  });
});
