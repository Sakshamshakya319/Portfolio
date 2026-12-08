"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { siteConfig } from "@/config/site";
import { HelloHandwritingSvg } from "../components/hello-handwriting-svg";
import { IntroLatticeStageSvg } from "../components/intro-lattice-stage-svg";
import { IntroController, type IntroControllerSnapshot } from "./controller";
import { readActiveThemeName } from "./preferences";
import { INTRO_SCENES } from "./state";

const INITIAL_SSR_SNAPSHOT: IntroControllerSnapshot = {
  state: "uninitialized",
  phase: "INITIALIZING",
  scene: INTRO_SCENES[0],
  elapsedMs: 0,
  progress: 0,
  isVisible: false,
  reducedMotion: false,
  activeTheme: "canvas",
  eligibilityReason: null,
};

function clearPrepaintGuard(): void {
  if (typeof document !== "undefined") {
    document.getElementById("lp-intro-prepaint")?.remove();
  }
}

function isEditableFocusTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tagName = target.tagName;
  return (
    tagName === "INPUT" ||
    tagName === "TEXTAREA" ||
    tagName === "SELECT" ||
    target.isContentEditable
  );
}

function isMultilingualScene(sceneId: IntroControllerSnapshot["scene"]["id"]): boolean {
  return sceneId === "greeting-hi" || sceneId === "greeting-fr" || sceneId === "greeting-ja";
}

function getGreetingClassName(sceneId: IntroControllerSnapshot["scene"]["id"]): string {
  switch (sceneId) {
    case "greeting-hi":
      return "intro-greeting-enter font-sans text-5xl font-medium tracking-normal text-text-primary sm:text-7xl";
    case "greeting-fr":
      return "intro-greeting-enter font-serif text-5xl italic tracking-tight text-text-primary sm:text-7xl";
    case "greeting-ja":
      return "intro-greeting-enter font-sans text-4xl font-light tracking-wide text-text-primary sm:text-6xl";
    default:
      return "intro-greeting-enter font-display text-5xl font-semibold tracking-tight text-text-primary sm:text-7xl";
  }
}

/**
 * Isolated fullscreen introduction overlay mounted into document.body via React Portal.
 * Renders a dedicated opaque backdrop independently from exiting foreground elements,
 * applies inert interaction locking to #public-app-shell during playback, and cleanly
 * restores homepage access upon completion or Skip.
 */
export function IntroExperienceGate() {
  const pathname = usePathname();
  const [snapshot, setSnapshot] = useState<IntroControllerSnapshot>(INITIAL_SSR_SNAPSHOT);
  const controllerRef = useRef<IntroController | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pathnameRef = useRef(pathname);

  useEffect(() => {
    const controller = new IntroController({
      onProgress: (frame) => {
        stageRef.current?.style.setProperty(
          "--intro-hello-progress",
          frame.helloStrokeProgress.toFixed(4),
        );
      },
      onSnapshot: (next) => {
        setSnapshot(next);
        if (next.state === "bypassed" || next.state === "completed" || next.state === "failed") {
          clearPrepaintGuard();
        }
      },
    });
    controllerRef.current = controller;
    controller.start(pathnameRef.current);

    const handleVisibility = () => {
      controller.handleVisibilityChange(document.visibilityState === "hidden");
    };

    const mediaQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    const handleMotionChange = (event: MediaQueryListEvent) => {
      controller.handleEnvironmentPreferenceChange({ prefersReducedMotion: event.matches });
    };

    const observer =
      typeof MutationObserver === "function"
        ? new MutationObserver(() => {
            controller.handleEnvironmentPreferenceChange({
              activeTheme: readActiveThemeName(document),
            });
          })
        : null;

    if (observer && document.documentElement) {
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
    }

    document.addEventListener("visibilitychange", handleVisibility);
    mediaQuery?.addEventListener("change", handleMotionChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      mediaQuery?.removeEventListener("change", handleMotionChange);
      observer?.disconnect();
      controller.dispose();
      controllerRef.current = null;
      clearPrepaintGuard();
    };
  }, []);

  useEffect(() => {
    pathnameRef.current = pathname;
    controllerRef.current?.handleRouteChange(pathname);
  }, [pathname]);

  useEffect(() => {
    if (!snapshot.isVisible) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isEditableFocusTarget(document.activeElement)) {
        controllerRef.current?.skip();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [snapshot.isVisible]);

  // Isolate underlying #public-app-shell with inert, aria-hidden, and scroll lock while intro is active.
  useEffect(() => {
    if (!snapshot.isVisible) {
      return;
    }

    const shell = document.getElementById("public-app-shell");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (shell) {
      shell.setAttribute("data-intro-active", "true");
      shell.setAttribute("aria-hidden", "true");
      shell.inert = true;
    }

    // Remove prepaint opacity guard once the opaque portal overlay has mounted in the DOM.
    clearPrepaintGuard();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (shell) {
        shell.removeAttribute("data-intro-active");
        shell.removeAttribute("aria-hidden");
        shell.inert = false;
      }
    };
  }, [snapshot.isVisible]);

  if (!snapshot.isVisible || typeof document === "undefined") {
    return null;
  }

  const sceneId = snapshot.scene.id;
  const isFallback = snapshot.state === "fallback";
  const isBackdropExiting = snapshot.state === "transitioning" || sceneId === "homepage-reveal";
  const isForegroundHidden = isBackdropExiting || sceneId === "foreground-exit";

  const showArrival = !isFallback && (snapshot.state === "preparing" || sceneId === "arrival");
  const showHello = !isFallback && sceneId === "hello";
  const showMultilingual = !isFallback && isMultilingualScene(sceneId);
  const showIdentityTransition =
    isFallback ||
    sceneId === "from-thought" ||
    sceneId === "always-building" ||
    sceneId === "foreground-exit";

  const themeLabel =
    snapshot.activeTheme.charAt(0).toUpperCase() + snapshot.activeTheme.slice(1);

  return createPortal(
    <div
      ref={stageRef}
      aria-label={`${siteConfig.name} introductory welcome`}
      aria-modal="true"
      className={`intro-overlay flex min-h-dvh w-full flex-col text-text-primary ${
        isBackdropExiting ? "pointer-events-none" : ""
      }`}
      data-intro-phase={snapshot.phase}
      data-intro-scene={sceneId}
      data-intro-state={snapshot.state}
      role="dialog"
    >
      {/* Independent 100% opaque theme-aware backdrop layer */}
      <div
        aria-hidden="true"
        className={`intro-backdrop ${isBackdropExiting ? "opacity-0" : "opacity-100"}`}
      >
        <div className="intro-grid-layer" />
      </div>

      {/* Independent foreground layer — exits completely BEFORE backdrop fade begins */}
      <div
        aria-hidden={isForegroundHidden ? "true" : undefined}
        className={`intro-foreground flex min-h-dvh w-full flex-1 flex-col justify-between overflow-y-auto ${
          isForegroundHidden ? "pointer-events-none -translate-y-1.5 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        {/* Top safe-area bar with Skip control */}
        <div className="editorial-container flex items-center justify-between gap-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-3 sm:pt-7">
          <p className="truncate font-mono text-[11px] uppercase tracking-[0.18em] text-text-tertiary">
            {siteConfig.name}
          </p>

          <button
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-sm border border-border-default bg-bg-surface px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-text-primary transition-colors hover:border-border-strong hover:bg-bg-elevated"
            disabled={isForegroundHidden}
            onClick={() => controllerRef.current?.skip()}
            tabIndex={isForegroundHidden ? -1 : 0}
            type="button"
          >
            Skip introduction
          </button>
        </div>

        {/* Center stage: Greeting choreography & From Thought to Creation */}
        <div className="editorial-container flex flex-1 items-center justify-center py-8">
          {showArrival ? (
            <div className="flex flex-col items-center justify-center">
              <span className="sr-only">Welcome</span>
              <div
                aria-hidden="true"
                className="relative flex h-24 w-24 items-center justify-center"
              >
                <span className="absolute inset-0 rounded-full border border-accent-graphic/35 motion-safe:animate-ping" />
                <span className="h-3.5 w-3.5 rounded-full bg-text-primary shadow-[0_0_24px_var(--color-accent-graphic)]" />
              </div>
            </div>
          ) : null}

          {showHello ? <HelloHandwritingSvg instant={snapshot.reducedMotion} /> : null}

          {showMultilingual && snapshot.scene.greetingText ? (
            <div
              className="flex min-h-[156px] items-center justify-center text-center"
              key={sceneId}
            >
              <p
                className={getGreetingClassName(sceneId)}
                dir={snapshot.scene.greetingDir}
                lang={snapshot.scene.greetingLang ?? undefined}
              >
                {snapshot.scene.greetingText}
              </p>
            </div>
          ) : null}

          {showIdentityTransition && !isBackdropExiting ? (
            <div className="grid w-full max-w-[960px] items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-4 text-center lg:col-span-6 lg:text-left">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-primary">
                  From Thought to Creation
                </p>
                <p className="font-display text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
                  {snapshot.scene.primaryText}
                </p>
                {snapshot.scene.supportingText ? (
                  <p className="mx-auto max-w-md font-serif text-lg italic leading-relaxed text-text-secondary sm:text-xl lg:mx-0">
                    {snapshot.scene.supportingText}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center justify-center lg:col-span-6">
                <IntroLatticeStageSvg
                  reducedMotion={snapshot.reducedMotion || isFallback}
                  sceneId={sceneId}
                />
              </div>
            </div>
          ) : null}
        </div>

        {/* Bottom safe-area hint */}
        <div className="editorial-container flex flex-wrap items-center justify-between gap-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 font-mono text-[11px] text-text-tertiary sm:pb-7">
          <span>
            {isFallback
              ? "Static identity · Continuing to archive"
              : "Press Escape or Skip introduction"}
          </span>
          <span>{themeLabel} Mode</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
