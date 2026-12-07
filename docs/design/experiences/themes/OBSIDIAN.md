# Theme Specification: Obsidian (Default Experience)

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Theme Identifier:** `obsidian`  
> **Selector:** `:root, [data-theme="obsidian"]`  
> **Palette Master:** [docs/design/system/THEME_COLOR_PALETTES.md](../../system/THEME_COLOR_PALETTES.md#theme-1-obsidian-default-experiential-theme)  

---

## 1. Experiential Identity & Metaphor

**Obsidian** is the flagship default experience of the **Living Portfolio**.

- **Metaphor:** The boundless dark void of creation. An architectural laboratory situated in deep space, where ideas coalesce from raw energy into crystalline software architecture.
- **Emotional Resonance:** Cinematic, immersive, sculptural, refined, and authoritative.
- **Visitor Persona:** High-caliber engineering leaders, creative directors, and technologists who appreciate extreme craft, performance, and aesthetic maturity.

---

## 2. Visual & Token Foundation

- **Base Canvas:** Deep void slate `#070709` (`oklch(0.12 0.015 260)`).
- **Surface Elevation:** Card surface `#0e1117` (`oklch(0.16 0.018 260)`), elevated modal `#151922` (`oklch(0.20 0.022 260)`).
- **Primary Typography:** Cold silver `#f0f4f8` (`oklch(0.97 0.005 260)`). Contrast ratio vs base: **$18.2:1$ (WCAG AAA)**.
- **Signature Accent:** Electric Indigo `#6366f1` (`oklch(0.62 0.22 270)`). Contrast ratio vs base: **$5.8:1$ (WCAG AA)**.
- **Elevation System:** Border-first hairlines (`#1c222eA6`) with subtle dark ambient occlusion (`--shadow-md`). Corner radius: $6\text{px}$ cards, $4\text{px}$ buttons.

---

## 3. Typographic Orchestration

- **Display & Chapter Markers:** `Space Grotesk` (weights 600, 700). Hero statement clamps up to $88\text{px}$ with letter spacing `-0.035em`.
- **Interface & Body:** `Inter` (weights 400, 500, 600) for pristine optical legibility across high-density menus, buttons, and navigation.
- **Editorial Pull Quotes:** `Newsreader` (italic 400) for philosophical statements and thought leadership quotes.
- **Code & Diagnostics:** `JetBrains Mono` (weights 400, 500) for telemetry, commit hashes, and code blocks.

---

## 4. WebGL Signature Motif: Spatial Illuminated Sculpture

- **Representation:** The **Evolving Polyhedral Lattice** rendered as an illuminated icosahedron-dodecahedron wireframe floating in the central background stage.
- **Uniforms:** Wireframe `#6366f1` ($1.5\text{px}$ width), node points `#818cf8`, emissive particle cloud `#c7d2fe` ($600$ particles).
- **Behavior:** Subtle continuous rotation around the Y-axis. The lattice slowly morphs its geometry and camera angle as the user scrolls down through the Six Chapters.

---

## 5. Homepage Composition & Chapter Flow

1. **Chapter 01 (Identity):** Monumental hero statement centered over the glowing lattice particle core. Floating navigation pill at top.
2. **Chapter 02 (Selected Work):** Asymmetric 2-column project cards with subtle top border accent beam illumination on hover.
3. **Chapter 03 (Digital Journal):** Dark editorial reading preview cards with publication date chips and reading time meters.
4. **Chapter 04 (Developer Lab):** Interactive canvas cards displaying live WebGL experiments.
5. **Chapter 05 (Currently Building):** Dynamic timeline nodes showing live Git commits and architectural iterations.
6. **Chapter 06 (Human Behind the Code):** High-contrast personal manifesto and contact portal.
