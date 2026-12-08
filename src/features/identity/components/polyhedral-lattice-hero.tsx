"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { PolyhedralLatticeSvg } from "./polyhedral-lattice-svg";

const DynamicPolyhedralLatticeCanvas = dynamic(
  () =>
    import("./polyhedral-lattice-canvas").then((mod) => mod.PolyhedralLatticeCanvas),
  {
    ssr: false,
    loading: () => <PolyhedralLatticeSvg />,
  },
);

function shouldUseStaticFallback(): boolean {
  if (typeof window === "undefined") {
    return true;
  }
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const activeTheme = (
    document.documentElement.getAttribute("data-theme") ?? "canvas"
  ).toLowerCase();
  return prefersReducedMotion || activeTheme === "focus";
}

function getServerFallbackSnapshot(): boolean {
  return true;
}

function subscribeEnvironment(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const mediaQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  const observer =
    typeof MutationObserver === "function"
      ? new MutationObserver(onStoreChange)
      : null;
  if (observer && document.documentElement) {
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
  }

  mediaQuery?.addEventListener("change", onStoreChange);
  return () => {
    mediaQuery?.removeEventListener("change", onStoreChange);
    observer?.disconnect();
  };
}

/**
 * Client host loading the interactive Three.js Polyhedral Lattice on eligible devices
 * while rendering the deterministic SVG equilibrium projection during SSR, reduced motion, or Focus mode.
 */
export function PolyhedralLatticeHero() {
  const useStatic = useSyncExternalStore(
    subscribeEnvironment,
    shouldUseStaticFallback,
    getServerFallbackSnapshot,
  );

  if (useStatic) {
    return <PolyhedralLatticeSvg />;
  }

  return <DynamicPolyhedralLatticeCanvas />;
}
