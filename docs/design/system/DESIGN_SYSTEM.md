# Living Portfolio — Design System Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/INDEX.md](../../INDEX.md) | [docs/design/DESIGN_VISION.md](../DESIGN_VISION.md)  
> **Creative Direction:** [docs/design/research/CREATIVE_DIRECTION_PROPOSAL.md](../research/CREATIVE_DIRECTION_PROPOSAL.md)  

---

## 1. Executive Summary & Design System Purpose

The **Living Portfolio Design System** is an architectural, multi-theme, accessible, and high-performance design token and component specification designed for the personal portfolio platform of a senior creative technologist and full-stack software engineer.

Unlike conventional UI kit libraries or generic SaaS design systems that rely on off-the-shelf templates and pastel aesthetic cliches, this system is engineered around **The Architectural Living Archive** creative direction. It embodies the core ethos of **Always Building**: precision, structural honesty, tactile materiality, dynamic procedural WebGL interplay, and editorial craftsmanship.

The design system establishes a single source of truth across five distinct experiential themes, bridging modern CSS custom properties, Tailwind CSS v4 `@theme` architecture, React Server Components, and WebGL Three.js shader uniforms.

---

## 2. Core Design Principles

### Principle 1: Structural Honesty Over Cosmetic Fluff
- Every visual element must serve an architectural or informational purpose.
- We reject gratuitous floating 3D donuts, iridescent soap bubbles, and sluggish frosted glassmorphism that obscures text readability.
- Elevation is communicated through crisp 1px borders, subtle tone shifts, and disciplined depth planes rather than muddy diffuse drop shadows.

### Principle 2: Tripartite Typographic Voice
- Typography is the primary visual voice of the portfolio.
- **Space Grotesk** conveys geometric technical authority for display headers, chapter markers, and brand statements.
- **Inter** provides neutral, optical clarity for UI controls, navigation, forms, and administrative dashboards.
- **Newsreader** delivers warm, scholarly editorial gravitas for long-form journal essays, architectural thought pieces, and pull quotes.
- **JetBrains Mono** communicates code rigor, diagnostic telemetry, WebGL coordinates, and Developer Lab experiments.

### Principle 3: Multi-Theme Expressive Fluidity
- The design system supports five distinct experiential themes through dynamic CSS custom properties:
  1. **Obsidian** (Default) — Deep void slate, cold silver typography, electric indigo/violet accents.
  2. **Canvas** — Tactile warm linen/ivory, rich ink typography, architectural terracotta accents.
  3. **Terminal** — High-contrast pure black, phosphor amber/green diagnostics, monospace-first density.
  4. **Blueprint** — Technical drafting navy, precision cyan grid lines, engineering yellow callouts.
  5. **Focus** — Pure distraction-free monochrome, zero WebGL overhead, maximum contrast and performance.
- Switching themes must never duplicate HTML, trigger layout thrashing, or cause React re-render cascades. All visual attributes cascade natively through `[data-theme="..."]` CSS variables.

### Principle 4: Universal Accessibility by Construction (WCAG 2.2 AA)
- Contrast is non-negotiable. Every foreground-to-background pairing is strictly validated to meet or exceed:
  - Normal body text: $\ge 4.5:1$ contrast ratio.
  - Large display text ($\ge 18.5\text{px}$ bold or $\ge 24\text{px}$ regular): $\ge 3.0:1$ contrast ratio.
  - Interactive UI controls, form borders, and focus rings: $\ge 3.0:1$ contrast ratio.
- Every interactive element provides a minimum $44 \times 44\text{px}$ touch target.
- Full keyboard operability and visible, high-contrast focus rings (`--ring-focus`) across all themes.
- Zero reliance on color alone to communicate state.

### Principle 5: Deterministic Motion & Motion Inclusivity
- Motion reinforces spatial logic and physical orientation; it is never decorative noise.
- Transitions use physical cubic-bezier curves (e.g. `cubic-bezier(0.16, 1, 0.3, 1)`).
- When `@media (prefers-reduced-motion: reduce)` is active, all durations collapse instantly to `0ms`, spring animations terminate at rest states, and camera travel transitions convert into clean cross-fades or immediate view switches.

### Principle 6: Zero-Runtime Overhead & Cloudflare Alignment
- All typography files (WOFF2) are self-hosted from the edge; zero external runtime calls to Google Fonts or third-party CDNs.
- Token resolution relies purely on native CSS variables and Tailwind CSS v4 static/dynamic theme rules.
- Fast Time to First Meaningful Paint, zero layout shifts ($\text{CLS} < 0.05$), and full SSR compatibility on Cloudflare Workers.

---

## 3. Three-Layer Token Architecture Overview

```mermaid
flowchart TD
    subgraph Layer1["Layer 1: Primitive Tokens (Global)"]
        P_Color["Raw Neutral & Accent Scales<br/>(OKLCH, HEX, RGB)"]
        P_Type["Base Type Scales & Font Families<br/>(Font Metrics, Steps)"]
        P_Space["4px Baseline Spacing Scale<br/>(0px to 128px)"]
        P_Motion["Raw Durations & Bezier Curves<br/>(ms, cubic-bezier)"]
        P_Shape["Border Radii & Widths<br/>(px values)"]
    end

    subgraph Layer2["Layer 2: Semantic Tokens (Contextual / Theme-Aware)"]
        S_Color["--color-bg-base, --color-text-primary<br/>--color-surface-elevated, --color-border-subtle<br/>--color-accent-primary, --color-focus-ring"]
        S_Type["--font-display-hero, --font-body-reading<br/>--font-code-block, --font-telemetry"]
        S_Space["--container-cinematic, --container-editorial<br/>--gutter-page, --stack-gap-section"]
        S_Motion["--transition-fade-fast, --transition-drawer-slide<br/>--spring-physics-subtle"]
        S_Shape["--radius-card, --radius-input, --radius-pill<br/>--border-hairline"]
    end

    subgraph Layer3["Layer 3: Component Design Contracts (Execution)"]
        C_Nav["Navigation Bar / Drawer Tokens"]
        C_Hero["Hero Statement & Chapter Marker Tokens"]
        C_Card["Project & Journal Card Tokens"]
        C_Cmdk["Command Palette (cmdk) Tokens"]
        C_Webgl["WebGL Shader Uniforms (Background, Lattice, Lights)"]
        C_Form["Input, Select, Button, Toast Tokens"]
    end

    Layer1 --> Layer2
    Layer2 --> Layer3
```

1. **Primitive Tokens (Layer 1):** Raw, invariant values. Scales of colors, pixel intervals, raw easing formulas, and raw font families. Primitives are never directly referenced inside individual feature components.
2. **Semantic Tokens (Layer 2):** Context-aware, human-readable variables mapped to theme contexts. These express intent (e.g. `--color-surface-card`, `--color-text-muted`, `--font-heading-chapter`). All UI styling targets Semantic Tokens.
3. **Component Design Contracts (Layer 3):** Scoped component contracts declaring exact semantic tokens for states (default, hover, active, focused, disabled) across 23 core UI primitives and the WebGL canvas bridge.

---

## 4. Design System Documentation Index

The design system specification is organized into modular documents within `docs/design/system/`:

| Document | Focus Area | Key Coverage |
| :--- | :--- | :--- |
| [TOKEN_ARCHITECTURE.md](TOKEN_ARCHITECTURE.md) | Token Architecture & Governance | 3-layer token model, naming conventions, OKLCH/HEX/RGB formats, fallback chains |
| [TYPOGRAPHY_SYSTEM.md](TYPOGRAPHY_SYSTEM.md) | Typography System | 4 font families, fluid scale (`clamp()`), semantic tokens, 390px to 1920px viewports |
| [EDITORIAL_TYPOGRAPHY.md](EDITORIAL_TYPOGRAPHY.md) | Editorial & Reading Typography | Digital Journal layout, 65ch reading measure, drop caps, code blocks, footnotes |
| [FONT_LICENSES_AND_LOADING.md](FONT_LICENSES_AND_LOADING.md) | Font Licensing & Loading | OFL/Apache licenses, WOFF2 self-hosting, CSS `@font-face`, size-adjust, zero CLS |
| [COLOR_SYSTEM.md](COLOR_SYSTEM.md) | Color Architecture | OKLCH color primitives, semantic tokens, dark-mode native rules, alpha surfaces |
| [THEME_COLOR_PALETTES.md](THEME_COLOR_PALETTES.md) | 5 Theme Specifications | Full tokens for Obsidian, Canvas, Terminal, Blueprint, Focus |
| [COLOR_CONTRAST_MATRIX.md](COLOR_CONTRAST_MATRIX.md) | Contrast Validation Matrix | WCAG 2.2 AA calculations for all 5 themes with mathematical ratios |
| [SPACING_AND_LAYOUT.md](SPACING_AND_LAYOUT.md) | Spacing & Layout System | 4px baseline grid, spacing tokens, container widths, responsive margins/gutters |
| [SHAPE_AND_BORDER_SYSTEM.md](SHAPE_AND_BORDER_SYSTEM.md) | Shapes, Borders & Radii | 1px precision hairlines, corner radius scale, theme-specific border expressions |
| [ELEVATION_AND_SURFACES.md](ELEVATION_AND_SURFACES.md) | Elevation & Surfaces | 4 semantic surface levels, ambient shadows, glassmorphism constraints, backdrop blur |
| [ICONOGRAPHY.md](ICONOGRAPHY.md) | Iconography System | Lucide React scale (12px to 32px), stroke weights, 44x44px touch targets |
| [MOTION_TOKENS.md](MOTION_TOKENS.md) | Motion & Animation Tokens | Duration scale, easing curves, spring physics, strict reduced-motion overrides |
| [WEBGL_DESIGN_TOKENS.md](WEBGL_DESIGN_TOKENS.md) | WebGL & Shader Tokens | Canvas backgrounds, lattice wireframe, particle colors, lighting, theme bridge |
| [COMPONENT_DESIGN_CONTRACTS.md](COMPONENT_DESIGN_CONTRACTS.md) | Component Design Contracts | Full specifications for 23 core UI components across all interactive states |
| [TAILWIND_V4_INTEGRATION.md](TAILWIND_V4_INTEGRATION.md) | Tailwind CSS v4 Integration | `@theme` blocks, CSS variables mapping, shadcn/ui bridge, Zustand state sync |
| [DESIGN_SYSTEM_ACCEPTANCE.md](DESIGN_SYSTEM_ACCEPTANCE.md) | Verification & Audit Rubric | Complete acceptance checklist, consistency matrix, sign-off criteria |

---

## 5. Token Specification JSON Files

The raw machine-readable token models are authored in `docs/design/system/specifications/`:

1. [`primitive-tokens.json`](specifications/primitive-tokens.json) — Base color scales, raw spacing steps, base font sizes.
2. [`semantic-tokens.json`](specifications/semantic-tokens.json) — Semantic mappings for surfaces, text, borders, accents.
3. [`typography-tokens.json`](specifications/typography-tokens.json) — Fluid typography clamps, line heights, letter spacings.
4. [`layout-tokens.json`](specifications/layout-tokens.json) — Container max-widths, breakpoints, gutter steps.
5. [`motion-tokens.json`](specifications/motion-tokens.json) — Durations, cubic-bezier easings, spring configs.
6. [`webgl-tokens.json`](specifications/webgl-tokens.json) — 3D scene parameters, lattice colors, wireframe widths.
7. [`theme-palettes.json`](specifications/theme-palettes.json) — Complete token values for all 5 themes.

---

## 6. Implementation Governance & Boundary Discipline

- **Task 1.4 Scope Boundary:** This design system documentation represents a complete, verified architectural specification. No production application files (`src/app/globals.css`, `package.json`, etc.) are modified during this task.
- **Future Phase Handoff (Task 1.5):** In Task 1.5 (Theme Engine & Token Foundation Implementation), these specifications will be directly translated into the production CSS custom properties, Tailwind v4 `@theme` directives, and Zustand theme store.
