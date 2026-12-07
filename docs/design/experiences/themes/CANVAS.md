# Theme Specification: Canvas (Tactile Editorial Experience)

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Theme Identifier:** `canvas`  
> **Selector:** `[data-theme="canvas"]`  
> **Palette Master:** [docs/design/system/THEME_COLOR_PALETTES.md](../../system/THEME_COLOR_PALETTES.md#theme-2-canvas-tactile-architectural-theme)  

---

## 1. Experiential Identity & Metaphor

**Canvas** is the humanistic, editorial, and literary experience of the **Living Portfolio**.

- **Metaphor:** The architect's drafting desk and printed literary journal. A tactile, physical realm of warm handmade linen paper, dense printing press ink, and ceramic terracotta craft.
- **Emotional Resonance:** Thoughtful, scholarly, crafted, warm, and deliberate.
- **Visitor Persona:** Engineering writers, product designers, long-form readers, and collaborators who value architectural thought leadership and personal narrative.

---

## 2. Visual & Token Foundation

- **Base Canvas:** Warm tactile ivory `#FBF9F5` (`oklch(0.985 0.008 75)`).
- **Surface Elevation:** Card surface `#F2EDE2` (`oklch(0.955 0.012 75)`), elevated white sheet `#FFFFFF` (`oklch(0.995 0.005 75)`).
- **Primary Typography:** Dense print ink `#141312` (`oklch(0.140 0.010 75)`). Contrast ratio vs base: **$17.8:1$ (WCAG AAA)**.
- **Signature Accent:** Architectural Terracotta `#a73a00` (`oklch(0.480 0.160 35)`). Contrast ratio vs base: **$4.9:1$ (WCAG AA)**.
- **Elevation System:** Paper fold dividers (`#DDD5C3B3`) with warm organic amber-tinted shadows. Corner radius: $4\text{px}$ cards, $2\text{px}$ buttons.

---

## 3. Typographic Orchestration

- **Editorial Headlines & Essays:** `Newsreader` (weights 400, 600, optical size `opsz` 6–72). Large headlines feature delicate transitional serifs.
- **Navigation & Controls:** `Inter` (weights 400, 500) for clean modern bookplate navigation.
- **Brand Accents:** `Space Grotesk` (medium 500) for chapter roman numerals and publication stamps.
- **Code & Footnotes:** `JetBrains Mono` for code listings, formatted with crisp warm tinted backgrounds.

---

## 4. WebGL Signature Motif: Ink-Inspired Printed Geometry

- **Representation:** The Polyhedral Lattice reinterpreted as fine architectural drafting lines drawn in terracotta ink on paper.
- **Uniforms:** Wireframe `#a73a00` ($1.0\text{px}$ fine hairline width), node points `#c84c0c`, ambient charcoal dust particles `#3E3932` ($300$ particles).
- **Behavior:** Minimal, peaceful rotation. The geometry acts as a quiet, poetic watermark behind the text, never competing with reading focus.

---

## 5. Homepage Composition & Chapter Flow

1. **Chapter 01 (Identity):** Asymmetric editorial broadsheet layout with large serif statement and publication date metadata.
2. **Chapter 02 (Selected Work):** Case studies presented as illustrated architectural essays with detailed narrative introductions.
3. **Chapter 03 (Digital Journal):** The focal centerpiece chapter. Full-width editorial grid featuring drop caps, pull quotes, and article abstracts.
4. **Chapter 04 (Developer Lab):** Clean, bookplate-framed sandbox previews.
5. **Chapter 05 (Currently Building):** Editorial dispatch timeline formatted like field notebook entries.
6. **Chapter 06 (Human Behind the Code):** Warm biographical narrative exploring craft, philosophy, and reading lists.
