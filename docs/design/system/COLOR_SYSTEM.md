# Color System Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  
> **Theme Palettes:** [docs/design/system/THEME_COLOR_PALETTES.md](THEME_COLOR_PALETTES.md)  
> **Contrast Validation:** [docs/design/system/COLOR_CONTRAST_MATRIX.md](COLOR_CONTRAST_MATRIX.md)  

---

## 1. Architectural Philosophy: Dark-Native & Perceptually Uniform

The **Living Portfolio Color System** is built on three core foundations:
1. **Perceptually Uniform Color Space (OKLCH):** The human visual system does not perceive brightness or saturation linearly across color hues (e.g. pure yellow appears vastly brighter than pure blue at the same nominal lightness in HSL). OKLCH separates Perceptual Lightness ($L$), Chroma ($C$), and Hue ($H$), ensuring predictable contrast calculations, smooth gradient interpolation, and vivid Wide P3 gamut reproduction where supported.
2. **Dark-Native Hierarchy:** The portfolio's default aesthetic is rooted in deep void tones (`#070709` / `oklch(0.12 0.015 260)`). Rather than treating dark mode as an inverted afterthought of a white document, the system treats dark void space as the foundational architectural canvas upon which light, geometric lattices, and typography are composed.
3. **Semantic Intent Over Absolute Colors:** Components consume semantic tokens representing role (e.g. `--color-bg-base`, `--color-text-primary`, `--color-border-subtle`). When shifting between themes (Obsidian, Canvas, Terminal, Blueprint, Focus), the semantic roles map cleanly to each theme's unique visual vocabulary without mutating component templates.

---

## 2. Primitive Color Scales (Layer 1)

Primitive color scales define the immutable palette constants of the portfolio. They are provided in OKLCH, HEX, and RGB notation.

### Neutral Scale 1: Cold Slate (Obsidian, Blueprint, Terminal)
Used for deep space canvases, metallic wireframes, and crisp cool typography ($H \approx 260^\circ$):

| Scale Step | OKLCH | HEX Equivalent | RGB | Primary Utility |
| :--- | :--- | :--- | :--- | :--- |
| `slate-950` | `oklch(0.12 0.015 260)` | `#070709` | `7, 7, 9` | Deep void base background |
| `slate-900` | `oklch(0.16 0.018 260)` | `#0d1117` | `13, 17, 23` | Card surface & panel fill |
| `slate-800` | `oklch(0.22 0.022 260)` | `#161b22` | `22, 27, 34` | Elevated modal & popover |
| `slate-700` | `oklch(0.30 0.025 260)` | `#21262d` | `33, 38, 45` | Hairline border & divider |
| `slate-600` | `oklch(0.42 0.028 260)` | `#30363d` | `48, 54, 61` | Interactive border hover |
| `slate-500` | `oklch(0.55 0.025 260)` | `#6e7681` | `110, 118, 129` | Muted caption & telemetry |
| `slate-400` | `oklch(0.70 0.020 260)` | `#8b949e` | `139, 148, 158` | Tertiary text & icons |
| `slate-300` | `oklch(0.80 0.015 260)` | `#b1bac4` | `177, 186, 196` | Secondary body text |
| `slate-200` | `oklch(0.90 0.010 260)` | `#c9d1d9` | `201, 209, 217` | High-contrast subheadings |
| `slate-50`  | `oklch(0.97 0.005 260)` | `#f0f6fc` | `240, 246, 252` | Primary white text |

### Neutral Scale 2: Tactile Linen (Canvas Theme)
Used for warm paper backgrounds, rich organic ink typography, and architectural warmth ($H \approx 75^\circ$):

| Scale Step | OKLCH | HEX Equivalent | RGB | Primary Utility |
| :--- | :--- | :--- | :--- | :--- |
| `linen-50`  | `oklch(0.985 0.008 75)` | `#FBF9F5` | `251, 249, 245` | Warm ivory paper background |
| `linen-100` | `oklch(0.960 0.012 75)` | `#F3EFE6` | `243, 239, 230` | Card surface & elevated sheet |
| `linen-200` | `oklch(0.910 0.016 75)` | `#E5DEC9` | `229, 222, 201` | Subtle divider & hairline |
| `linen-300` | `oklch(0.820 0.020 75)` | `#C8BFA5` | `200, 191, 165` | Interactive border hover |
| `linen-700` | `oklch(0.380 0.020 75)` | `#4F493D` | `79, 73, 61` | Warm secondary text |
| `linen-900` | `oklch(0.180 0.015 75)` | `#1D1B16` | `29, 27, 22` | Dense ink heading |
| `linen-950` | `oklch(0.140 0.010 75)` | `#141312` | `20, 19, 18` | Pure print ink text |

### Accent Hue Scales

| Hue Family | Token Prefix | Hue ($H$) | Primary HEX | Expressive Personality & Association |
| :--- | :--- | :--- | :--- | :--- |
| **Electric Indigo / Violet** | `--primitive-violet-*` | $270^\circ$ | `#6366f1` | Obsidian signature: technical depth, creative electricity |
| **Terracotta / Ochre** | `--primitive-terracotta-*`| $35^\circ$ | `#a73a00` | Canvas signature: architectural ceramics, tactile craft |
| **Phosphor Amber** | `--primitive-amber-*` | $65^\circ$ | `#f59e0b` | Terminal signature: vintage CRT phosphor, warm warning |
| **Phosphor Green** | `--primitive-green-*` | $145^\circ$ | `#10b981` | Terminal signature: CRT green screen, active status |
| **Drafting Cyan** | `--primitive-cyan-*` | $210^\circ$ | `#06B6D4` | Blueprint signature: technical drafting lines, CAD wireframe |
| **Engineering Yellow** | `--primitive-yellow-*` | $95^\circ$ | `#EAB308` | Blueprint accent: architectural dimension callouts |
| **System Ruby / Danger** | `--primitive-ruby-*` | $25^\circ$ | `#ef4444` | Global danger, error states, and critical test alerts |

---

## 3. Semantic Token Architecture (Layer 2)

Semantic tokens map directly to UI component declarations. Their values change dynamically based on the active `[data-theme]` attribute.

```css
:root, [data-theme="obsidian"] {
  /* Surface Roles */
  --color-bg-base: oklch(0.12 0.015 260);          /* Deep void background */
  --color-bg-surface: oklch(0.16 0.018 260);       /* Card / Container background */
  --color-bg-elevated: oklch(0.20 0.022 260);      /* Modals / Dropdowns / Command Palette */
  --color-bg-sunken: oklch(0.09 0.012 260);        /* Inset code blocks / telemetry wells */
  --color-bg-overlay: oklch(0.05 0.010 260 / 0.75);/* Backdrop scrim */

  /* Text & Foreground Roles */
  --color-text-primary: oklch(0.97 0.005 260);     /* High-emphasis text & display titles */
  --color-text-secondary: oklch(0.80 0.015 260);   /* Body text & editorial paragraphs */
  --color-text-tertiary: oklch(0.65 0.020 260);    /* Supporting metadata & dates */
  --color-text-muted: oklch(0.48 0.022 260);       /* Inactive labels & line numbers */
  --color-text-inverse: oklch(0.12 0.015 260);     /* Text on bright accent pills */

  /* Border & Divider Roles */
  --color-border-subtle: oklch(0.25 0.020 260 / 0.6); /* 1px hairline card borders */
  --color-border-default: oklch(0.32 0.022 260);      /* Standard interactive borders */
  --color-border-strong: oklch(0.45 0.025 260);       /* Active card borders & inputs */
  --color-border-focus: oklch(0.62 0.22 270);         /* Keyboard focus rings */

  /* Interactive Accent Roles */
  --color-accent-primary: oklch(0.62 0.22 270);       /* Main brand action / active node */
  --color-accent-hover: oklch(0.68 0.24 270);         /* Button hover / active link */
  --color-accent-active: oklch(0.55 0.22 270);        /* Button pressed state */
  --color-accent-muted: oklch(0.62 0.22 270 / 0.15);  /* Subtle accent badge fill */

  /* Status & Diagnostics */
  --color-status-info: oklch(0.68 0.16 230);
  --color-status-success: oklch(0.72 0.18 145);
  --color-status-warning: oklch(0.76 0.18 65);
  --color-status-danger: oklch(0.65 0.22 25);
}
```

---

## 4. Glassmorphism & Alpha Transparency Constraints

The portfolio strictly restricts frosted glassmorphism to prevent visual muddiness and mobile GPU lag:

- **Backdrop Filter Rule:** `backdrop-filter: blur(12px)` is applied *exclusively* to:
  1. Sticky navigation header (`--color-bg-base / 0.85`)
  2. Universal Command Palette modal backdrop (`--color-bg-base / 0.80`)
  3. Interactive WebGL HUD overlay panels (`--color-bg-surface / 0.70`)
- **Border Requirement:** Any semi-transparent surface *must* be framed by a crisp $1\text{px}$ hairline border (`--color-border-subtle`) to preserve structural geometry.
- **Low-Power Fallback:** When low device memory or reduced motion is detected, backdrop blur is stripped in favor of a solid high-opacity background fill (`--color-bg-surface`).
