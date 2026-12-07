# Six-Chapter Homepage Variations Matrix

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/EXPERIENCE_ARCHITECTURE.md](EXPERIENCE_ARCHITECTURE.md)  
> **Homepage Composition:** [docs/design/research/HOMEPAGE_COMPOSITION.md](../research/HOMEPAGE_COMPOSITION.md)  

---

## 1. Overview: The Six-Chapter Narrative Arc

The homepage is structured as an architectural journey traversing six distinct chapters:
1. **Chapter 01: Digital Identity (Hero Statement & Philosophy)**
2. **Chapter 02: Selected Work (Architectural Case Studies)**
3. **Chapter 03: Digital Journal (Technical Writing & Post-Mortems)**
4. **Chapter 04: Developer Lab (Interactive Creative Experiments)**
5. **Chapter 05: Currently Building (Live Activity & Git Telemetry)**
6. **Chapter 06: Human Behind the Code (Philosophy, Capability & Contact)**

---

## 2. Chapter Variations Matrix Across Themes

```mermaid
flowchart LR
    C1["Chapter 01<br/>Identity"] --> C2["Chapter 02<br/>Selected Work"]
    C2 --> C3["Chapter 03<br/>Journal"]
    C3 --> C4["Chapter 04<br/>Lab"]
    C4 --> C5["Chapter 05<br/>Building"]
    C5 --> C6["Chapter 06<br/>Human"]
```

### Chapter 01: Digital Identity
- **Obsidian:** Monumental `Space Grotesk` hero statement (`clamp(44px, 88px)`) centered over the illuminated 3D Polyhedral Lattice. Ambient floating navigation pill.
- **Canvas:** Asymmetric editorial masthead with `Newsreader` display headlines, volume numbers, and warm tactile paper margins.
- **Terminal:** Command console initialization (`$ whoami --verbose`), active status LED (`● ONLINE`), and monospaced career summary.
- **Blueprint:** Technical drafting title block with project reference numbers, revision stamps, and isometric wireframe projection.
- **Focus:** Crisp Swiss executive summary, core specialization tags, and immediate one-click PDF résumé download button.

### Chapter 02: Selected Work
- **Obsidian:** Asymmetric 2-column project cards with subtle top border accent beam illumination, video teasers, and tech stack chips.
- **Canvas:** Illustrated case studies formatted as architectural monographs with generous narrative introductions.
- **Terminal:** Structured tabular project index with version releases, API endpoints, and latency benchmarks.
- **Blueprint:** Modular CAD schematic blocks with interactive React Flow distributed systems topology diagrams.
- **Focus:** Clean high-density list cards highlighting problem statements, production metrics, and direct live URLs.

### Chapter 03: Digital Journal
- **Obsidian:** Dark-mode editorial preview cards with reading time meters and tag pills.
- **Canvas:** Focal centerpiece chapter. Full-width magazine spread layout with drop caps, pull quotes, and article abstracts.
- **Terminal:** Chronological technical dispatch log with git commit hashes and markdown syntax highlighting previews.
- **Blueprint:** Architectural decision records (ADRs) with technical schematic illustrations.
- **Focus:** Direct, distraction-free article directory with publication dates and estimated reading times.

### Chapter 04: Developer Lab
- **Obsidian:** Spatial canvas preview cards hosting interactive WebGL shaders and real-time audio reactive graphics.
- **Canvas:** Bookplate-framed experimental notebooks with code snippets and visual diagrams.
- **Terminal:** Interactive REPL sandbox cards with real-time benchmark readouts.
- **Blueprint:** Algorithmic flowcharts and state-machine visualizations.
- **Focus:** Concise summary of open-source libraries, npm packages, and GitHub repositories.

### Chapter 05: Currently Building
- **Obsidian:** Dynamic vertical timeline with illuminated purple node pulses representing live commits.
- **Canvas:** Thoughtful field notes timeline recording research discoveries and engineering milestones.
- **Terminal:** Live `git log --stat` feed with commit SHAs, line change deltas, and timestamp telemetry.
- **Blueprint:** Sprint milestone burndown vector and technical roadmap diagram.
- **Focus:** Clean, chronological bulleted list of active projects and upcoming releases.

### Chapter 06: Human Behind the Code
- **Obsidian:** High-contrast personal manifesto, core values, and floating contact dock.
- **Canvas:** Warm biographical narrative exploring craft, typography, reading lists, and direct correspondence form.
- **Terminal:** Developer dotfiles manifest (`~/.profile`), PGP public key, and terminal contact script.
- **Blueprint:** Comprehensive full-stack capability matrix and systems engineering philosophy.
- **Focus:** Professional summary, education, recommendations, and direct accessible email contact form.
