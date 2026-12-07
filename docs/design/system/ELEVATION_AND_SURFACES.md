# Elevation & Surface Hierarchy Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  
> **Color Specification:** [docs/design/system/COLOR_SYSTEM.md](COLOR_SYSTEM.md)  

---

## 1. Border-First Elevation Philosophy

Traditional web design often relies on blurry, diffuse multi-layer drop shadows to communicate Z-index elevation. In a dark-native, architectural portfolio, heavy drop shadows produce muddy, indistinct visual smog that conflicts with WebGL geometry and crisp monospace telemetry.

The **Living Portfolio** enforces a **Border-First Elevation Model**:
1. **Lightness Plane Stepping:** Elevation is communicated through subtle lightness increases ($L$) in the OKLCH surface fills (Level 0 canvas is darkest; Level 3 popovers are lightest).
2. **Precision Hairline Borders:** Every elevated surface is framed by a $1\text{px}$ hairline border (`--color-border-subtle`).
3. **Ambient Directional Occlusion:** Shadows are tight, crisp, and directional ($0\text{px}$ blur radius for hard technical shadows, or tight $4\text{px}-16\text{px}$ ambient diffusion).

---

## 2. Four-Tier Surface Layering Model

```
+---------------------------------------------------------------------------------+
|  LEVEL 3: OVERLAYS & COMMAND PALETTE (Z-Index: 50 - 100)                        |
|  Surface: --color-bg-elevated | Border: --color-border-strong | Shadow: --shadow-2xl |
|  Usage: Universal Command Palette (cmdk), Modal Dialogs, Toast Notifications    |
+---------------------------------------------------------------------------------+
                                     |
+---------------------------------------------------------------------------------+
|  LEVEL 2: FLOATING CONTROLS & POPOVERS (Z-Index: 20 - 40)                       |
|  Surface: --color-bg-elevated | Border: --color-border-default | Shadow: --shadow-lg|
|  Usage: Sticky Header, Dropdown Menus, Tooltips, Theme Switcher Popover         |
+---------------------------------------------------------------------------------+
                                     |
+---------------------------------------------------------------------------------+
|  LEVEL 1: CONTAINER CARDS & PANELS (Z-Index: 1 - 10)                           |
|  Surface: --color-bg-surface | Border: --color-border-subtle | Shadow: --shadow-sm |
|  Usage: Project Lattice Cards, Journal Article Cards, Lab Sandbox Cards         |
+---------------------------------------------------------------------------------+
                                     |
+---------------------------------------------------------------------------------+
|  LEVEL 0: CANVAS & DEEP VOID BASE (Z-Index: 0)                                  |
|  Surface: --color-bg-base | WebGL Three.js 3D Background Canvas                 |
|  Usage: Page Canvas, Root HTML, Fullscreen Lattice Scene                        |
+---------------------------------------------------------------------------------+
                                     |
+---------------------------------------------------------------------------------+
|  LEVEL -1: SUNKEN INSET WELLS (Visual Inset)                                    |
|  Surface: --color-bg-sunken | Border: Inset 1px hairline                        |
|  Usage: Syntax Highlighted Code Blocks, Telemetry Wells, Search Input Fields    |
+---------------------------------------------------------------------------------+
```

---

## 3. Shadow Tokens & Optical Physics

| Shadow Token | CSS Shadow Definition | Usage Context |
| :--- | :--- | :--- |
| `--shadow-none` | `none` | Flat cards, Terminal theme, Focus theme |
| `--shadow-sm` | `0 1px 2px 0 oklch(0.00 0.00 0 / 0.35)` | Default card resting state |
| `--shadow-md` | `0 4px 6px -1px oklch(0.00 0.00 0 / 0.40), 0 2px 4px -2px oklch(0.00 0.00 0 / 0.30)` | Card hover elevation, dropdowns |
| `--shadow-lg` | `0 10px 15px -3px oklch(0.00 0.00 0 / 0.50), 0 4px 6px -4px oklch(0.00 0.00 0 / 0.40)` | Floating action docks, navigation bar |
| `--shadow-2xl`| `0 25px 50px -12px oklch(0.00 0.00 0 / 0.70)` | Command Palette modal, large image preview |
| `--shadow-inset-sunken` | `inset 0 2px 4px 0 oklch(0.00 0.00 0 / 0.45)` | Inset code listings, search inputs |

### Theme-Specific Shadow Overrides:
- **Terminal Theme:** `--shadow-*` tokens resolve to `none`. Surfaces are distinguished exclusively by $1\text{px}$ green/amber/slate borders.
- **Blueprint Theme:** Shadows are replaced by a $2\text{px}$ hard drop offset (`box-shadow: 3px 3px 0px 0px var(--color-border-default)`), evoking technical drafting paper layers.
- **Canvas Theme:** Warm organic shadows with slight amber tinting (`oklch(0.20 0.02 75 / 0.12)`).

---

## 4. Controlled Glassmorphism & Backdrop Blur Rules

1. **Backdrop Filter Permitted Zones:**
   - Sticky Header: `backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);`
   - Command Palette Backing: `backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);`
   - WebGL Overlay Controls: `backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);`
2. **Prohibited Zones:**
   - Never apply backdrop blur to main reading text, individual article paragraphs, or repeated list items in large feeds.
3. **Hardware Acceleration Guardrail:**
   - Any element utilizing `backdrop-filter` must declare `transform: translateZ(0)` or `will-change: backdrop-filter` to prevent GPU compositing thrashing during scrolling.
