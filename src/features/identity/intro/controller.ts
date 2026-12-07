import {
  evaluateIntroEligibility,
  isIntroEligibleRoute,
  readActiveThemeName,
  readPrefersReducedMotion,
  type IntroEligibilityReason,
} from "./preferences";
import {
  computeHelloStrokeProgress,
  getReadinessPhase,
  INTRO_SCENES,
  INTRO_TIMING,
  isIntroOverlayVisible,
  resolveIntroSceneAt,
  transitionIntroState,
  type IntroLifecycleState,
  type IntroSceneId,
  type IntroSceneSpec,
  type ReadinessPhase,
} from "./state";

export type IntroControllerSnapshot = Readonly<{
  state: IntroLifecycleState;
  phase: ReadinessPhase;
  scene: IntroSceneSpec;
  elapsedMs: number;
  progress: number;
  isVisible: boolean;
  reducedMotion: boolean;
  activeTheme: string;
  eligibilityReason: IntroEligibilityReason | "fallback" | null;
}>;

export type IntroFrameProgress = Readonly<{
  elapsedMs: number;
  progress: number;
  helloStrokeProgress: number;
}>;

export type IntroControllerAdapter = Readonly<{
  now?: () => number;
  setTimeoutFn?: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>;
  clearTimeoutFn?: (handle: ReturnType<typeof setTimeout>) => void;
  requestFrame?: (fn: (ts: number) => void) => number;
  cancelFrame?: (handle: number) => void;
  storage?: Storage | null;
  doc?: Document | null;
  win?: Window | null;
  checkGraphicsSupport?: () => boolean;
  awaitAssetReadiness?: () => Promise<void>;
  ignoreDocumentPlaybackLock?: boolean;
  onProgress?: (frame: IntroFrameProgress) => void;
  onSnapshot: (snapshot: IntroControllerSnapshot) => void;
}>;

const ARRIVAL_SCENE = INTRO_SCENES[0];
const FINAL_IDENTITY_SCENE = INTRO_SCENES[6];

/**
 * In-memory document-scoped flag ensuring the intro plays once per document load
 * (never replaying on internal client navigation), while resetting automatically on refresh/new tab.
 */
let documentIntroSettled = false;

export function resetDocumentIntroStateForTest(): void {
  documentIntroSettled = false;
}

export function hasDocumentIntroSettled(): boolean {
  return documentIntroSettled;
}

export function markDocumentIntroBypassedOnSubroute(): void {
  documentIntroSettled = true;
}

function defaultGraphicsSupportCheck(win: Window | null): boolean {
  if (!win) {
    return false;
  }
  return typeof win.requestAnimationFrame === "function";
}

function defaultAwaitAssetReadiness(doc: Document | null): Promise<void> {
  if (!doc || !("fonts" in doc) || !doc.fonts?.ready) {
    return Promise.resolve();
  }
  return doc.fonts.ready.then(
    () => undefined,
    () => undefined,
  );
}

/**
 * Single-owner lifecycle controller coordinating readiness, automatic document-load playback,
 * frame-accurate SVG stroke progress without React re-renders, skip, and cleanup.
 */
export class IntroController {
  private state: IntroLifecycleState = "uninitialized";
  private elapsedMs = 0;
  private reducedMotion = false;
  private activeTheme = "obsidian";
  private eligibilityReason: IntroControllerSnapshot["eligibilityReason"] = null;
  private generation = 0;
  private disposed = false;
  private lastEmittedState: IntroLifecycleState | null = null;
  private lastEmittedSceneId: IntroSceneId | null = null;

  private deadlineTimer: ReturnType<typeof setTimeout> | null = null;
  private hardCapTimer: ReturnType<typeof setTimeout> | null = null;
  private fallbackTimer: ReturnType<typeof setTimeout> | null = null;
  private rafHandle: number | null = null;
  private playbackStartMs: number | null = null;

  private readonly now: () => number;
  private readonly setTimeoutFn: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>;
  private readonly clearTimeoutFn: (handle: ReturnType<typeof setTimeout>) => void;
  private readonly requestFrame: (fn: (ts: number) => void) => number;
  private readonly cancelFrame: (handle: number) => void;
  private readonly storage?: Storage | null;
  private readonly doc: Document | null;
  private readonly win: Window | null;
  private readonly checkGraphicsSupport: () => boolean;
  private readonly awaitAssetReadiness: () => Promise<void>;
  private readonly ignoreDocumentPlaybackLock: boolean;
  private readonly onProgress?: (frame: IntroFrameProgress) => void;
  private readonly onSnapshot: (snapshot: IntroControllerSnapshot) => void;

  constructor(adapter: IntroControllerAdapter) {
    const defaultWin = typeof window !== "undefined" ? window : null;
    const defaultDoc = typeof document !== "undefined" ? document : null;

    this.win = adapter.win === undefined ? defaultWin : adapter.win;
    this.doc = adapter.doc === undefined ? defaultDoc : adapter.doc;
    this.storage = adapter.storage;
    this.now = adapter.now ?? (() => (typeof performance !== "undefined" ? performance.now() : Date.now()));
    this.setTimeoutFn = adapter.setTimeoutFn ?? ((fn, ms) => globalThis.setTimeout(fn, ms));
    this.clearTimeoutFn = adapter.clearTimeoutFn ?? ((handle) => globalThis.clearTimeout(handle));
    this.requestFrame =
      adapter.requestFrame ??
      ((fn) => {
        if (this.win && typeof this.win.requestAnimationFrame === "function") {
          return this.win.requestAnimationFrame(fn);
        }
        return Number(this.setTimeoutFn(() => fn(this.now()), 16));
      });
    this.cancelFrame =
      adapter.cancelFrame ??
      ((handle) => {
        if (this.win && typeof this.win.cancelAnimationFrame === "function") {
          this.win.cancelAnimationFrame(handle);
        } else {
          this.clearTimeoutFn(handle as unknown as ReturnType<typeof setTimeout>);
        }
      });
    this.checkGraphicsSupport =
      adapter.checkGraphicsSupport ?? (() => defaultGraphicsSupportCheck(this.win));
    this.awaitAssetReadiness =
      adapter.awaitAssetReadiness ?? (() => defaultAwaitAssetReadiness(this.doc));
    this.ignoreDocumentPlaybackLock = adapter.ignoreDocumentPlaybackLock ?? false;
    this.onProgress = adapter.onProgress;
    this.onSnapshot = adapter.onSnapshot;
  }

  getSnapshot(): IntroControllerSnapshot {
    const scene =
      this.state === "fallback"
        ? FINAL_IDENTITY_SCENE
        : this.state === "preparing"
          ? ARRIVAL_SCENE
          : resolveIntroSceneAt(this.elapsedMs);

    return {
      state: this.state,
      phase: getReadinessPhase(this.state),
      scene,
      elapsedMs: this.elapsedMs,
      progress: Math.max(0, Math.min(1, this.elapsedMs / INTRO_TIMING.targetDurationMs)),
      isVisible: isIntroOverlayVisible(this.state),
      reducedMotion: this.reducedMotion,
      activeTheme: this.activeTheme,
      eligibilityReason: this.eligibilityReason,
    };
  }

  start(pathname: string): void {
    if (this.disposed || this.state !== "uninitialized") {
      return;
    }

    const gen = ++this.generation;
    this.state = transitionIntroState(this.state, "mount-once");
    this.emitSnapshot();

    this.reducedMotion = readPrefersReducedMotion(this.win);
    this.activeTheme = readActiveThemeName(this.doc, this.storage);

    const eligibility = evaluateIntroEligibility({
      pathname,
      prefersReducedMotion: this.reducedMotion,
      activeTheme: this.activeTheme,
      hasCompletedInDocument: !this.ignoreDocumentPlaybackLock && documentIntroSettled,
    });
    this.eligibilityReason = eligibility.reason;

    if (!eligibility.eligible) {
      this.state = transitionIntroState(this.state, "ineligible-visit");
      this.emitSnapshot();
      return;
    }

    this.state = transitionIntroState(this.state, "eligible-document-load");
    this.beginPreparation(gen);
  }

  skip(): void {
    if (
      this.disposed ||
      this.state === "uninitialized" ||
      this.state === "completed" ||
      this.state === "bypassed"
    ) {
      return;
    }

    ++this.generation;
    this.clearAsyncHandles();
    if (!this.ignoreDocumentPlaybackLock) {
      documentIntroSettled = true;
    }

    if (this.state === "checking-preferences") {
      this.state = transitionIntroState(this.state, "ineligible-visit");
      this.emitSnapshot();
      return;
    }

    this.state = transitionIntroState(this.state, "skip");
    this.emitSnapshot();

    this.state = transitionIntroState(this.state, "content-revealed-and-cleaned");
    this.emitSnapshot();
  }

  handleRouteChange(nextPathname: string): void {
    if (this.disposed || isIntroEligibleRoute(nextPathname)) {
      return;
    }
    if (!isIntroOverlayVisible(this.state) && this.state !== "checking-preferences") {
      return;
    }

    ++this.generation;
    this.clearAsyncHandles();
    this.state = transitionIntroState(this.state, "navigation-away");
    this.emitSnapshot();
  }

  handleVisibilityChange(hidden: boolean): void {
    if (this.disposed || !hidden) {
      return;
    }
    if (this.state === "playing" || this.state === "transitioning") {
      this.skip();
    } else if (this.state === "preparing" || this.state === "fallback") {
      ++this.generation;
      this.clearAsyncHandles();
      this.state = transitionIntroState(this.state, "navigation-away");
      this.emitSnapshot();
    }
  }

  handleGraphicsError(): void {
    if (this.disposed || (this.state !== "preparing" && this.state !== "playing")) {
      return;
    }
    const gen = ++this.generation;
    this.clearAsyncHandles();
    this.enterFallback(gen);
  }

  handleEnvironmentPreferenceChange(input: {
    prefersReducedMotion?: boolean;
    activeTheme?: string;
  }): void {
    if (this.disposed) {
      return;
    }
    if (input.prefersReducedMotion !== undefined) {
      this.reducedMotion = input.prefersReducedMotion;
    }
    if (input.activeTheme !== undefined) {
      this.activeTheme = input.activeTheme.trim().toLowerCase() || "obsidian";
    }

    const shouldCancelMotion = this.reducedMotion || this.activeTheme === "focus";
    if (shouldCancelMotion && (this.state === "preparing" || this.state === "playing")) {
      const gen = ++this.generation;
      this.clearAsyncHandles();
      this.enterFallback(gen);
    } else if (this.state !== "uninitialized") {
      this.emitSnapshot(true);
    }
  }

  dispose(): void {
    if (this.disposed) {
      return;
    }
    this.disposed = true;
    ++this.generation;
    this.clearAsyncHandles();
  }

  private beginPreparation(gen: number): void {
    this.emitProgress();
    this.emitSnapshot();

    if (!this.checkGraphicsSupport()) {
      this.enterFallback(gen);
      return;
    }

    this.hardCapTimer = this.setTimeoutFn(() => {
      if (this.disposed || this.generation !== gen) {
        return;
      }
      if (isIntroOverlayVisible(this.state)) {
        this.finishNormally(gen);
      }
    }, INTRO_TIMING.hardMaximumMs);

    this.deadlineTimer = this.setTimeoutFn(() => {
      if (this.disposed || this.generation !== gen || this.state !== "preparing") {
        return;
      }
      this.enterFallback(gen);
    }, INTRO_TIMING.graphicsReadinessDeadlineMs);

    // Commit only after first animation frame so React Strict Mode mount #1 cleanup cancels cleanly.
    this.rafHandle = this.requestFrame(() => {
      if (this.disposed || this.generation !== gen || this.state !== "preparing") {
        return;
      }

      void this.awaitAssetReadiness().then(
        () => {
          if (this.disposed || this.generation !== gen || this.state !== "preparing") {
            return;
          }
          this.beginPlayback(gen);
        },
        () => {
          if (this.disposed || this.generation !== gen || this.state !== "preparing") {
            return;
          }
          this.enterFallback(gen);
        },
      );
    });
  }

  private beginPlayback(gen: number): void {
    if (this.doc?.visibilityState === "hidden") {
      ++this.generation;
      this.clearAsyncHandles();
      this.state = transitionIntroState(this.state, "navigation-away");
      this.emitSnapshot();
      return;
    }

    if (this.deadlineTimer !== null) {
      this.clearTimeoutFn(this.deadlineTimer);
      this.deadlineTimer = null;
    }

    if (!this.ignoreDocumentPlaybackLock) {
      documentIntroSettled = true;
    }

    this.state = transitionIntroState(this.state, "ready-before-deadline");
    this.playbackStartMs = this.now();
    this.elapsedMs = 0;
    this.emitProgress();
    this.emitSnapshot();

    const step = () => {
      if (
        this.disposed ||
        this.generation !== gen ||
        (this.state !== "playing" && this.state !== "transitioning")
      ) {
        return;
      }

      const startTime = this.playbackStartMs ?? this.now();
      const elapsed = Math.max(0, this.now() - startTime);
      this.elapsedMs = Math.min(elapsed, INTRO_TIMING.targetDurationMs);
      this.emitProgress();

      if (this.elapsedMs >= INTRO_TIMING.targetDurationMs) {
        this.finishNormally(gen);
        return;
      }

      if (
        this.state === "playing" &&
        this.elapsedMs >= INTRO_TIMING.targetDurationMs - INTRO_TIMING.handoffDurationMs
      ) {
        this.state = transitionIntroState(this.state, "timeline-ended");
      }

      const currentSceneId = resolveIntroSceneAt(this.elapsedMs).id;
      if (this.state !== this.lastEmittedState || currentSceneId !== this.lastEmittedSceneId) {
        this.emitSnapshot();
      }

      this.rafHandle = this.requestFrame(step);
    };

    this.rafHandle = this.requestFrame(step);
  }

  private enterFallback(gen: number): void {
    if (this.deadlineTimer !== null) {
      this.clearTimeoutFn(this.deadlineTimer);
      this.deadlineTimer = null;
    }
    if (this.rafHandle !== null) {
      this.cancelFrame(this.rafHandle);
      this.rafHandle = null;
    }

    if (!this.ignoreDocumentPlaybackLock) {
      documentIntroSettled = true;
    }

    this.eligibilityReason = "fallback";
    this.elapsedMs = FINAL_IDENTITY_SCENE.startMs;
    const event =
      this.state === "playing"
        ? "context-loss-or-scene-error"
        : "timeout-or-unsupported-graphics";
    this.state = transitionIntroState(this.state, event);
    this.emitProgress();
    this.emitSnapshot(true);

    this.fallbackTimer = this.setTimeoutFn(() => {
      if (this.disposed || this.generation !== gen || this.state !== "fallback") {
        return;
      }
      this.clearAsyncHandles();
      this.state = transitionIntroState(this.state, "static-resolved-or-continue");
      this.emitSnapshot(true);
    }, INTRO_TIMING.fallbackHoldMs);
  }

  private finishNormally(gen: number): void {
    if (this.disposed || this.generation !== gen) {
      return;
    }
    this.clearAsyncHandles();
    this.elapsedMs = INTRO_TIMING.targetDurationMs;
    this.emitProgress();
    if (this.state === "playing") {
      this.state = transitionIntroState(this.state, "timeline-ended");
    }
    if (this.state === "transitioning") {
      this.state = transitionIntroState(this.state, "handoff-finished");
    } else if (this.state === "fallback") {
      this.state = transitionIntroState(this.state, "static-resolved-or-continue");
    } else if (this.state === "preparing") {
      this.state = transitionIntroState(this.state, "skip");
      this.state = transitionIntroState(this.state, "content-revealed-and-cleaned");
    }
    this.emitSnapshot(true);
  }

  private emitProgress(): void {
    if (this.disposed || !this.onProgress) {
      return;
    }
    this.onProgress({
      elapsedMs: this.elapsedMs,
      progress: Math.max(0, Math.min(1, this.elapsedMs / INTRO_TIMING.targetDurationMs)),
      helloStrokeProgress: computeHelloStrokeProgress(this.elapsedMs),
    });
  }

  private emitSnapshot(force = false): void {
    if (this.disposed) {
      return;
    }
    const snapshot = this.getSnapshot();
    if (
      !force &&
      snapshot.state === this.lastEmittedState &&
      snapshot.scene.id === this.lastEmittedSceneId
    ) {
      return;
    }
    this.lastEmittedState = snapshot.state;
    this.lastEmittedSceneId = snapshot.scene.id;
    this.onSnapshot(snapshot);
  }

  private clearAsyncHandles(): void {
    if (this.deadlineTimer !== null) {
      this.clearTimeoutFn(this.deadlineTimer);
      this.deadlineTimer = null;
    }
    if (this.hardCapTimer !== null) {
      this.clearTimeoutFn(this.hardCapTimer);
      this.hardCapTimer = null;
    }
    if (this.fallbackTimer !== null) {
      this.clearTimeoutFn(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    if (this.rafHandle !== null) {
      this.cancelFrame(this.rafHandle);
      this.rafHandle = null;
    }
  }
}
