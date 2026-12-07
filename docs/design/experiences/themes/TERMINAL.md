# Theme Specification: Terminal (Systems Telemetry Experience)

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Theme Identifier:** `terminal`  
> **Selector:** `[data-theme="terminal"]`  
> **Palette Master:** [docs/design/system/THEME_COLOR_PALETTES.md](../../system/THEME_COLOR_PALETTES.md#theme-3-terminal-systems-telemetry-theme)  

---

## 1. Experiential Identity & Metaphor

**Terminal** is the systems engineering, developer-first, and telemetry-driven experience of the **Living Portfolio**.

- **Metaphor:** The modern command-line developer workstation, UNIX pipelines, real-time telemetry consoles, and vintage amber/green phosphor luminescence.
- **Emotional Resonance:** Precise, diagnostic, computational, high-density, and uncompromisingly technical.
- **Visitor Persona:** Systems programmers, DevOps architects, open-source maintainers, and low-level engineers.

---

## 2. Visual & Token Foundation

- **Base Canvas:** Pure pitch black `#000000` (`oklch(0.000 0.000 0)`).
- **Surface Elevation:** Console surface `#111111` (`oklch(0.120 0.000 0)`), elevated modal `#1C1C1C`.
- **Primary Typography:** Crisp phosphor white `#F0F0F0` (`oklch(0.950 0.000 0)`). Contrast ratio vs base: **$19.8:1$ (WCAG AAA)**.
- **Signature Accents:** Phosphor Amber `#F59E0B` (`oklch(0.750 0.180 65)`, contrast **$9.5:1$**) and CRT Green Telemetry `#34D399` (`oklch(0.780 0.180 145)`).
- **Elevation System:** Zero drop shadows (`--shadow-none`). Pure $1\text{px}$ solid borders (`#404040`) and ASCII bracket delineations. Corner radius: **$0\text{px}$ razor-sharp** across all elements.

---

## 3. Typographic Orchestration

- **Primary Diagnostic Voice:** `JetBrains Mono` (weights 400, 500, 700) with tabular numbers enabled for coordinates, telemetry, and navigation.
- **Long-Form Fallback:** `Inter` (regular 400) is utilized for lengthy journal article bodies to preserve high reading ergonomics without eye fatigue.
- **Ligatures:** Code ligatures enabled in code listings, disabled in numeric data tables.

---

## 4. WebGL Signature Motif: Structured Technical Particle Matrix

- **Representation:** The Polyhedral Lattice rendered as a matrix of glowing coordinate points and simulated data flow pulses.
- **Uniforms:** Wireframe `#F59E0B` ($1.0\text{px}$ line width), node coordinates `#FBBF24`, green telemetry pulses `#34D399` ($400$ particles).
- **Behavior:** Orthographic rotation with simulated telemetry sweeps and coordinate data readouts displayed in real time.

---

## 5. Homepage Composition & Chapter Flow

1. **Chapter 01 (Identity):** Terminal session header (`$ whoami --role="Software Architect"`), system status LED (`● STATUS: ONLINE`), and prompt cursor.
2. **Chapter 02 (Selected Work):** Structured project table with version tags (`v2.4.0`), API endpoint listings, and latency benchmarks.
3. **Chapter 03 (Digital Journal):** Monospace technical dispatch logs with git commit hashes and markdown syntax highlighting.
4. **Chapter 04 (Developer Lab):** Interactive REPL sandbox cards with live benchmark outputs.
5. **Chapter 05 (Currently Building):** Chronological git log timeline with commit SHA markers and diff statistics.
6. **Chapter 06 (Human Behind the Code):** System configuration (`~/.config`), dotfiles manifest, and PGP public key signature.
