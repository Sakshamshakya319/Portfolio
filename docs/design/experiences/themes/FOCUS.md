# Theme Specification: Focus (High-Contrast Minimalist Experience)

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Theme Identifier:** `focus`  
> **Selector:** `[data-theme="focus"]`  
> **Palette Master:** [docs/design/system/THEME_COLOR_PALETTES.md](../../system/THEME_COLOR_PALETTES.md#theme-5-focus-high-contrast-monochrome-theme)  

---

## 1. Experiential Identity & Metaphor

**Focus** is the minimal, distraction-free, professional, and recruiter-optimized experience of the **Living Portfolio**.

- **Metaphor:** The timeless Swiss international style poster and the distraction-free reader mode. Zero visual noise, zero superfluous ornamentation, and maximum information clarity.
- **Emotional Resonance:** Direct, professional, accessible, high-efficiency, and transparent.
- **Visitor Persona:** Executive hiring managers, technical recruiters, visitors on low-power devices, screen-reader users, and readers who demand instant, unhindered content delivery.

---

## 2. Visual & Token Foundation

- **Base Canvas:** Pure pitch black `#000000` (`oklch(0.000 0.000 0)`). *(Note: Focus also provides a clean pure white `#FFFFFF` light variant).*
- **Surface Elevation:** Clean dark panel `#0D0D0D`, elevated modal `#171717`.
- **Primary Typography:** Absolute pure white `#FFFFFF` (`oklch(1.000 0.000 0)`). Contrast ratio vs base: **$21.0:1$ (Maximum Possible WCAG AAA)**.
- **Signature Accent:** Pure White `#FFFFFF` / Cold Gray `#CCCCCC`. Zero saturated accent hues.
- **Elevation System:** Pure $1\text{px}$ crisp borders (`#737373` default, `#CCCCCC` strong), zero drop shadows (`--shadow-none`). Corner radius: $4\text{px}$ cards, $2\text{px}$ buttons.

---

## 3. Typographic Orchestration

- **Primary Interface & Reading:** `Inter` (weights 400, 500, 700) for uncompromised reading speed and typographic clarity.
- **Display Headings:** `Space Grotesk` (weights 600, 700) for crisp, authoritative section titles.
- **Code & Diagnostics:** `JetBrains Mono` for code listings and tabular resume data.

---

## 4. WebGL Signature Motif: Zero-Overhead Static Vector Representation

- **Rendering Policy: 100% UNMOUNTED WEBGL CANVAS.**
- **GPU Utilization:** **$0.0\%$**. Zero Three.js instantiation, zero particle loops, zero shader compilation.
- **Visual Representation:** An elegant, lightweight static 2D SVG vector glyph of the signature Polyhedral Lattice, preserving brand continuity without consuming battery or GPU cycles.

---

## 5. Homepage Composition & Chapter Flow

1. **Chapter 01 (Identity):** Clean executive summary, direct contact links, and a one-click PDF Résumé download button.
2. **Chapter 02 (Selected Work):** High-density project showcase highlighting core technologies, production metrics, and immediate live URLs.
3. **Chapter 03 (Digital Journal):** Distraction-free article feed optimized for rapid scanning.
4. **Chapter 04 (Developer Lab):** Lightweight summary of open-source libraries and GitHub repositories.
5. **Chapter 05 (Currently Building):** Compact text-based chronological career and commit timeline.
6. **Chapter 06 (Human Behind the Code):** Clear professional background, education, and direct email contact form.
