# Five Experience Themes Moodboards & Specifications — Living Portfolio

> **Status:** Conceptual Exploration & Moodboard Specifications  
> **Brand Identity:** Always Building  
> **Core Principle:** Shared Content, Routes, Database & Logic Across 5 Visual Experiences  
> **Related Document:** [Design Vision](../DESIGN_VISION.md)

---

## 1. Unified Multi-Theme Architecture

All five themes share **100% identical HTML structure, database records, route URLs, and business logic**. Switching themes does not navigate to a sub-domain or reload the DOM; it dynamically rebinds CSS custom properties declared under `[data-theme="..."]`:

```mermaid
flowchart TD
    ThemeTrigger["Theme Switcher (Cmd+K / Dropdown)"] --> SetTheme["Set document.documentElement[data-theme='...']"]
    
    subgraph Themes["5 Dynamic Presentation Modes"]
        Obsidian["1. Obsidian<br>(Cinematic Identity)"]
        Canvas["2. Canvas<br>(Editorial Journal)"]
        Terminal["3. Terminal<br>(Developer Workbench)"]
        Blueprint["4. Blueprint<br>(Engineering CAD)"]
        Focus["5. Focus<br>(Minimalist Recruiter)"]
    end

    SetTheme --> Themes
    Themes --> CSSVariables["CSS Variables (Tokens) Swap Instantly"]
    Themes --> WebGLUniforms["Three.js Shader Uniforms Synchronize"]
```

---

## 2. Theme Moodboards and Aesthetics

### 2.1. Theme 01: Obsidian (Cinematic Digital Identity)
- **Metaphor:** The dark cosmos, obsidian volcanic glass, deep space research facility.
- **Visual Atmosphere:** Cinematic, atmospheric, high-contrast, sculptural.
- **Palette Foundation:**
  - Base Background: True void black `#070709` and obsidian slate `#0f1015`.
  - Surface Containers: Deep charcoal `#16171e` with subtle 1px border `#262833`.
  - Primary Accents: Cold refracted silver `#e2e8f0` and icy electric violet `#6366f1`.
  - Text: Stark white `#ffffff` headers, cool gray `#94a3b8` body copy.
- **Defining Visual Asset:** Active WebGL Polyhedral Lattice in the background with volumetric particle field and soft lighting shifts.
- **Typographic Voice:** Contemporary geometric grotesk (`Space Grotesk` or `Sora`).

### 2.2. Theme 02: Canvas (Editorial Digital Journal)
- **Metaphor:** High-end architectural publication, heavyweight archival paper, literary review.
- **Visual Atmosphere:** Warm, tactile, scholarly, intellectual, serene.
- **Palette Foundation:**
  - Base Background: Warm ivory `#fbf9f5` (Light mode) / Deep bookbinder linen `#141312` (Dark mode).
  - Surface Containers: Soft paper card `#f2efe9` / `#1c1b19` with warm hairline rules `#e2ded7` / `#2d2b28`.
  - Primary Accents: Deep terracotta ink `#a73a00` and muted sage `#4c6548`.
  - Text: Deep charcoal-ink `#1b1c1a` (light) / warm cream `#ece9e2` (dark).
- **Defining Visual Asset:** Multi-column editorial grid, drop caps, asymmetrical footnotes, subtle micro-paper grain noise.
- **Typographic Voice:** Expressive, legible literary serif (`Newsreader` or `Fraunces`) paired with warm neutral sans (`Inter`).

### 2.3. Theme 03: Terminal (Developer Workbench)
- **Metaphor:** Cybernetic workstation, UNIX console, amber phosphor CRT terminal, hacker workshop.
- **Visual Atmosphere:** Technical, raw, immediate, precision-driven, monospaced.
- **Palette Foundation:**
  - Base Background: Pure terminal black `#000000`.
  - Surface Containers: Dark slate console `#0a0c10` with hairline grid rules `#1a202c`.
  - Primary Accents: Classic phosphor amber `#f59e0b` or vintage phosphor green `#10b981`.
  - Text: Monospaced high-contrast phosphor `#fef08a` / `#a7f3d0` with blinking underscore carets.
- **Defining Visual Asset:** ASCII-inspired bounding boxes, status telemetry indicators, raw command prompt headers (`user@living-portfolio:~$`).
- **Typographic Voice:** Pure monospaced typeface family (`JetBrains Mono` or `Geist Mono`).

### 2.4. Theme 04: Blueprint (Engineering CAD Interface)
- **Metaphor:** Architectural drafting board, cyanotype schematic, circuit blueprint.
- **Visual Atmosphere:** Analytical, geometric, mathematically structured, schematic.
- **Palette Foundation:**
  - Base Background: Deep drafting navy `#0a1120`.
  - Surface Containers: Blueprint grid slate `#0f172a` with technical cyan border rules `#0e7490`.
  - Primary Accents: Precision drafting cyan `#06b6d4` and schematic electric yellow `#eab308`.
  - Text: Technical white `#f8fafc` and dimension-callout cyan `#67e8f9`.
- **Defining Visual Asset:** 16px isometric grid overlay, coordinate rulers along viewport edges, crosshair cursor cross-hairs, React Flow engineering diagrams.
- **Typographic Voice:** Technical mono (`JetBrains Mono`) for metadata paired with sharp grotesk (`Space Grotesk`).

### 2.5. Theme 05: Focus (Minimalist Professional / Recruiter Mode)
- **Metaphor:** Swiss typography poster, ultra-clean resume portfolio, high-density executive brief.
- **Visual Atmosphere:** Distraction-free, razor-sharp, instant, accessible, utilitarian.
- **Palette Foundation:**
  - Base Background: Stark, clean monochrome `#09090b` (Dark) / `#ffffff` (Light).
  - Surface Containers: Neutral cards `#18181b` / `#f4f4f5` with high-contrast borders `#27272a` / `#e4e4e7`.
  - Primary Accents: Pure neutral contrast (high-visibility black and white).
  - Text: Deep stark black `#09090b` (Light) / pure white `#fafafa` (Dark).
- **Defining Visual Asset:** **Zero WebGL canvas rendering**; animations reduced to 0ms; information density maximized for rapid executive scanning.
- **Typographic Voice:** Neutral Swiss sans-serif (`Inter`).

---

## 3. Theme Adaptability Matrix

| Feature / Subsystem | Obsidian | Canvas | Terminal | Blueprint | Focus |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero 3D Motif** | Full WebGL Polyhedron | Subtle 2D SVG Line Illustration | Wireframe Vector ASCII Object | Isometric CAD Wireframe Projection | Hidden / Minimal Vector Symbol |
| **Headline Font** | Space Grotesk / Sora | Newsreader / Fraunces | JetBrains Mono | Space Grotesk | Inter |
| **Body Font** | Inter | Inter | JetBrains Mono | Inter | Inter |
| **Grid Lines** | Subtle Charcoal Rules | Subtle Warm Paper Dividers | ASCII Dashed Borders | Cyan Coordinate Grid | Fine Neutral Borders |
| **Motion Profile** | Fluid Camera Scrubbing | Organic Fade Transitions | Instant Mechanical Snaps | Geometric Linear Interpolation | Instantaneous Cuts (0ms) |
| **Diagrams (React Flow)**| Dark Neon Traces | Warm Editorial Line Diagrams | Terminal Monospaced Boxes | Blueprints with Caliper Arrows | High-Contrast Wireframe Boxes |

---

## 4. Related Research Documents

- [Design Vision](../DESIGN_VISION.md)
- [Creative Directions](./CREATIVE_DIRECTIONS.md)
- [Typography Exploration](./TYPOGRAPHY_EXPLORATION.md)
- [Technical Feasibility](./TECHNICAL_FEASIBILITY.md)
