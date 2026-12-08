import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  IntroController,
  hasDocumentIntroSettled,
  markDocumentIntroBypassedOnSubroute,
  resetDocumentIntroStateForTest,
  type IntroControllerSnapshot,
} from "@/features/identity/intro/controller";
import {
  THEME_PREFERENCE_STORAGE_KEY,
  evaluateIntroEligibility,
  isIntroEligibleRoute,
  readActiveThemeName,
  readPrefersReducedMotion,
} from "@/features/identity/intro/preferences";
import {
  INTRO_TIMING,
  computeHelloStrokeProgress,
  getReadinessPhase,
  isIntroOverlayVisible,
  resolveIntroSceneAt,
  transitionIntroState,
} from "@/features/identity/intro/state";

function createMemoryStorage(initial: Record<string, string> = {}): Storage {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? (store.get(key) ?? null) : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

function createFakeClock() {
  let nowMs = 0;
  let nextId = 1;
  const rafQueue = new Map<number, (ts: number) => void>();

  return {
    now: () => nowMs,
    advanceBy(ms: number) {
      nowMs += ms;
      vi.advanceTimersByTime(ms);
    },
    requestFrame: (fn: (ts: number) => void) => {
      const id = nextId++;
      rafQueue.set(id, fn);
      return id;
    },
    cancelFrame: (id: number) => {
      rafQueue.delete(id);
    },
    flushNextFrame(stepMs = 16) {
      nowMs += stepMs;
      const entries = Array.from(rafQueue.entries());
      rafQueue.clear();
      for (const [, cb] of entries) {
        cb(nowMs);
      }
    },
    pendingFrames: () => rafQueue.size,
  };
}

async function flushMicrotasks(): Promise<void> {
  await Promise.resolve();
  await Promise.resolve();
}

describe("Always-on intro state machine, eligibility, and document lifecycle controller", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    resetDocumentIntroStateForTest();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("transitions cleanly across lifecycle states and ignores stale events", () => {
    expect(transitionIntroState("uninitialized", "mount-once")).toBe("checking-preferences");
    expect(transitionIntroState("checking-preferences", "eligible-document-load")).toBe("preparing");
    expect(transitionIntroState("preparing", "ready-before-deadline")).toBe("playing");
    expect(transitionIntroState("playing", "timeline-ended")).toBe("transitioning");
    expect(transitionIntroState("transitioning", "handoff-finished")).toBe("completed");
    expect(transitionIntroState("completed", "skip")).toBe("completed");

    expect(getReadinessPhase("uninitialized")).toBe("INITIALIZING");
    expect(getReadinessPhase("checking-preferences")).toBe("PREPARING");
    expect(getReadinessPhase("preparing")).toBe("LOADING");
    expect(getReadinessPhase("playing")).toBe("READY");
    expect(getReadinessPhase("transitioning")).toBe("EXITING");
    expect(getReadinessPhase("completed")).toBe("COMPLETED");
    expect(getReadinessPhase("skipping")).toBe("SKIPPED");
    expect(getReadinessPhase("fallback")).toBe("FALLBACK");
    expect(getReadinessPhase("failed")).toBe("FAILED");

    expect(isIntroOverlayVisible("preparing")).toBe(true);
    expect(isIntroOverlayVisible("playing")).toBe(true);
    expect(isIntroOverlayVisible("transitioning")).toBe(true);
    expect(isIntroOverlayVisible("fallback")).toBe(true);
    expect(isIntroOverlayVisible("completed")).toBe(false);
    expect(isIntroOverlayVisible("bypassed")).toBe(false);
  });

  it("maps timeline timestamps across arrival, hello handwriting, multilingual greetings, and identity", () => {
    expect(resolveIntroSceneAt(0).id).toBe("arrival");
    expect(resolveIntroSceneAt(600).greetingText).toBe("hello");
    expect(resolveIntroSceneAt(1850).greetingText).toBe("नमस्ते");
    expect(resolveIntroSceneAt(2250).greetingText).toBe("bonjour");
    expect(resolveIntroSceneAt(2650).greetingText).toBe("こんにちは");
    expect(resolveIntroSceneAt(3200).primaryText).toBe("From Thought to Creation.");
    expect(resolveIntroSceneAt(3900).primaryText).toBe("Always Building.");
    expect(resolveIntroSceneAt(4450).id).toBe("homepage-reveal");

    expect(computeHelloStrokeProgress(350)).toBe(0);
    expect(computeHelloStrokeProgress(990)).toBeCloseTo(0.5, 4);
    expect(computeHelloStrokeProgress(1700)).toBe(1);
  });

  it("enforces route, document-lock, reduced-motion, and Focus theme rules while ignoring historical storage", () => {
    expect(isIntroEligibleRoute("/")).toBe(true);
    expect(isIntroEligibleRoute("/?utm=1")).toBe(true);
    expect(isIntroEligibleRoute("/work/living-portfolio")).toBe(false);
    expect(isIntroEligibleRoute("/admin")).toBe(false);

    expect(
      evaluateIntroEligibility({
        pathname: "/",
        prefersReducedMotion: false,
        activeTheme: "obsidian",
      }),
    ).toEqual({ eligible: true, reason: "eligible" });

    expect(
      evaluateIntroEligibility({
        pathname: "/",
        prefersReducedMotion: false,
        activeTheme: "obsidian",
        hasCompletedInDocument: true,
      }),
    ).toEqual({ eligible: false, reason: "already-played-in-document" });

    expect(
      evaluateIntroEligibility({
        pathname: "/work/engine",
        prefersReducedMotion: false,
        activeTheme: "obsidian",
      }),
    ).toEqual({ eligible: false, reason: "ineligible-route" });

    expect(
      evaluateIntroEligibility({
        pathname: "/",
        prefersReducedMotion: true,
        activeTheme: "obsidian",
      }),
    ).toEqual({ eligible: false, reason: "reduced-motion" });

    expect(
      evaluateIntroEligibility({
        pathname: "/",
        prefersReducedMotion: false,
        activeTheme: "focus",
      }),
    ).toEqual({ eligible: false, reason: "focus-theme" });
  });

  it("plays automatically on returning visitors even with legacy storage flags and preserves lp_theme", async () => {
    const legacyStorage = createMemoryStorage({
      [THEME_PREFERENCE_STORAGE_KEY]: "obsidian",
      lp_intro_preferences: JSON.stringify({
        schemaVersion: 1,
        seenIntroVersion: 1,
        hidden: true,
      }),
    });
    const clock = createFakeClock();
    const progressFrames: number[] = [];
    const snapshots: IntroControllerSnapshot[] = [];

    // Strict Mode mount #1 disposed before first RAF must NOT lock playback
    const strictMount1 = new IntroController({
      storage: legacyStorage,
      win: { requestAnimationFrame: clock.requestFrame, cancelAnimationFrame: clock.cancelFrame } as unknown as Window,
      doc: { visibilityState: "visible" } as unknown as Document,
      now: clock.now,
      requestFrame: clock.requestFrame,
      cancelFrame: clock.cancelFrame,
      checkGraphicsSupport: () => true,
      awaitAssetReadiness: () => Promise.resolve(),
      onSnapshot: () => {},
    });
    strictMount1.start("/");
    strictMount1.dispose();
    expect(hasDocumentIntroSettled()).toBe(false);

    const controller = new IntroController({
      storage: legacyStorage,
      win: { requestAnimationFrame: clock.requestFrame, cancelAnimationFrame: clock.cancelFrame } as unknown as Window,
      doc: { visibilityState: "visible" } as unknown as Document,
      now: clock.now,
      requestFrame: clock.requestFrame,
      cancelFrame: clock.cancelFrame,
      checkGraphicsSupport: () => true,
      awaitAssetReadiness: () => Promise.resolve(),
      onProgress: (frame) => progressFrames.push(frame.helloStrokeProgress),
      onSnapshot: (s) => snapshots.push(s),
    });

    controller.start("/");
    expect(controller.getSnapshot().state).toBe("preparing");

    clock.flushNextFrame(16);
    await flushMicrotasks();

    expect(controller.getSnapshot().state).toBe("playing");
    expect(hasDocumentIntroSettled()).toBe(true);
    expect(legacyStorage.getItem(THEME_PREFERENCE_STORAGE_KEY)).toBe("obsidian");

    const snapshotCountBeforeSubFrame = snapshots.length;
    clock.flushNextFrame(600);
    expect(snapshots.length).toBe(snapshotCountBeforeSubFrame + 1);
    clock.flushNextFrame(100);
    expect(snapshots.length).toBe(snapshotCountBeforeSubFrame + 1);
    expect(progressFrames[progressFrames.length - 1]).toBeGreaterThan(0);

    clock.flushNextFrame(3500);
    expect(controller.getSnapshot().state).toBe("playing");
    expect(controller.getSnapshot().scene.id).toBe("foreground-exit");

    clock.flushNextFrame(250);
    expect(controller.getSnapshot().state).toBe("transitioning");
    expect(controller.getSnapshot().scene.id).toBe("homepage-reveal");

    clock.flushNextFrame(350);
    expect(controller.getSnapshot().state).toBe("completed");
    expect(controller.getSnapshot().isVisible).toBe(false);
    expect(clock.pendingFrames()).toBe(0);
    controller.dispose();

    // Same-document client remount does NOT replay
    const sameDocMount = new IntroController({
      storage: legacyStorage,
      win: null,
      doc: { visibilityState: "visible" } as unknown as Document,
      now: clock.now,
      requestFrame: clock.requestFrame,
      cancelFrame: clock.cancelFrame,
      onSnapshot: () => {},
    });
    sameDocMount.start("/");
    expect(sameDocMount.getSnapshot().state).toBe("bypassed");
    sameDocMount.dispose();

    // Fresh document load / browser refresh plays again cleanly
    resetDocumentIntroStateForTest();
    const freshRefreshMount = new IntroController({
      storage: legacyStorage,
      win: { requestAnimationFrame: clock.requestFrame, cancelAnimationFrame: clock.cancelFrame } as unknown as Window,
      doc: { visibilityState: "visible" } as unknown as Document,
      now: clock.now,
      requestFrame: clock.requestFrame,
      cancelFrame: clock.cancelFrame,
      checkGraphicsSupport: () => true,
      awaitAssetReadiness: () => Promise.resolve(),
      onSnapshot: () => {},
    });
    freshRefreshMount.start("/");
    expect(freshRefreshMount.getSnapshot().state).toBe("preparing");
    freshRefreshMount.dispose();
  });

  it("allows Skip during current document without blocking the next fresh load or refresh", async () => {
    const storage = createMemoryStorage({ [THEME_PREFERENCE_STORAGE_KEY]: "obsidian" });
    const clock = createFakeClock();

    const firstLoad = new IntroController({
      storage,
      win: null,
      doc: { visibilityState: "visible" } as unknown as Document,
      now: clock.now,
      requestFrame: clock.requestFrame,
      cancelFrame: clock.cancelFrame,
      checkGraphicsSupport: () => true,
      awaitAssetReadiness: () => Promise.resolve(),
      onSnapshot: () => {},
    });

    firstLoad.start("/");
    firstLoad.skip();
    expect(firstLoad.getSnapshot().state).toBe("completed");
    expect(firstLoad.getSnapshot().isVisible).toBe(false);
    expect(hasDocumentIntroSettled()).toBe(true);
    expect(storage.getItem(THEME_PREFERENCE_STORAGE_KEY)).toBe("obsidian");
    firstLoad.dispose();

    // Simulated document refresh starts a new intro cleanly
    resetDocumentIntroStateForTest();
    const afterRefresh = new IntroController({
      storage,
      win: null,
      doc: { visibilityState: "visible" } as unknown as Document,
      now: clock.now,
      requestFrame: clock.requestFrame,
      cancelFrame: clock.cancelFrame,
      checkGraphicsSupport: () => true,
      awaitAssetReadiness: () => Promise.resolve(),
      onSnapshot: () => {},
    });
    afterRefresh.start("/");
    expect(afterRefresh.getSnapshot().state).toBe("preparing");
    afterRefresh.handleRouteChange("/admin");
    expect(afterRefresh.getSnapshot().state).toBe("bypassed");
    expect(clock.pendingFrames()).toBe(0);
    afterRefresh.dispose();

    resetDocumentIntroStateForTest();
    expect(hasDocumentIntroSettled()).toBe(false);
    markDocumentIntroBypassedOnSubroute();
    expect(hasDocumentIntroSettled()).toBe(true);
  });

  it("isolates fullscreen portal, separates foreground exit from backdrop reveal, and avoids masked backdrops", () => {
    const fgExit = resolveIntroSceneAt(4200);
    const reveal = resolveIntroSceneAt(4500);
    expect(fgExit.id).toBe("foreground-exit");
    expect(reveal.id).toBe("homepage-reveal");
    expect(fgExit.endMs).toBe(reveal.startMs);
    expect(reveal.primaryText).toBeNull();
    expect(reveal.greetingText).toBeNull();

    const repoRoot = process.cwd();
    const introStageSource = fs.readFileSync(
      path.join(repoRoot, "src/features/identity/intro/intro-stage.tsx"),
      "utf8",
    );
    expect(introStageSource).toContain("createPortal");
    expect(introStageSource).toContain("intro-overlay");
    expect(introStageSource).toContain("intro-backdrop");
    expect(introStageSource).toContain("intro-foreground");
    expect(introStageSource).toContain("shell.inert = true");
    expect(introStageSource).not.toContain("archive-grid-surface");
  });

  it("falls back at 350ms, recovers from graphics/visibility/Focus changes, and enforces 5s hard cap", async () => {
    const clock = createFakeClock();
    const neverResolves = new Promise<void>(() => {});

    const timeoutController = new IntroController({
      ignoreDocumentPlaybackLock: true,
      win: null,
      doc: { visibilityState: "visible" } as unknown as Document,
      now: clock.now,
      requestFrame: clock.requestFrame,
      cancelFrame: clock.cancelFrame,
      checkGraphicsSupport: () => true,
      awaitAssetReadiness: () => neverResolves,
      onSnapshot: () => {},
    });
    timeoutController.start("/");
    clock.advanceBy(INTRO_TIMING.graphicsReadinessDeadlineMs);
    expect(timeoutController.getSnapshot().state).toBe("fallback");
    clock.advanceBy(INTRO_TIMING.fallbackHoldMs);
    expect(timeoutController.getSnapshot().state).toBe("completed");
    timeoutController.dispose();

    const envController = new IntroController({
      ignoreDocumentPlaybackLock: true,
      win: null,
      doc: { visibilityState: "visible" } as unknown as Document,
      now: clock.now,
      requestFrame: clock.requestFrame,
      cancelFrame: clock.cancelFrame,
      checkGraphicsSupport: () => true,
      awaitAssetReadiness: () => Promise.resolve(),
      onSnapshot: () => {},
    });
    envController.start("/");
    clock.flushNextFrame(16);
    await flushMicrotasks();
    envController.handleEnvironmentPreferenceChange({ activeTheme: "focus" });
    expect(envController.getSnapshot().state).toBe("fallback");
    clock.advanceBy(INTRO_TIMING.fallbackHoldMs);
    expect(envController.getSnapshot().state).toBe("completed");
    envController.dispose();

    const hardCapController = new IntroController({
      ignoreDocumentPlaybackLock: true,
      win: null,
      doc: { visibilityState: "visible" } as unknown as Document,
      now: clock.now,
      requestFrame: clock.requestFrame,
      cancelFrame: clock.cancelFrame,
      checkGraphicsSupport: () => true,
      awaitAssetReadiness: () => Promise.resolve(),
      onSnapshot: () => {},
    });
    hardCapController.start("/");
    clock.flushNextFrame(16);
    await flushMicrotasks();
    clock.advanceBy(INTRO_TIMING.hardMaximumMs);
    expect(hardCapController.getSnapshot().state).toBe("completed");
    hardCapController.dispose();
  });

  it("removes Replay Introduction controls completely from homepage components and intro module", () => {
    const repoRoot = process.cwd();
    expect(
      fs.existsSync(path.join(repoRoot, "src/features/identity/intro/intro-replay-button.tsx")),
    ).toBe(false);
    expect(
      fs.existsSync(path.join(repoRoot, "src/features/identity/intro/intro-events.ts")),
    ).toBe(false);

    const chaptersSource = fs.readFileSync(
      path.join(repoRoot, "src/features/identity/components/homepage-chapters.tsx"),
      "utf8",
    );
    expect(chaptersSource).not.toMatch(/Replay introduction/i);
    expect(chaptersSource).toContain("Explore My Work");
    expect(chaptersSource).toContain("Get in Touch");
  });

  it("reads active theme and reduced-motion safely", () => {
    const fakeDoc = {
      documentElement: {
        getAttribute: (name: string) => (name === "data-theme" ? "blueprint" : null),
      },
    } as unknown as Document;
    expect(readActiveThemeName(fakeDoc, null)).toBe("blueprint");
    expect(readActiveThemeName(null, createMemoryStorage({ [THEME_PREFERENCE_STORAGE_KEY]: "obsidian" }))).toBe("obsidian");
    expect(readActiveThemeName(null, null)).toBe("canvas");

    const fakeWin = {
      matchMedia: () => ({ matches: true }),
    } as unknown as Window;
    expect(readPrefersReducedMotion(fakeWin)).toBe(true);
    expect(readPrefersReducedMotion(null)).toBe(false);
  });
});
