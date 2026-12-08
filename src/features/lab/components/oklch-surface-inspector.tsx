"use client";

import { useState } from "react";

type SurfaceTier = Readonly<{
  id: string;
  label: string;
  token: string;
  className: string;
  purpose: string;
}>;

const SURFACE_TIERS: readonly SurfaceTier[] = [
  {
    id: "sunken",
    label: "Sunken",
    token: "--color-bg-sunken",
    className: "bg-bg-sunken",
    purpose: "Code panels, footer anchor regions, and recessed visual frames.",
  },
  {
    id: "base",
    label: "Base",
    token: "--color-bg-base",
    className: "bg-bg-base",
    purpose: "Primary reading canvas for editorial pages and case studies.",
  },
  {
    id: "surface",
    label: "Surface",
    token: "--color-bg-surface",
    className: "bg-bg-surface",
    purpose: "Project cards, interactive containers, and callout regions.",
  },
  {
    id: "elevated",
    label: "Elevated",
    token: "--color-bg-elevated",
    className: "bg-bg-elevated",
    purpose: "Focused hover states, active navigation highlights, and controls.",
  },
];

/**
 * Interactive inspector for the Canvas & Obsidian semantic surface hierarchy and type scale.
 */
export function OklchSurfaceInspector() {
  const [selectedTier, setSelectedTier] = useState<SurfaceTier>(SURFACE_TIERS[2]);

  return (
    <div className="space-y-6 rounded-sm border border-border-subtle bg-bg-surface p-6 lg:p-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Select surface tier">
        {SURFACE_TIERS.map((tier) => {
          const active = tier.id === selectedTier.id;

          return (
            <button
              key={tier.id}
              aria-pressed={active}
              className={`min-h-11 rounded-sm border px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-accent-primary bg-accent-primary text-text-on-accent"
                  : "border-border-default bg-bg-base text-text-secondary hover:text-text-primary"
              }`}
              onClick={() => setSelectedTier(tier)}
              type="button"
            >
              {tier.label}
            </button>
          );
        })}
      </div>

      <div
        className={`space-y-4 rounded-sm border border-border-default p-6 transition-colors ${selectedTier.className}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-accent-primary">{selectedTier.token}</span>
          <span className="text-xs text-text-tertiary">{selectedTier.label} Tier</span>
        </div>

        <h2 className="font-display text-2xl font-semibold tracking-tight text-text-primary">
          Editorial Display Heading Sample
        </h2>
        <p className="max-w-2xl font-serif text-lg leading-relaxed text-text-secondary">
          {selectedTier.purpose} Serif lead statements carry warmth without sacrificing contrast.
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-text-tertiary">
          Body copy uses sans-serif tracking tuned for sustained technical reading across desktop and mobile viewports.
        </p>
      </div>
    </div>
  );
}
