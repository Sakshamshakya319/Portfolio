export const THEME_PREFERENCE_STORAGE_KEY = "lp_theme" as const;

export type IntroEligibilityReason =
  | "eligible"
  | "ineligible-route"
  | "already-played-in-document"
  | "reduced-motion"
  | "focus-theme";

export type IntroEligibilityResult = Readonly<{
  eligible: boolean;
  reason: IntroEligibilityReason;
}>;

/**
 * Returns true strictly on the root public archive route `/` so deep links and `/admin` bypass auto-play.
 */
export function isIntroEligibleRoute(pathname: string | null | undefined): boolean {
  if (typeof pathname !== "string") {
    return false;
  }
  const withoutHash = pathname.split("#")[0] ?? "";
  const withoutQuery = withoutHash.split("?")[0] ?? "";
  return withoutQuery === "/";
}

/**
 * Reads the currently active theme identifier safely without mutating DOM or unrelated storage.
 */
export function readActiveThemeName(
  doc?: Document | null,
  explicitStorage?: Storage | null,
): string {
  const targetDoc = doc === undefined ? (typeof document !== "undefined" ? document : null) : doc;
  const domTheme = targetDoc?.documentElement?.getAttribute("data-theme")?.trim().toLowerCase();
  if (domTheme && domTheme.length > 0) {
    return domTheme;
  }

  let storage: Storage | null = null;
  if (explicitStorage !== undefined) {
    storage = explicitStorage;
  } else if (typeof window !== "undefined") {
    try {
      storage = window.localStorage ?? null;
    } catch {
      storage = null;
    }
  }

  if (storage) {
    try {
      const storedTheme = storage.getItem(THEME_PREFERENCE_STORAGE_KEY)?.trim().toLowerCase();
      if (storedTheme && storedTheme.length > 0) {
        return storedTheme;
      }
    } catch {
      // Ignore unavailable storage and fall back to default theme.
    }
  }

  return "obsidian";
}

/**
 * Reads runtime OS reduced-motion preference safely.
 */
export function readPrefersReducedMotion(win?: Window | null): boolean {
  const targetWin = win === undefined ? (typeof window !== "undefined" ? window : null) : win;
  if (!targetWin || typeof targetWin.matchMedia !== "function") {
    return false;
  }
  try {
    return targetWin.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/**
 * Evaluates whether the introduction should play for the current fresh homepage document load.
 * Returning visitors and prior completions/skips do not disable playback on fresh loads.
 */
export function evaluateIntroEligibility(input: {
  pathname: string | null | undefined;
  prefersReducedMotion: boolean;
  activeTheme: string;
  hasCompletedInDocument?: boolean;
}): IntroEligibilityResult {
  if (!isIntroEligibleRoute(input.pathname)) {
    return { eligible: false, reason: "ineligible-route" };
  }
  if (input.hasCompletedInDocument) {
    return { eligible: false, reason: "already-played-in-document" };
  }
  if (input.prefersReducedMotion) {
    return { eligible: false, reason: "reduced-motion" };
  }
  if (input.activeTheme.trim().toLowerCase() === "focus") {
    return { eligible: false, reason: "focus-theme" };
  }

  return { eligible: true, reason: "eligible" };
}
