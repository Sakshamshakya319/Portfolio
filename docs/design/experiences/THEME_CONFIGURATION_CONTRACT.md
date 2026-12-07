# Theme Configuration Contract & Types

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/THEME_ENGINE_SPECIFICATION.md](THEME_ENGINE_SPECIFICATION.md)  

---

## 1. Overview and TypeScript Type Contracts

The theme configuration registry is governed by strict, declarative TypeScript contracts. Every experience mode must conform to the `ThemeConfig` interface, ensuring type safety across Server Components, client stores, and WebGL shader bridges.

---

## 2. Core TypeScript Interfaces

```typescript
/**
 * The five officially supported experience theme identifiers
 */
export type ThemeId = 'obsidian' | 'canvas' | 'terminal' | 'blueprint' | 'focus';

/**
 * Supported motion policy modes
 */
export type MotionMode = 'enhanced' | 'standard' | 'reduced';

/**
 * Hardware capability tiers for adaptive rendering
 */
export type HardwareTier = 'tier1-high' | 'tier2-constrained' | 'tier3-static';

/**
 * Layout density archetypes
 */
export type LayoutDensity = 'expansive' | 'editorial' | 'dense' | 'schematic' | 'compact';

/**
 * Navigation presentation variants
 */
export type NavigationVariant = 'floating-pill' | 'editorial-bar' | 'command-dock' | 'blueprint-header' | 'minimal-linear';

/**
 * WebGL scene execution policy
 */
export interface WebGLPolicy {
  mounted: boolean;
  lazyLoad: boolean;
  clearColor: string;
  wireColor: string;
  nodeColor: string;
  particleColor: string;
  wireWidth: number;
  particleCount: number;
  lightAmbient: number;
  lightKey: number;
  cameraFov: number;
  cameraDistance: number;
  enableBloom: boolean;
  enableOrbitLerp: boolean;
  staticFallbackAsset: string;
}

/**
 * Motion policy configuration per theme
 */
export interface ThemeMotionPolicy {
  defaultDurationMs: number;
  easingFunction: string;
  chapterTransition: 'cinematic-glide' | 'editorial-crossfade' | 'instant-snap' | 'schematic-draw' | 'minimal-fade';
  springPhysics: {
    stiffness: number;
    damping: number;
    mass: number;
  };
}

/**
 * Editorial layout profile per theme
 */
export interface EditorialProfile {
  readingMeasureChars: number;
  bodyLineHeight: number;
  primaryFontRole: 'display' | 'sans' | 'serif' | 'mono';
  enableDropCaps: boolean;
  quoteBorderStyle: 'inset-accent' | 'warm-paper-line' | 'terminal-ascii' | 'blueprint-bracket' | 'minimal-neutral';
  codeHighlightTheme: string;
}

/**
 * Master Experience Theme Configuration Contract
 */
export interface ThemeConfig {
  id: ThemeId;
  name: string;
  tagline: string;
  description: string;
  isDefault: boolean;
  selector: string;
  density: LayoutDensity;
  navigationVariant: NavigationVariant;
  colorFoundation: {
    bgBaseHex: string;
    textPrimaryHex: string;
    accentHex: string;
    colorSpace: 'oklch';
  };
  typography: {
    heroFontFamily: string;
    bodyFontFamily: string;
    codeFontFamily: string;
  };
  webglPolicy: WebGLPolicy;
  motionPolicy: ThemeMotionPolicy;
  editorialProfile: EditorialProfile;
  previewAsset: {
    thumbnailSvg: string;
    desktopMockupSvg: string;
    mobileMockupSvg: string;
  };
}
```

---

## 3. Declarative Registry Schema Example (Obsidian vs Canvas vs Terminal)

```typescript
export const THEME_REGISTRY: Record<ThemeId, ThemeConfig> = {
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian',
    tagline: 'The Boundless Dark Void of Creation',
    description: 'Cinematic, spatial, deep void slate with illuminated geometric lattices and electric violet accents.',
    isDefault: true,
    selector: ':root, [data-theme="obsidian"]',
    density: 'expansive',
    navigationVariant: 'floating-pill',
    colorFoundation: {
      bgBaseHex: '#070709',
      textPrimaryHex: '#F0F4F8',
      accentHex: '#6366F1',
      colorSpace: 'oklch',
    },
    typography: {
      heroFontFamily: 'var(--font-display)',
      bodyFontFamily: 'var(--font-sans)',
      codeFontFamily: 'var(--font-mono)',
    },
    webglPolicy: {
      mounted: true,
      lazyLoad: false,
      clearColor: '#070709',
      wireColor: '#6366F1',
      nodeColor: '#818CF8',
      particleColor: '#C7D2FE',
      wireWidth: 1.5,
      particleCount: 600,
      lightAmbient: 0.4,
      lightKey: 1.2,
      cameraFov: 45,
      cameraDistance: 12.0,
      enableBloom: true,
      enableOrbitLerp: true,
      staticFallbackAsset: '/concepts/obsidian/motif-static.svg',
    },
    motionPolicy: {
      defaultDurationMs: 250,
      easingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      chapterTransition: 'cinematic-glide',
      springPhysics: { stiffness: 380, damping: 30, mass: 1 },
    },
    editorialProfile: {
      readingMeasureChars: 65,
      bodyLineHeight: 1.70,
      primaryFontRole: 'serif',
      enableDropCaps: true,
      quoteBorderStyle: 'inset-accent',
      codeHighlightTheme: 'github-dark-dimmed',
    },
    previewAsset: {
      thumbnailSvg: '/concepts/theme-selector/preview-obsidian.svg',
      desktopMockupSvg: '/concepts/obsidian/desktop-homepage.svg',
      mobileMockupSvg: '/concepts/obsidian/mobile-homepage.svg',
    },
  },
  // Additional themes follow identical type conformity...
};
```
