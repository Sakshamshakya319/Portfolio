/**
 * Lifecycle states matching docs/design/intro/specifications/intro-state-machine.json
 * adapted for automatic playback on every fresh homepage document load.
 */
export type IntroLifecycleState =
  | "uninitialized"
  | "checking-preferences"
  | "preparing"
  | "playing"
  | "transitioning"
  | "skipping"
  | "completed"
  | "bypassed"
  | "fallback"
  | "failed";

/**
 * High-level readiness phases aligned with lifecycle verification contracts.
 */
export type ReadinessPhase =
  | "INITIALIZING"
  | "PREPARING"
  | "LOADING"
  | "READY"
  | "EXITING"
  | "COMPLETED"
  | "FAILED"
  | "SKIPPED"
  | "FALLBACK";

export type IntroLifecycleEvent =
  | "mount-once"
  | "ineligible-visit"
  | "eligible-document-load"
  | "preference-read-error"
  | "ready-before-deadline"
  | "timeout-or-unsupported-graphics"
  | "skip"
  | "skip-or-escape"
  | "timeline-ended"
  | "context-loss-or-scene-error"
  | "navigation-away"
  | "content-revealed-and-cleaned"
  | "handoff-finished"
  | "static-resolved-or-continue"
  | "recover-static"
  | "render-page-directly";

export type IntroSceneId =
  | "arrival"
  | "hello"
  | "greeting-hi"
  | "greeting-fr"
  | "greeting-ja"
  | "from-thought"
  | "always-building"
  | "foreground-exit"
  | "homepage-reveal";

export type IntroSceneSpec = Readonly<{
  id: IntroSceneId;
  startMs: number;
  endMs: number;
  label: string;
  greetingText: string | null;
  greetingLang: string | null;
  greetingDir: "ltr" | "rtl";
  primaryText: string | null;
  supportingText: string | null;
}>;

export const INTRO_TIMING = {
  targetDurationMs: 4800,
  handoffDurationMs: 350,
  hardMaximumMs: 5000,
  graphicsReadinessDeadlineMs: 350,
  fallbackHoldMs: 1200,
} as const;

export const INTRO_SCENES: readonly IntroSceneSpec[] = [
  {
    id: "arrival",
    startMs: 0,
    endMs: 350,
    label: "Arrival",
    greetingText: null,
    greetingLang: null,
    greetingDir: "ltr",
    primaryText: null,
    supportingText: null,
  },
  {
    id: "hello",
    startMs: 350,
    endMs: 1700,
    label: "Hello",
    greetingText: "hello",
    greetingLang: "en",
    greetingDir: "ltr",
    primaryText: null,
    supportingText: null,
  },
  {
    id: "greeting-hi",
    startMs: 1700,
    endMs: 2080,
    label: "Namaste",
    greetingText: "नमस्ते",
    greetingLang: "hi",
    greetingDir: "ltr",
    primaryText: null,
    supportingText: null,
  },
  {
    id: "greeting-fr",
    startMs: 2080,
    endMs: 2460,
    label: "Bonjour",
    greetingText: "bonjour",
    greetingLang: "fr",
    greetingDir: "ltr",
    primaryText: null,
    supportingText: null,
  },
  {
    id: "greeting-ja",
    startMs: 2460,
    endMs: 2840,
    label: "Konnichiwa",
    greetingText: "こんにちは",
    greetingLang: "ja",
    greetingDir: "ltr",
    primaryText: null,
    supportingText: null,
  },
  {
    id: "from-thought",
    startMs: 2840,
    endMs: 3550,
    label: "From Thought to Creation",
    greetingText: null,
    greetingLang: null,
    greetingDir: "ltr",
    primaryText: "From Thought to Creation.",
    supportingText: "Ideas gather structure before they become form.",
  },
  {
    id: "always-building",
    startMs: 3550,
    endMs: 4150,
    label: "Always Building",
    greetingText: null,
    greetingLang: null,
    greetingDir: "ltr",
    primaryText: "Always Building.",
    supportingText: "The Architectural Living Archive.",
  },
  {
    id: "foreground-exit",
    startMs: 4150,
    endMs: 4450,
    label: "Foreground Exit",
    greetingText: null,
    greetingLang: null,
    greetingDir: "ltr",
    primaryText: "Always Building.",
    supportingText: "The Architectural Living Archive.",
  },
  {
    id: "homepage-reveal",
    startMs: 4450,
    endMs: 4800,
    label: "Archive Reveal",
    greetingText: null,
    greetingLang: null,
    greetingDir: "ltr",
    primaryText: null,
    supportingText: null,
  },
] as const;

const TRANSITION_TABLE: Readonly<
  Record<IntroLifecycleState, Partial<Readonly<Record<IntroLifecycleEvent, IntroLifecycleState>>>>
> = {
  uninitialized: {
    "mount-once": "checking-preferences",
  },
  "checking-preferences": {
    "ineligible-visit": "bypassed",
    "eligible-document-load": "preparing",
    "preference-read-error": "failed",
    "navigation-away": "bypassed",
  },
  preparing: {
    "ready-before-deadline": "playing",
    "timeout-or-unsupported-graphics": "fallback",
    skip: "skipping",
    "skip-or-escape": "skipping",
    "navigation-away": "bypassed",
  },
  playing: {
    skip: "skipping",
    "skip-or-escape": "skipping",
    "timeline-ended": "transitioning",
    "context-loss-or-scene-error": "fallback",
    "navigation-away": "bypassed",
  },
  transitioning: {
    skip: "skipping",
    "skip-or-escape": "skipping",
    "handoff-finished": "completed",
    "navigation-away": "bypassed",
  },
  skipping: {
    "content-revealed-and-cleaned": "completed",
    "navigation-away": "bypassed",
  },
  fallback: {
    "static-resolved-or-continue": "completed",
    skip: "skipping",
    "skip-or-escape": "skipping",
    "navigation-away": "bypassed",
  },
  failed: {
    "recover-static": "fallback",
    "render-page-directly": "bypassed",
  },
  completed: {},
  bypassed: {},
};

const READINESS_PHASE_MAP: Readonly<Record<IntroLifecycleState, ReadinessPhase>> = {
  uninitialized: "INITIALIZING",
  "checking-preferences": "PREPARING",
  preparing: "LOADING",
  playing: "READY",
  transitioning: "EXITING",
  completed: "COMPLETED",
  bypassed: "COMPLETED",
  skipping: "SKIPPED",
  fallback: "FALLBACK",
  failed: "FAILED",
};

/**
 * Pure deterministic transition function returning the next state or unchanged state for stale events.
 */
export function transitionIntroState(
  current: IntroLifecycleState,
  event: IntroLifecycleEvent,
): IntroLifecycleState {
  const next = TRANSITION_TABLE[current]?.[event];
  return next ?? current;
}

/**
 * Maps an internal intro lifecycle state to its high-level readiness phase.
 */
export function getReadinessPhase(state: IntroLifecycleState): ReadinessPhase {
  return READINESS_PHASE_MAP[state];
}

/**
 * Returns whether the intro stage overlay should currently render over the viewport.
 */
export function isIntroOverlayVisible(state: IntroLifecycleState): boolean {
  return (
    state === "preparing" ||
    state === "playing" ||
    state === "transitioning" ||
    state === "fallback"
  );
}

/**
 * Computes eased 0..1 handwritten hello stroke drawing progress from elapsed timeline milliseconds.
 */
export function computeHelloStrokeProgress(elapsedMs: number): number {
  const start = 350;
  const duration = 1280;
  const t = Math.max(0, Math.min(1, (elapsedMs - start) / duration));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Resolves the active storyboard scene for a given elapsed timeline timestamp in milliseconds.
 */
export function resolveIntroSceneAt(elapsedMs: number): IntroSceneSpec {
  const clamped = Math.max(0, Math.min(elapsedMs, INTRO_TIMING.targetDurationMs));
  for (const scene of INTRO_SCENES) {
    if (clamped < scene.endMs) {
      return scene;
    }
  }
  return INTRO_SCENES[INTRO_SCENES.length - 1];
}
