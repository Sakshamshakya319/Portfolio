const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Converts an arbitrary title string into a URL-safe kebab-case CMS slug.
 */
export function slugifyCmsText(rawValue: string): string {
  const normalized = rawValue
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);

  return normalized || "untitled-entry";
}

/**
 * Validates a CMS slug for public routing safety and consistency.
 */
export function isValidCmsSlug(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length >= 2 && trimmed.length <= 120 && SLUG_PATTERN.test(trimmed);
}

/**
 * Builds a stable, non-expiring public delivery URL for an uploaded CMS object key.
 */
export function buildPublicMediaUrl(objectKey: string): string {
  const cleanKey = objectKey.trim().replace(/^\/+/, "");
  const encodedSegments = cleanKey
    .split("/")
    .filter((segment) => segment.length > 0)
    .map((segment) => encodeURIComponent(segment));
  return `/api/media/${encodedSegments.join("/")}`;
}

/**
 * Extracts a raw storage object key from either a bare key or a `/api/media/...` reference.
 */
export function extractStorageKeyFromMediaRef(mediaRef: string | null | undefined): string | null {
  if (!mediaRef) {
    return null;
  }
  const trimmed = mediaRef.trim();
  if (!trimmed) {
    return null;
  }
  if (trimmed.startsWith("/api/media/")) {
    const rawRest = trimmed.slice("/api/media/".length);
    try {
      return rawRest
        .split("/")
        .map((segment) => decodeURIComponent(segment))
        .join("/");
    } catch {
      return null;
    }
  }
  if (!trimmed.startsWith("/") && !trimmed.includes("://")) {
    return trimmed;
  }
  return null;
}
