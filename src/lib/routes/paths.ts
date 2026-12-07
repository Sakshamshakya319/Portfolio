import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { validateSlug } from "@/lib/validation/primitives";

function buildValidatedDetailPath(prefix: string, slug: string, fieldName: string): string {
  const result = validateSlug(slug, { field: fieldName });
  if (!result.ok) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: result.error.message,
      issues: result.error.issues,
    });
  }

  return `${prefix}/${encodeURIComponent(result.data)}`;
}

/**
 * Build a validated case study detail path under /work/[slug].
 */
export function buildProjectDetailPath(slug: string): string {
  return buildValidatedDetailPath(IMPLEMENTED_PUBLIC_ROUTES.work, slug, "projectSlug");
}

/**
 * Build a validated journal article path under /blog/[slug].
 */
export function buildJournalArticlePath(slug: string): string {
  return buildValidatedDetailPath(IMPLEMENTED_PUBLIC_ROUTES.blog, slug, "articleSlug");
}

/**
 * Build a validated Developer Lab experiment path under /lab/[slug].
 */
export function buildLabExperimentPath(slug: string): string {
  return buildValidatedDetailPath(IMPLEMENTED_PUBLIC_ROUTES.lab, slug, "experimentSlug");
}

/**
 * Verify that a redirect target is a relative same-origin path without scheme or protocol-relative bypasses.
 */
export function isSafeInternalRedirectPath(target: string): boolean {
  if (target.length === 0 || !target.startsWith("/")) {
    return false;
  }

  if (target.startsWith("//") || target.includes("\\")) {
    return false;
  }

  for (let index = 0; index < target.length; index += 1) {
    const code = target.charCodeAt(index);
    if (code <= 0x1f || code === 0x7f) {
      return false;
    }
  }

  try {
    const parsed = new URL(target, "https://portfolio.invalid");
    return parsed.origin === "https://portfolio.invalid";
  } catch {
    return false;
  }
}

/**
 * Resolve a redirect candidate to a safe internal path, falling back to a trusted route.
 */
export function resolveSafeInternalRedirect(
  target: string | null | undefined,
  fallback: string = IMPLEMENTED_PUBLIC_ROUTES.home,
): string {
  if (typeof target !== "string" || !isSafeInternalRedirectPath(target)) {
    return isSafeInternalRedirectPath(fallback) ? fallback : IMPLEMENTED_PUBLIC_ROUTES.home;
  }

  return target;
}
