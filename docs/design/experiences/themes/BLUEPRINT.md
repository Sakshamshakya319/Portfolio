# Theme Specification: Blueprint (Technical CAD Experience)

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Theme Identifier:** `blueprint`  
> **Selector:** `[data-theme="blueprint"]`  
> **Palette Master:** [docs/design/system/THEME_COLOR_PALETTES.md](../../system/THEME_COLOR_PALETTES.md#theme-4-blueprint-technical-cad-theme)  

---

## 1. Experiential Identity & Metaphor

**Blueprint** is the systems architecture, analytical, and structural engineering experience of the **Living Portfolio**.

- **Metaphor:** The master architect's CAD workstation, engineering vellum, distributed systems topology diagrams, and precision measurement schematics.
- **Emotional Resonance:** Analytical, structured, methodical, authoritative, and architectural.
- **Visitor Persona:** Enterprise architects, engineering managers, cloud infrastructure specialists, and distributed systems researchers.

---

## 2. Visual & Token Foundation

- **Base Canvas:** Deep drafting navy `#0A1120` (`oklch(0.140 0.035 240)`).
- **Surface Elevation:** Drafting panel `#0F1A30` (`oklch(0.180 0.040 240)`), elevated modal `#162444`.
- **Primary Typography:** Ice blue `#E0F2FE` (`oklch(0.960 0.015 220)`). Contrast ratio vs base: **$17.5:1$ (WCAG AAA)**.
- **Signature Accents:** Precision Drafting Cyan `#06B6D4` (`oklch(0.720 0.160 210)`, contrast **$8.2:1$**) and Engineering Yellow `#EAB308` (contrast **$10.2:1$**).
- **Elevation System:** $2\text{px}$ hard drop offset shadow (`3px 3px 0px 0px var(--color-border-default)`), evoking physical drafting paper layers. Corner radius: $2\text{px}$ subtle chamfer.

---

## 3. Typographic Orchestration

- **Structured Display:** `Space Grotesk` (weights 600, 700) for major schematic module titles.
- **Interface & Content:** `Inter` (weights 400, 500) for readable case studies and component labels.
- **Coordinates & Annotations:** `JetBrains Mono` for dimension callouts (`DIM: 1200x800`), node indices, and system architecture labels.

---

## 4. WebGL Signature Motif: Precision Architectural Wireframe

- **Representation:** The Polyhedral Lattice rendered in pure CAD wireframe mode with isometric camera projection and visible dimension bounding boxes.
- **Uniforms:** Wireframe `#06B6D4` ($1.25\text{px}$ line width), node vertices `#38BDF8`, yellow dimension callout points `#FDE047` ($800$ particles).
- **Behavior:** Controlled geometric assembly animation. Nodes connect via animated vector lines when hovered, demonstrating topology graph assembly.

---

## 5. Homepage Composition & Chapter Flow

1. **Chapter 01 (Identity):** Blueprint title block with project reference number, revision index (`REV: 2026.4`), and isometric lattice view.
2. **Chapter 02 (Selected Work):** Interactive system topology diagrams powered by React Flow, mapping frontend micro-frontends, edge APIs, D1 databases, and Cloudflare Workers.
3. **Chapter 03 (Digital Journal):** Architectural decision records (ADRs) and post-mortem whitepapers with engineering schematics.
4. **Chapter 04 (Developer Lab):** Algorithmic benchmarks and state-machine flow diagrams.
5. **Chapter 05 (Currently Building):** Sprint delivery roadmap with milestone burndown vectors.
6. **Chapter 06 (Human Behind the Code):** Capability matrix and system architecture philosophy.
