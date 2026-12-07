import { describe, expect, it } from "vitest";
import {
  FOOTER_PRIMARY_LINKS,
  FOOTER_UTILITY_LINKS,
  IMPLEMENTED_ADMIN_ROUTES,
  IMPLEMENTED_PUBLIC_ROUTES,
  PLANNED_PUBLIC_ROUTES,
  PUBLIC_NAVIGATION_ITEMS,
} from "@/constants/routes";
import { isAppError } from "@/lib/errors/app-error";
import {
  buildJournalArticlePath,
  buildLabExperimentPath,
  buildProjectDetailPath,
  isSafeInternalRedirectPath,
  resolveSafeInternalRedirect,
} from "@/lib/routes/paths";

describe("Canonical route constants and safe path builders", () => {
  it("exposes only currently implemented public routes across primary and footer navigation", () => {
    const implementedHrefs = new Set<string>(Object.values(IMPLEMENTED_PUBLIC_ROUTES));
    expect(PUBLIC_NAVIGATION_ITEMS.length).toBeGreaterThanOrEqual(5);

    for (const item of [
      ...PUBLIC_NAVIGATION_ITEMS,
      ...FOOTER_PRIMARY_LINKS,
      ...FOOTER_UTILITY_LINKS,
    ]) {
      expect(implementedHrefs.has(item.href)).toBe(true);
    }

    expect(IMPLEMENTED_PUBLIC_ROUTES.home).toBe("/");
    expect(IMPLEMENTED_PUBLIC_ROUTES.work).toBe("/work");
    expect(IMPLEMENTED_PUBLIC_ROUTES.about).toBe("/about");
    expect(IMPLEMENTED_PUBLIC_ROUTES.blog).toBe("/blog");
    expect(IMPLEMENTED_PUBLIC_ROUTES.lab).toBe("/lab");
    expect(IMPLEMENTED_PUBLIC_ROUTES.now).toBe("/now");
    expect(IMPLEMENTED_PUBLIC_ROUTES.contact).toBe("/contact");
    expect(IMPLEMENTED_PUBLIC_ROUTES.resume).toBe("/resume");
    expect(IMPLEMENTED_ADMIN_ROUTES.unavailable).toBe("/admin");
    expect(PLANNED_PUBLIC_ROUTES.changelog).toBe("/changelog");
  });

  it("constructs validated detail paths for projects, articles, and lab experiments", () => {
    expect(buildProjectDetailPath("omnimesh-engine")).toBe("/work/omnimesh-engine");
    expect(buildJournalArticlePath("d1-consensus")).toBe("/blog/d1-consensus");
    expect(buildLabExperimentPath("polyhedral-lattice")).toBe("/lab/polyhedral-lattice");
  });

  it("rejects empty or unsafe slug segments with AppError(VALIDATION_ERROR)", () => {
    for (const badSlug of ["", "../admin", "work/nested", "Bad_Slug", "a%2fb"]) {
      expect(() => buildProjectDetailPath(badSlug)).toThrowError(
        expect.objectContaining({ code: "VALIDATION_ERROR" }),
      );
      try {
        buildJournalArticlePath(badSlug);
        throw new Error("Expected AppError");
      } catch (caught) {
        expect(isAppError(caught)).toBe(true);
      }
      expect(() => buildLabExperimentPath(badSlug)).toThrowError();
    }
  });

  it("blocks external, protocol-relative, backslash, and control-character redirects", () => {
    expect(isSafeInternalRedirectPath("/")).toBe(true);
    expect(isSafeInternalRedirectPath("/work/omnimesh?tab=arch")).toBe(true);

    for (const unsafeTarget of [
      "",
      "https://evil.example.com",
      "http://evil.example.com/work",
      "//evil.example.com",
      "/\\evil.example.com",
      "work/relative",
      "/work\nSet-Cookie: a=b",
      "/work\x00admin",
      "/work\x7f",
    ]) {
      expect(isSafeInternalRedirectPath(unsafeTarget)).toBe(false);
      expect(resolveSafeInternalRedirect(unsafeTarget, "/")).toBe("/");
    }

    // Even if a caller supplies an unsafe fallback, resolveSafeInternalRedirect enforces a safe fallback
    expect(resolveSafeInternalRedirect("https://evil.com", "https://also-evil.com")).toBe("/");
    expect(resolveSafeInternalRedirect("/blog", "/")).toBe("/blog");
    expect(resolveSafeInternalRedirect(null, "/")).toBe("/");
  });
});
