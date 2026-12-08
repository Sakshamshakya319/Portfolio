"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { THEME_PREFERENCE_STORAGE_KEY } from "@/features/identity/intro/preferences";

type ExperienceMode = "canvas" | "obsidian";

const THEME_CHANGE_EVENT = "lp-theme-change";

function readClientExperience(): ExperienceMode {
  if (typeof window === "undefined") {
    return "canvas";
  }
  try {
    const stored = window.localStorage
      ?.getItem(THEME_PREFERENCE_STORAGE_KEY)
      ?.trim()
      .toLowerCase();
    if (stored === "obsidian" || stored === "canvas") {
      return stored;
    }
  } catch {
    // Ignore storage read errors.
  }

  const domTheme = document.documentElement
    ?.getAttribute("data-theme")
    ?.trim()
    .toLowerCase();
  return domTheme === "obsidian" ? "obsidian" : "canvas";
}

function getServerSnapshot(): ExperienceMode {
  return "canvas";
}

function subscribeTheme(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === THEME_PREFERENCE_STORAGE_KEY) {
      onStoreChange();
    }
  };

  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

/**
 * Interactive theme experience switcher supporting Canvas (default editorial light)
 * and Obsidian (alternative dark). Uses useSyncExternalStore for deterministic SSR hydration.
 */
export function ThemeExperienceToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readClientExperience,
    getServerSnapshot,
  );

  useEffect(() => {
    if (document.documentElement.getAttribute("data-theme") !== theme) {
      document.documentElement.setAttribute("data-theme", theme);
    }
  }, [theme]);

  const handleToggle = () => {
    const nextTheme: ExperienceMode = theme === "canvas" ? "obsidian" : "canvas";
    document.documentElement.setAttribute("data-theme", nextTheme);

    try {
      window.localStorage?.setItem(THEME_PREFERENCE_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage quota or private browsing errors.
    }

    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  const isCanvas = theme === "canvas";

  return (
    <button
      aria-label={isCanvas ? "Switch to Obsidian dark theme" : "Switch to Canvas light theme"}
      aria-pressed={!isCanvas}
      className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-border-default bg-bg-surface px-3 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:bg-bg-elevated hover:text-text-primary"
      onClick={handleToggle}
      type="button"
    >
      {isCanvas ? (
        <Moon aria-hidden="true" className="h-3.5 w-3.5 text-accent-primary" strokeWidth={1.75} />
      ) : (
        <Sun aria-hidden="true" className="h-3.5 w-3.5 text-accent-hover" strokeWidth={1.75} />
      )}
      <span className="hidden sm:inline">{isCanvas ? "Canvas" : "Obsidian"}</span>
    </button>
  );
}
