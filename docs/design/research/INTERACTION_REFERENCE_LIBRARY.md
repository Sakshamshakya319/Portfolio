# Interaction Reference Library & Creative Patterns — Living Portfolio

> **Status:** Verified Component & Interaction Research  
> **Source Directory:** 21st MCP & Award-Winning Interaction Benchmarks  
> **Related Document:** [Reference Library](./REFERENCE_LIBRARY.md)

---

## 1. Overview of Interaction Patterns

This library catalogs verified interactive patterns discovered through the **21st MCP** and creative engineering benchmarks. Every pattern is evaluated for its user experience impact, accessibility considerations, performance profile, and proposed customization for **Living Portfolio**:

```mermaid
flowchart LR
    Catalog["Interaction Catalog"] --> Type["Kinetic Typography & Text Reveals"]
    Catalog --> Nav["Universal Command Palette (Cmd+K)"]
    Catalog --> Toggle["Dynamic Theme Morphing Switches"]
    Catalog --> Cards["3D Elevation & Perspective Cards"]
    Catalog --> Graph["Interactive Architecture Graphs (React Flow)"]
```

---

## 2. Curated Interaction Reference Specifications

### 2.1. Kinetic Word-by-Word Text Reveal
- **Component ID:** 21st.dev ID `45143` (Minimalist Spotlight Hero) & ID `23571` (Text Reveal)
- **Source Link:** `https://21st.dev/r/themeocean/minimalist-spotlight-hero-with-kinetic-typography`
- **Interaction Characteristics:** Words animate into view with staggered blur-to-clear opacity and soft vertical translation ($Y: 12px \to 0px$), driven by Framer Motion / Motion.
- **Intended Application:** Hero headline presentation in Chapter 01 (Identity) and major section intros.
- **Accessibility Concerns:** Screen readers must read the complete text string as an accessible heading rather than reading fragmented words.
- **Performance Considerations:** Use `will-change: transform, opacity` and terminate animation states cleanly to prevent memory retention.
- **Original Modifications:** Bind the blur radius to the active theme (crisp instant reveal in Terminal/Focus; soft atmospheric blur in Obsidian).

### 2.2. Vertical Cut Clip-Path Reveal
- **Component ID:** 21st.dev ID `18595` (Vertical Cut Reveal)
- **Source Link:** `https://21st.dev/r/cnippet-dev/vertical-cut-reveal`
- **Interaction Characteristics:** Characters or lines emerge from behind a razor-thin horizontal clipping mask (`clip-path: inset(0 0 100% 0)`), evoking precision mechanical shutters.
- **Intended Application:** Case study project titles in Chapter 02 and chapter indicators (`Chapter 01 // Identity`).
- **Accessibility Concerns:** Text must remain selectable and copyable during and after animation.
- **Performance Considerations:** CSS `clip-path` is GPU-accelerated; requires minimal CPU intervention.
- **Original Modifications:** Pair the cut reveal with an architectural 1px cyan or silver baseline rule.

### 2.3. Raycast-Style Command Palette (`Cmd+K`)
- **Component ID:** 21st.dev ID `2075` (Command Palette) & ID `33510` (Command Menu)
- **Source Link:** `https://21st.dev/r/rafa-porto/command-palette`
- **Interaction Characteristics:** Global modal dialog triggered by `Cmd+K` or button click; fuzzy searches pages, projects, and actions; features an animated pixel indicator that tracks selected items.
- **Intended Application:** Global navigation, quick project search, theme switching, and introductory replay.
- **Accessibility Concerns:** Must implement strict focus traps, ARIA combobox pattern, and complete keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`).
- **Performance Considerations:** In-memory client search index; zero network calls during keystrokes.
- **Original Modifications:** Include custom action triggers for switching the 5 themes and toggling sound effects.

### 2.4. Organic Morphing Theme Switcher
- **Component ID:** 21st.dev ID `37503` (Theme Toggle) & ID `22221` (Animated Toggle)
- **Source Link:** `https://21st.dev/r/luv-jeri_c92deb60/theme-toggle`
- **Interaction Characteristics:** Controlled SVG toggle where icons morph smoothly between states with spring-physics curves.
- **Intended Application:** Navbar and mobile menu theme selector.
- **Accessibility Concerns:** Clear `aria-label` announcing the currently selected theme and available alternatives.
- **Performance Considerations:** Lightweight vector SVG morphing; zero layout thrashing.
- **Original Modifications:** Expand beyond binary light/dark into a 5-way segmented coordinate control.

### 2.5. 3D Perspective Elevation Case Study Cards
- **Component ID:** 21st.dev ID `7517` (Portfolio Gallery) & ID `46861` (Showcase)
- **Source Link:** `https://21st.dev/r/isaiahbjork/portfolio-gallery`
- **Interaction Characteristics:** Desktop hover triggers subtle 3D tilt ($rotateX$, $rotateY$) mapped to cursor offset, while lowering adjacent sibling cards to create focal depth.
- **Intended Application:** Selected Work case study cards in Chapter 02.
- **Accessibility Concerns:** Tilt effect must be suppressed on touch devices and when `prefers-reduced-motion` is active.
- **Performance Considerations:** Apply transform exclusively via CSS 3D transforms (`transform: perspective(1000px) rotateX(...)`); avoid mutating DOM dimensions.
- **Original Modifications:** Combine 3D tilt with live architectural telemetry callouts (tech stack, latency metrics).

---

## 3. Licensing and Reuse Policy

- All referenced 21st components are evaluated strictly as **architectural and visual references**.
- No third-party code packages or component dependencies will be installed directly.
- During implementation phases (Tasks 1.4+), all components will be authored cleanly as bespoke, strictly typed React components within `src/components/ui/` and `src/features/*`.

---

## 4. Related Research Documents

- [Reference Library](./REFERENCE_LIBRARY.md)
- [Design Research](./DESIGN_RESEARCH.md)
- [Technical Feasibility](./TECHNICAL_FEASIBILITY.md)
