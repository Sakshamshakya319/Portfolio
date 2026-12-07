# Theme Layout Variations Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/EXPERIENCE_ARCHITECTURE.md](EXPERIENCE_ARCHITECTURE.md)  
> **Spacing & Layout:** [docs/design/system/SPACING_AND_LAYOUT.md](../system/SPACING_AND_LAYOUT.md)  

---

## 1. Spatial Layout Philosophy

Each of the five themes expresses a distinct spatial personality:

1. **Obsidian (Expansive & Cinematic):** Utilizes generous negative space, asymmetrical offsets, monumental display typography, and a central WebGL focal plane.
2. **Canvas (Editorial & Scholarly):** Employs multi-column journalistic margins, publication headers, asymmetrical pull-quote offsets, and comfortable reading measures ($65\text{ch}$).
3. **Terminal (High-Density Monospace):** Organizes content into dense structured telemetry grids, collapsible command logs, horizontal status bars, and compact metadata lists.
4. **Blueprint (Technical CAD Schematic):** Uses precise orthographic bounding boxes, coordinate axes lines, modular diagram containers, and dimension annotation columns.
5. **Focus (Linear Minimalist Swiss):** Eliminates decorative gridlines, banners, and 3D canvases in favor of a clean, uninterrupted, recruiter-optimized single-column narrative.

---

## 2. Layout Profile Specifications

| Profile Attribute | Obsidian | Canvas | Terminal | Blueprint | Focus |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Density Class** | `expansive` | `editorial` | `dense` | `schematic` | `compact` |
| **Primary Container** | `--container-cinematic` (1600px) | `--container-editorial` (720px) | `--container-standard` (1200px) | `--container-standard` (1200px) | `--container-case-study` (1000px) |
| **Base Section Gap** | `96px` (`--space-24`) | `64px` (`--space-16`) | `32px` (`--space-8`) | `48px` (`--space-12`) | `40px` (`--space-10`) |
| **Grid Alignment** | Asymmetric Fluid | Asymmetric Journalistic | Rigid Monospace Tabular | Modular Orthographic Grid | Linear Centered Column |
| **Page Margin (Gutter)**| `clamp(1.5rem, 4vw, 4rem)` | `clamp(1.0rem, 3vw, 3rem)` | `16px` fixed gutter | `24px` grid gutter | `clamp(1.0rem, 2.5vw, 2.5rem)` |
| **Structural Borders** | Subtle hairlines | Warm paper borders | ASCII-inspired 1px rules | Technical CAD cyan rules | Minimal structural rules |

---

## 3. Responsive Layout Adaptation on Mobile (<640px)

- **Obsidian Mobile:** WebGL canvas shifts from interactive background to an atmospheric subtle top-stage glow; typography clamps from $88\text{px}$ to $44\text{px}$; chapter cards stack into a clean single column.
- **Canvas Mobile:** Multi-column editorial sidebars collapse into sequential footnotes; reading measure takes full mobile width with $16\text{px}$ side margins.
- **Terminal Mobile:** Dense horizontal telemetry rows wrap into clean key-value stacks; code listings maintain controlled horizontal scrolling without breaking page width.
- **Blueprint Mobile:** Complex multi-node architecture diagrams offer an accessible pan/zoom viewport alongside an alternative sequential textual breakdown.
- **Focus Mobile:** Linear layout flows naturally with zero reflow penalties, offering instant scanability for mobile recruiters.
