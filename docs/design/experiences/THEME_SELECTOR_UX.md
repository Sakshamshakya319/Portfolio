# Universal Theme Selector UX & Interaction Design

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/EXPERIENCE_ARCHITECTURE.md](EXPERIENCE_ARCHITECTURE.md)  
> **Visual Concepts:** [docs/design/experiences/concepts/theme-selector/](concepts/theme-selector/)  

---

## 1. Design Vision: Beyond the Light/Dark Toggle

In conventional web apps, theme switching is reduced to a mundane binary sun/moon icon in the navigation bar. 

Because the **Living Portfolio** offers five expressive architectural experiences, the theme selector is elevated into an **interactive curator's showcase**. It allows visitors to explore the portfolio's personality, preview typographic and visual shifts, and choose the perspective that resonates with them.

---

## 2. Evaluation of Three Interaction Concepts

```mermaid
flowchart TD
    subgraph ConceptA["Concept A: Experience Gallery (Modal Showcase)"]
        CA_1["5 Visual Preview Cards"]
        CA_2["Color Palette Swatches"]
        CA_3["Typography & Identity Taglines"]
        CA_4["Best for: First-time exploratory discovery"]
    end

    subgraph ConceptB["Concept B: Experience Dock (Header Pill)"]
        CB_1["Compact Segmented Control in Navbar"]
        CB_2["5 Minimal Glyphs / Color Badges"]
        CB_3["Instant 1-Click Toggle"]
        CB_4["Best for: Frequent repeat visitors & mobile"]
    end

    subgraph ConceptC["Concept C: Command Palette (⌘K Power Launcher)"]
        CC_1["Instant Fuzzy Search ('theme canvas')"]
        CC_2["Full Keyboard Accessibility"]
        CC_3["Zero UI Clutter"]
        CC_4["Best for: Senior engineers & power users"]
    end
```

### Comparative Analysis:

| Evaluation Metric | Concept A: Experience Gallery | Concept B: Experience Dock | Concept C: Command Palette |
| :--- | :--- | :--- | :--- |
| **Visual Expressiveness** | **Highest (Full Mockup Previews)** | Moderate (Icons & Swatches) | Low (Text list) |
| **Speed of Switching** | Moderate (Opens modal, 2 clicks) | **Fastest (1 direct click)** | **Fastest for keyboard (⌘K + Enter)** |
| **Mobile Ergonomics** | Excellent (Full sheet drawer) | High (Compact row) | High (Bottom sheet search) |
| **Accessibility (WCAG 2.2)** | Full keyboard trap, ARIA dialog | ARIA radiogroup, roving tabindex | Standard `cmdk` ARIA combobox |
| **GPU / Memory Impact** | Low (Static SVG thumbnails) | Minimal (Pure CSS pills) | Zero |

---

## 3. Recommended Hybrid Multi-Point Architecture

Rather than choosing only one access pattern, the design system implements a **Cohesive Tri-Point Architecture**:

1. **Primary Access Point (Header Navigation):** The **Experience Dock**. A sleek, compact segmented pill in the sticky header showing the active theme's glyph and accent swatch, with an expansion trigger for the Experience Gallery.
2. **Exploratory Access Point:** The **Experience Gallery Modal**. Triggered by clicking the dock's preview expander or via the site footer. Displays rich, static SVG preview cards of all five themes with their respective color swatches and architectural descriptors.
3. **Power User Access Point:** The **Universal Command Palette (`⌘K`)**. Typing `theme` or `mode` lists all five options with instant keyboard activation.

---

## 4. Accessibility & Touch Interaction Standards (WCAG 2.2 AA)

- **Touch Targets:** In the Experience Dock and Gallery, all clickable targets maintain a strict **$44 \times 44\text{px}$** interactive bounding box (`min-width: 44px; min-height: 44px;`).
- **Keyboard Navigation:** The Experience Dock operates as an accessible `radiogroup`:
  - `ArrowLeft` / `ArrowRight` (or `ArrowUp` / `ArrowDown`) traverses between themes.
  - `Space` or `Enter` selects and activates the focused theme.
  - `Tab` navigates cleanly out of the group.
- **Focus Rings:** High-contrast $2\text{px}$ outline offset by $2\text{px}$ (`outline: 2px solid var(--color-border-focus); outline-offset: 2px;`).
- **Screen Reader Announcements:** Upon selection, an `aria-live="polite"` region quietly announces: *"Switched to [Theme Name] experience"*.
