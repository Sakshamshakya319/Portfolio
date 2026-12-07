# Token Architecture & Governance Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  

---

## 1. Overview and Structural Philosophy

The **Living Portfolio Token Architecture** establishes a disciplined, multi-tier abstraction layer that decouples visual style declarations from component markup. It ensures that 100% of visual properties (color, typography, spacing, shape, elevation, motion, and WebGL shader parameters) are governed by centralized, theme-aware tokens.

The system enforces three architectural rules:
1. **Zero Hardcoded Values in UI:** No raw HEX colors (`#1a1a1a`), raw pixel paddings (`padding: 17px`), or custom bezier curves inside component files.
2. **Strict Layer Boundary:** Components may only consume **Layer 2 (Semantic Tokens)** or **Layer 3 (Component Tokens)**. They never directly bind to Layer 1 (Primitive Tokens).
3. **Format Purity & OKLCH Adoption:** Color tokens are defined primarily in **OKLCH** (perceptually uniform lightness, chroma, and hue) with companion **HEX** and **RGB** values for maximum browser compatibility, precise contrast calculations, and dynamic alpha-channel blending (`oklch(from var(--color-bg-base) l c h / 0.8)`).

---

## 2. The Three-Layer Token Model

```
+-------------------------------------------------------------------------------+
|  LAYER 1: PRIMITIVE TOKENS (Invariant Constants)                              |
|  Neutral Scales, Accent Hues, 4px Spacing Steps, Base Font Stacks, Durations  |
|  e.g., --primitive-color-slate-950: oklch(0.12 0.015 260);                    |
|        --primitive-space-4: 16px;                                             |
|        --primitive-font-space-grotesk: 'Space Grotesk', system-ui;           |
+-------------------------------------------------------------------------------+
                                     |
                                     v
+-------------------------------------------------------------------------------+
|  LAYER 2: SEMANTIC TOKENS (Contextual & Theme-Responsive)                     |
|  Surface Roles, Text Roles, Border Roles, Interactive States, Fluid Typography|
|  e.g., --color-bg-base: var(--primitive-color-slate-950);                     |
|        --color-text-primary: var(--primitive-color-slate-50);                 |
|        --font-heading-chapter: var(--type-size-4xl);                          |
+-------------------------------------------------------------------------------+
                                     |
                                     v
+-------------------------------------------------------------------------------+
|  LAYER 3: COMPONENT DESIGN CONTRACTS & WEBGL UNIFORMS                         |
|  Scoped Component Bindings, Command Palette, Code Blocks, R3F Shaders         |
|  e.g., --cmdk-surface: var(--color-bg-elevated);                              |
|        --code-block-bg: var(--color-bg-sunken);                               |
|        uLatticeColor: var(--webgl-lattice-wireframe);                         |
+-------------------------------------------------------------------------------+
```

### Layer 1: Primitive Tokens (Global Constants)
- Invariant across themes.
- Form the raw palette and physical scales of the portfolio.
- Stored as CSS custom properties under the `:root` scope or in token JSON files.
- Prefixed with `--primitive-` or organized by property domain:
  - Colors: `--primitive-neutral-000` through `--primitive-neutral-1000`, `--primitive-violet-500`, `--primitive-amber-500`, `--primitive-cyan-500`, `--primitive-terracotta-500`.
  - Spacing: `--primitive-space-1` (4px), `--primitive-space-2` (8px), ... `--primitive-space-32` (128px).
  - Radii: `--primitive-radius-none` (0px), `--primitive-radius-xs` (2px), `--primitive-radius-sm` (4px), `--primitive-radius-md` (6px), `--primitive-radius-lg` (8px), `--primitive-radius-full` (9999px).
  - Motion: `--primitive-duration-instant` (0ms), `--primitive-duration-micro` (100ms), `--primitive-duration-standard` (250ms), `--primitive-duration-cinematic` (600ms).

### Layer 2: Semantic Tokens (Theme-Aware)
- Variable based on the active theme (`[data-theme="obsidian"]`, `[data-theme="canvas"]`, etc.).
- Describe the semantic role, not the color value or size value.
- Re-evaluated dynamically when the root HTML element's `data-theme` attribute changes.
- Key categories:
  - **Surfaces:** `--color-bg-base`, `--color-bg-surface`, `--color-bg-elevated`, `--color-bg-sunken`, `--color-bg-overlay`, `--color-bg-scrim`.
  - **Text & Foreground:** `--color-text-primary`, `--color-text-secondary`, `--color-text-tertiary`, `--color-text-muted`, `--color-text-inverse`.
  - **Borders & Dividers:** `--color-border-subtle`, `--color-border-default`, `--color-border-strong`, `--color-border-focus`.
  - **Brand & Action:** `--color-accent-primary`, `--color-accent-hover`, `--color-accent-active`, `--color-accent-muted`.
  - **Feedback & Diagnostics:** `--color-status-info`, `--color-status-success`, `--color-status-warning`, `--color-status-danger`.

### Layer 3: Component Design Contracts
- Directly tied to component stateful interfaces.
- Protect component implementation from changes in global semantic tokens.
- Map 1:1 with React component CSS classes or Tailwind `@theme inline` aliases:
  - `--header-nav-height`: `64px` (desktop), `56px` (mobile).
  - `--cmdk-backdrop-blur`: `16px`.
  - `--code-block-line-number`: `--color-text-tertiary`.
  - `--timeline-node-active`: `--color-accent-primary`.

---

## 3. Token Naming Conventions

The naming grammar follows a strict, predictable BEM-inspired hierarchical taxonomy:

$$\text{--[category]-[role]-[modifier]}$$

| Segment | Allowed Values | Examples |
| :--- | :--- | :--- |
| **Category** | `color`, `font`, `type`, `space`, `radius`, `border`, `elevation`, `motion`, `webgl` | `--color-...`, `--space-...`, `--motion-...` |
| **Property / Target** | `bg`, `text`, `border`, `ring`, `icon`, `size`, `weight`, `leading`, `tracking`, `duration`, `ease` | `--color-bg-...`, `--font-size-...` |
| **Role / Intent** | `base`, `surface`, `elevated`, `primary`, `secondary`, `muted`, `accent`, `status`, `card`, `nav` | `--color-bg-surface`, `--color-text-primary` |
| **Modifier / State** | `default`, `hover`, `active`, `focus`, `disabled`, `sm`, `md`, `lg`, `desktop`, `mobile` | `--color-accent-hover`, `--space-container-sm` |

### Specific Token Naming Patterns:
- **Surface Colors:** `--color-bg-[role]` (e.g., `--color-bg-base`, `--color-bg-elevated`, `--color-bg-sunken`)
- **Text Colors:** `--color-text-[hierarchy]` (e.g., `--color-text-primary`, `--color-text-secondary`, `--color-text-muted`)
- **Border Colors:** `--color-border-[intensity]` (e.g., `--color-border-subtle`, `--color-border-default`, `--color-border-strong`)
- **Font Families:** `--font-[family-role]` (e.g., `--font-display`, `--font-sans`, `--font-serif`, `--font-mono`)
- **Fluid Typography:** `--type-size-[scale-step]` (e.g., `--type-size-hero`, `--type-size-3xl`, `--type-size-base`)
- **Spacing:** `--space-[scale-number]` (e.g., `--space-1` = 4px, `--space-4` = 16px, `--space-16` = 64px)
- **Container Widths:** `--container-[role]` (e.g., `--container-cinematic`, `--container-editorial`, `--container-standard`)
- **Radii:** `--radius-[size]` (e.g., `--radius-sharp`, `--radius-sm`, `--radius-md`, `--radius-pill`)
- **Motion Durations:** `--duration-[scale]` (e.g., `--duration-micro`, `--duration-standard`, `--duration-cinematic`)
- **Motion Easings:** `--ease-[curve-role]` (e.g., `--ease-standard`, `--ease-smooth-out`, `--ease-cinematic`)

---

## 4. Color Token Format Specifications

To ensure future-proof color science, high dynamic range color fidelity, and robust contrast ratio validation, tokens are documented and implemented with OKLCH as the primary format, accompanied by sRGB fallback representations.

### OKLCH Definition Structure
OKLCH is structured as:

$$\text{oklch}(L \quad C \quad H \quad [/\quad A])$$

- **$L$ (Perceptual Lightness):** `0.0` (pure black) to `1.0` (pure white).
- **$C$ (Chroma):** `0.0` (achromatic gray) to `0.4` (maximum saturation in P3 gamut).
- **$H$ (Hue Angle):** `0` to `360` degrees.
  - Hues used in Living Portfolio:
    - Slate / Cold Neutral: $H \approx 260^\circ$ (subtle blue-gray cool undertone)
    - Linen / Warm Neutral: $H \approx 75^\circ$ (warm organic paper undertone)
    - Electric Indigo: $H \approx 270^\circ$
    - Terracotta / Ochre: $H \approx 35^\circ$
    - Phosphor Amber: $H \approx 65^\circ$
    - Phosphor Green: $H \approx 145^\circ$
    - Drafting Cyan: $H \approx 210^\circ$
    - Engineering Yellow: $H \approx 95^\circ$
- **$A$ (Alpha):** `0.0` to `1.0` (for glassmorphism and transparent surface borders).

### Format Parity Example:
```css
/* Layer 1 Primitive */
--primitive-color-indigo-500-oklch: oklch(0.58 0.22 270);
--primitive-color-indigo-500-hex:   #6366f1;
--primitive-color-indigo-500-rgb:   99, 102, 241;

/* Layer 2 Semantic */
[data-theme="obsidian"] {
  --color-accent-primary: oklch(0.62 0.22 270);
  --color-accent-primary-hover: oklch(0.68 0.24 270);
  --color-accent-muted: oklch(0.62 0.22 270 / 0.15);
}
```

---

## 5. Token Fallback and Degradation Architecture

For legacy browser clients or restricted environments, the token fallback chain operates hierarchically:

```css
/* Fallback Strategy */
.component {
  /* 1. Static sRGB Fallback */
  background-color: #0b0f17;
  /* 2. Modern OKLCH Expression */
  background-color: var(--color-bg-base, oklch(0.12 0.015 260));
}
```

In Tailwind CSS v4, custom CSS variables defined inside `@theme` automatically compile to robust CSS variables that inherit seamlessly across DOM boundaries.

---

## 6. WebGL Shader Uniform Bridge Architecture

WebGL renders inside an HTML5 `<canvas>` managed by React Three Fiber (R3F). WebGL shaders do not read CSS custom properties natively. The design system therefore specifies a **Token Bridge Pattern**:

```mermaid
sequenceDiagram
    participant DOM as Document Root [data-theme]
    participant Hook as useThemeTokens() (Zustand)
    participant Scene as R3F Canvas Manager
    participant Shader as GLSL Shader Uniforms

    DOM->>Hook: Theme Changed (e.g., 'blueprint')
    Hook->>Hook: Parse computed CSS custom properties
    Hook->>Scene: Dispatch theme update event (Three.Color)
    Scene->>Shader: Update uBgColor, uLatticeColor, uWireWidth
    Shader-->>Scene: Render next frame at 60/120fps with updated tokens
```

- **Three.Color parsing:** The Zustand theme store reads computed styles for `--webgl-bg-color`, `--webgl-lattice-wireframe`, and `--webgl-particle-emissive` and converts them to `THREE.Color` objects.
- **Zero Jitter:** The WebGL bridge uses smooth lerp interpolation (over 300ms) to blend color uniforms when switching themes, preventing jarring visual snaps in the 3D scene.
