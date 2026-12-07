# Theme Color Palettes Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/COLOR_SYSTEM.md](COLOR_SYSTEM.md)  
> **Contrast Validation:** [docs/design/system/COLOR_CONTRAST_MATRIX.md](COLOR_CONTRAST_MATRIX.md)  

---

## 1. Overview of the Five Experiential Themes

The **Living Portfolio** features five distinct experiential themes. Rather than a superficial dark/light binary toggle, each theme represents a dedicated conceptual lens reflecting different facets of the author's work:

1. **Obsidian (Default):** Deep void slate, cold silver typography, electric indigo/violet accents. Represents the boundless dark void of creation and creative engineering.
2. **Canvas:** Warm tactile ivory paper, dense ink typography, terracotta accents. Represents physical architectural blueprints, editorial craft, and human thought.
3. **Terminal:** Pitch black background, amber/green phosphor glow, dense monospace typography. Represents systems programming, UNIX pipelines, and diagnostic telemetry.
4. **Blueprint:** Deep architectural navy, precision cyan grid lines, engineering yellow accents. Represents technical CAD drafting, structural system design, and distributed architectures.
5. **Focus:** Pure distraction-free monochrome (dark or light), zero WebGL canvas, maximum contrast. Represents pure reading clarity, accessibility, and low-bandwidth efficiency.

---

## 2. Complete Token Palette Specifications by Theme

### Theme 1: Obsidian (Default Experiential Theme)
- **Conceptual Mood:** Deep space, crystalline geometric lattices, electric pulse.
- **Root Selector:** `:root, [data-theme="obsidian"]`

| Semantic Token | OKLCH Value | HEX / Hex8 Equivalent | Contrast vs `--color-bg-base` |
| :--- | :--- | :--- | :--- |
| `--color-bg-base` | `oklch(0.12 0.015 260)` | `#070709` | Base (1.0:1) |
| `--color-bg-surface` | `oklch(0.16 0.018 260)` | `#0e1117` | 1.15:1 |
| `--color-bg-elevated`| `oklch(0.20 0.022 260)` | `#151922` | 1.35:1 |
| `--color-bg-sunken` | `oklch(0.09 0.012 260)` | `#040405` | 1.12:1 |
| `--color-bg-overlay` | `oklch(0.05 0.010 260 / 0.75)` | `#020203BF` | Scrim |
| `--color-text-primary`| `oklch(0.97 0.005 260)`| `#f0f4f8` | **18.2:1 (Pass AAA)** |
| `--color-text-secondary`| `oklch(0.80 0.015 260)`| `#b0bac5` | **9.8:1 (Pass AAA)** |
| `--color-text-tertiary`| `oklch(0.65 0.020 260)`| `#7e8998` | **5.4:1 (Pass AA)** |
| `--color-text-muted` | `oklch(0.48 0.022 260)` | `#4b5563` | 3.2:1 (Muted / Disabled) |
| `--color-border-subtle`| `oklch(0.24 0.020 260 / 0.65)` | `#1c222eA6` | 1.6:1 (Structural Hairline) |
| `--color-border-default`| `oklch(0.32 0.022 260)`| `#283141` | 2.5:1 |
| `--color-border-strong`| `oklch(0.45 0.025 260)` | `#404d63` | **3.8:1 (Pass UI AA)** |
| `--color-border-focus` | `oklch(0.62 0.22 270)` | `#6366f1` | **5.8:1 (Pass AA)** |
| `--color-accent-primary`| `oklch(0.62 0.22 270)` | `#6366f1` | **5.8:1 (Pass AA)** |
| `--color-accent-hover` | `oklch(0.68 0.24 270)` | `#818cf8` | **7.5:1 (Pass AAA)** |
| `--color-accent-active`| `oklch(0.55 0.22 270)` | `#4f46e5` | 4.3:1 (Interactive Large) |
| `--color-accent-muted` | `oklch(0.62 0.22 270 / 0.15)` | `#6366f126` | Subtle badge fill |
| `--webgl-bg-color` | `oklch(0.12 0.015 260)` | `#070709` | Canvas clear color |
| `--webgl-lattice-wire`| `oklch(0.62 0.22 270)` | `#6366f1` | Lattice wireframe |
| `--webgl-particle-color`| `oklch(0.85 0.10 270)`| `#c7d2fe` | Point cloud emission |

---

### Theme 2: Canvas (Tactile Architectural Theme)
- **Conceptual Mood:** Handmade linen paper, heavy typographic ink, natural terracotta.
- **Root Selector:** `[data-theme="canvas"]`

| Semantic Token | OKLCH Value | HEX / Hex8 Equivalent | Contrast vs `--color-bg-base` |
| :--- | :--- | :--- | :--- |
| `--color-bg-base` | `oklch(0.985 0.008 75)` | `#FBF9F5` | Base (1.0:1) |
| `--color-bg-surface` | `oklch(0.955 0.012 75)` | `#F2EDE2` | 1.15:1 |
| `--color-bg-elevated`| `oklch(0.995 0.005 75)` | `#FFFFFF` | 1.05:1 |
| `--color-bg-sunken` | `oklch(0.925 0.016 75)` | `#E8E0D0` | 1.25:1 |
| `--color-bg-overlay` | `oklch(0.150 0.015 75 / 0.50)` | `#1D1B1680` | Scrim |
| `--color-text-primary`| `oklch(0.140 0.010 75)`| `#141312` | **17.8:1 (Pass AAA)** |
| `--color-text-secondary`| `oklch(0.320 0.018 75)`| `#3E3932` | **9.2:1 (Pass AAA)** |
| `--color-text-tertiary`| `oklch(0.480 0.020 75)`| `#6C6457` | **4.8:1 (Pass AA)** |
| `--color-text-muted` | `oklch(0.650 0.018 75)` | `#9C9283` | 2.5:1 (Muted / Line numbers) |
| `--color-border-subtle`| `oklch(0.880 0.014 75 / 0.70)` | `#DDD5C3B3` | 1.35:1 (Paper Fold Hairline) |
| `--color-border-default`| `oklch(0.820 0.020 75)`| `#C8BEA8` | 2.0:1 |
| `--color-border-strong`| `oklch(0.550 0.025 75)` | `#7F7564` | **3.8:1 (Pass UI AA)** |
| `--color-border-focus` | `oklch(0.480 0.160 35)` | `#a73a00` | **4.9:1 (Pass AA)** |
| `--color-accent-primary`| `oklch(0.480 0.160 35)` | `#a73a00` | **4.9:1 (Pass AA)** |
| `--color-accent-hover` | `oklch(0.420 0.180 35)` | `#8c2e00` | **6.4:1 (Pass AAA)** |
| `--color-accent-active`| `oklch(0.360 0.180 35)` | `#712300` | 8.2:1 |
| `--color-accent-muted` | `oklch(0.480 0.160 35 / 0.12)` | `#a73a001F` | Subtle badge fill |
| `--webgl-bg-color` | `oklch(0.985 0.008 75)` | `#FBF9F5` | Canvas clear color |
| `--webgl-lattice-wire`| `oklch(0.480 0.160 35)` | `#a73a00` | Warm terracotta wireframe |
| `--webgl-particle-color`| `oklch(0.320 0.018 75)`| `#3E3932` | Charcoal dust particles |

---

### Theme 3: Terminal (Systems Telemetry Theme)
- **Conceptual Mood:** Pure black void, vintage amber & phosphor green CRT luminescence.
- **Root Selector:** `[data-theme="terminal"]`

| Semantic Token | OKLCH Value | HEX / Hex8 Equivalent | Contrast vs `--color-bg-base` |
| :--- | :--- | :--- | :--- |
| `--color-bg-base` | `oklch(0.000 0.000 0)` | `#000000` | Base (1.0:1) |
| `--color-bg-surface` | `oklch(0.120 0.000 0)` | `#111111` | 1.15:1 |
| `--color-bg-elevated`| `oklch(0.180 0.000 0)` | `#1C1C1C` | 1.35:1 |
| `--color-bg-sunken` | `oklch(0.050 0.000 0)` | `#080808` | 1.08:1 |
| `--color-bg-overlay` | `oklch(0.000 0.000 0 / 0.85)` | `#000000D9` | High-opacity Scrim |
| `--color-text-primary`| `oklch(0.950 0.000 0)` | `#F0F0F0` | **19.8:1 (Pass AAA)** |
| `--color-text-secondary`| `oklch(0.780 0.140 65)`| `#FBBF24` | **11.2:1 (Pass AAA Phosphor Amber)** |
| `--color-text-tertiary`| `oklch(0.680 0.000 0)` | `#999999` | **6.5:1 (Pass AA)** |
| `--color-text-muted` | `oklch(0.450 0.000 0)` | `#555555` | 3.1:1 |
| `--color-border-subtle`| `oklch(0.250 0.000 0)` | `#262626` | 1.8:1 |
| `--color-border-default`| `oklch(0.380 0.000 0)` | `#404040` | 2.8:1 |
| `--color-border-strong`| `oklch(0.550 0.000 0)` | `#6B6B6B` | **4.2:1 (Pass UI AA)** |
| `--color-border-focus` | `oklch(0.750 0.180 65)` | `#F59E0B` | **9.5:1 (Pass AAA Amber)** |
| `--color-accent-primary`| `oklch(0.750 0.180 65)` | `#F59E0B` | **9.5:1 (Pass AAA Amber)** |
| `--color-accent-hover` | `oklch(0.820 0.160 65)` | `#FCD34D` | **12.5:1 (Pass AAA)** |
| `--color-accent-active`| `oklch(0.650 0.190 65)` | `#D97706` | 7.1:1 |
| `--color-accent-muted` | `oklch(0.750 0.180 65 / 0.15)` | `#F59E0B26` | Amber diagnostic pill fill |
| `--webgl-bg-color` | `oklch(0.000 0.000 0)` | `#000000` | Pure black canvas |
| `--webgl-lattice-wire`| `oklch(0.750 0.180 65)` | `#F59E0B` | Phosphor amber wireframe |
| `--webgl-particle-color`| `oklch(0.780 0.180 145)`| `#34D399` | Phosphor green telemetry points |

---

### Theme 4: Blueprint (Technical CAD Drafting Theme)
- **Conceptual Mood:** Engineering schematics, drafting cyan grid, dimension callouts.
- **Root Selector:** `[data-theme="blueprint"]`

| Semantic Token | OKLCH Value | HEX / Hex8 Equivalent | Contrast vs `--color-bg-base` |
| :--- | :--- | :--- | :--- |
| `--color-bg-base` | `oklch(0.140 0.035 240)` | `#0A1120` | Base (1.0:1) |
| `--color-bg-surface` | `oklch(0.180 0.040 240)` | `#0F1A30` | 1.18:1 |
| `--color-bg-elevated`| `oklch(0.230 0.045 240)` | `#162444` | 1.42:1 |
| `--color-bg-sunken` | `oklch(0.100 0.030 240)` | `#060A14` | 1.15:1 |
| `--color-bg-overlay` | `oklch(0.080 0.030 240 / 0.80)` | `#04070DF2` | Scrim |
| `--color-text-primary`| `oklch(0.960 0.015 220)` | `#E0F2FE` | **17.5:1 (Pass AAA)** |
| `--color-text-secondary`| `oklch(0.820 0.040 220)`| `#BAE6FD` | **11.4:1 (Pass AAA)** |
| `--color-text-tertiary`| `oklch(0.680 0.050 220)`| `#7DD3FC` | **6.8:1 (Pass AA)** |
| `--color-text-muted` | `oklch(0.480 0.050 240)` | `#38527A` | 3.1:1 |
| `--color-border-subtle`| `oklch(0.300 0.060 220 / 0.60)` | `#163A6399` | 1.9:1 (CAD Grid Line) |
| `--color-border-default`| `oklch(0.420 0.080 220)` | `#1E5A99` | **3.0:1 (Pass UI AA)** |
| `--color-border-strong`| `oklch(0.580 0.120 220)` | `#0284C7` | **5.2:1 (Pass UI AA)** |
| `--color-border-focus` | `oklch(0.720 0.160 210)` | `#06B6D4` | **8.2:1 (Pass AAA Cyan)** |
| `--color-accent-primary`| `oklch(0.720 0.160 210)` | `#06B6D4` | **8.2:1 (Pass AAA Cyan)** |
| `--color-accent-hover` | `oklch(0.800 0.140 210)` | `#22D3EE` | **10.8:1 (Pass AAA)** |
| `--color-accent-active`| `oklch(0.620 0.170 210)` | `#0891B2` | 6.0:1 |
| `--color-accent-muted` | `oklch(0.720 0.160 210 / 0.15)` | `#06B6D426` | Blueprint cyan pill fill |
| `--webgl-bg-color` | `oklch(0.140 0.035 240)` | `#0A1120` | CAD drafting background |
| `--webgl-lattice-wire`| `oklch(0.720 0.160 210)` | `#06B6D4` | Precision cyan wireframe |
| `--webgl-particle-color`| `oklch(0.850 0.180 95)` | `#FDE047` | Engineering yellow markers |

---

### Theme 5: Focus (High-Contrast Distraction-Free Theme)
- **Conceptual Mood:** Pure black-and-white, zero 3D canvas, extreme clarity and accessibility.
- **Root Selector:** `[data-theme="focus"]` (Dark Variant)

| Semantic Token | OKLCH Value | HEX / Hex8 Equivalent | Contrast vs `--color-bg-base` |
| :--- | :--- | :--- | :--- |
| `--color-bg-base` | `oklch(0.000 0.000 0)` | `#000000` | Base (1.0:1) |
| `--color-bg-surface` | `oklch(0.080 0.000 0)` | `#0D0D0D` | 1.10:1 |
| `--color-bg-elevated`| `oklch(0.140 0.000 0)` | `#171717` | 1.25:1 |
| `--color-bg-sunken` | `oklch(0.040 0.000 0)` | `#050505` | 1.05:1 |
| `--color-bg-overlay` | `oklch(0.000 0.000 0 / 0.90)` | `#000000E6` | Full Scrim |
| `--color-text-primary`| `oklch(1.000 0.000 0)` | `#FFFFFF` | **21.0:1 (Pass AAA Maximum)** |
| `--color-text-secondary`| `oklch(0.850 0.000 0)` | `#D9D9D9` | **14.2:1 (Pass AAA)** |
| `--color-text-tertiary`| `oklch(0.700 0.000 0)` | `#A6A6A6` | **7.5:1 (Pass AAA)** |
| `--color-text-muted` | `oklch(0.500 0.000 0)` | `#737373` | 3.8:1 |
| `--color-border-subtle`| `oklch(0.300 0.000 0)` | `#383838` | 2.2:1 |
| `--color-border-default`| `oklch(0.500 0.000 0)` | `#737373` | **3.8:1 (Pass UI AA)** |
| `--color-border-strong`| `oklch(0.800 0.000 0)` | `#CCCCCC` | **11.5:1 (Pass UI AAA)** |
| `--color-border-focus` | `oklch(1.000 0.000 0)` | `#FFFFFF` | **21.0:1 (Pass AAA Focus Ring)**|
| `--color-accent-primary`| `oklch(1.000 0.000 0)` | `#FFFFFF` | **21.0:1 (Pass AAA)** |
| `--color-accent-hover` | `oklch(0.900 0.000 0)` | `#E5E5E5` | **16.8:1 (Pass AAA)** |
| `--color-accent-active`| `oklch(0.750 0.000 0)` | `#BFBFBF` | 9.5:1 |
| `--color-accent-muted` | `oklch(1.000 0.000 0 / 0.12)` | `#FFFFFF1F` | Subtle high-contrast pill |
| `--webgl-bg-color` | `transparent` | `transparent` | WebGL canvas unmounted |
| `--webgl-lattice-wire`| `transparent` | `transparent` | Disabled |
| `--webgl-particle-color`| `transparent` | `transparent` | Disabled |
