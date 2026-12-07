# Experience Architecture & Multi-Theme Strategy

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/INDEX.md](../../INDEX.md) | [docs/design/DESIGN_VISION.md](../DESIGN_VISION.md)  
> **Design System Master:** [docs/design/system/DESIGN_SYSTEM.md](../system/DESIGN_SYSTEM.md)  

---

## 1. Executive Summary & Architectural Philosophy

The **Living Portfolio Experience Architecture** establishes the foundation for five distinct visual experience modes within a single edge-native Next.js application.

A common pitfall in multi-theme web applications is treating themes as superficial color inversions — merely flipping dark backgrounds to white. In **Living Portfolio**, the five themes (**Obsidian**, **Canvas**, **Terminal**, **Blueprint**, **Focus**) represent **five intentional experiential lenses** through which the visitor perceives the same software architect, writer, and creative engineer.

These experiences differ structurally in:
- **Visual Hierarchy & Density:** Cinematic spaciousness vs. editorial balance vs. dense monospace telemetry vs. technical CAD blueprints vs. distraction-free minimalism.
- **Typographic Voice:** Display Grotesque dominance vs. warm literary serif reading vs. monospace programmer density vs. high-contrast neutral Swiss typography.
- **Composition & Layout:** Asymmetric chapter shifts vs. multi-column journalistic articles vs. command prompts vs. orthographic grids vs. clean linear Swiss resumes.
- **WebGL Procedural Interplay:** Spatial illuminated lattice sculpture vs. ink-like printed geometry vs. coordinate point clouds vs. precision technical wireframes vs. zero-overhead static SVG.
- **Interaction & Motion:** Cinematic scroll choreography vs. gentle editorial crossfades vs. snappy terminal status transitions vs. line-drawing schematics vs. instant native response.

---

## 2. Shared Identity Invariants vs. Theme Variations

To preserve architectural integrity, search engine indexing, and content accessibility, the five themes are strictly bounded by **Core Invariants**:

```
+-----------------------------------------------------------------------------------+
|  SHARED IDENTITY INVARIANTS (100% Identical Across All 5 Themes)                  |
|  • Single Database Source of Truth (D1 / Drizzle ORM)                             |
|  • Identical Project Information, GitHub URLs, Case Study Text & Live Demo Links  |
|  • Identical Journal Articles, AST Content (Tiptap), Footnotes & Technical Posts  |
|  • Identical Developer Lab Sandbox Experiments & Performance Metrics             |
|  • Identical Application Route Trees (/work, /blog, /lab, /about, /resume, etc.)  |
|  • Identical Canonical URLs (Zero theme-based route fragmentation or duplicate SEO)|
|  • Identical Full-Stack Business Logic, Form Actions & Edge API Handlers          |
|  • Identical Accessibility Semantics (HTML landmarks, ARIA roles, Tab Orders)     |
+-----------------------------------------------------------------------------------+
                                          |
                                          v
+-----------------------------------------------------------------------------------+
|  THEME-MODULATED PRESENTATION (Controlled via CSS Custom Properties & State)      |
|  • Typography Family Roles (Display, Sans, Serif, Mono assignments)               |
|  • Color Palettes & Surface Fills (OKLCH tokens, dark-mode native, paper ivory)  |
|  • WebGL Shader Uniforms (Background color, lattice wireframe, particle density)  |
|  • Corner Radii & Border Widths (Razor-sharp 0px vs. measured 4px/6px)            |
|  • Elevation Physics (Border-first lightness stepping vs. hard drafting drop)     |
|  • Motion Curves & Durations (Cinematic easing vs. snappy spring physics)         |
|  • Homepage Chapter Spatial Layouts (Cinematic stage vs. publication vs. console)|
+-----------------------------------------------------------------------------------+
```

---

## 3. The Three Independent Preference Layers

Theme selection does not exist in a vacuum. A visitor's experience is determined by the intersection of three orthogonal, non-interfering preference layers:

```mermaid
flowchart TD
    subgraph Layer1["Layer 1: Experience Selection (User Intent)"]
        T1["Obsidian (Default)"]
        T2["Canvas"]
        T3["Terminal"]
        T4["Blueprint"]
        T5["Focus"]
    end

    subgraph Layer2["Layer 2: Motion Policy (System / Accessibility)"]
        M1["Enhanced Motion (Smooth, Cinematic, Lerp Camera)"]
        M2["Reduced Motion (@media prefers-reduced-motion: 0ms, instant crossfade)"]
    end

    subgraph Layer3["Layer 3: Device Capability (Hardware Tiering)"]
        H1["Tier 1: High Capability (Dedicated GPU, full R3F canvas, 60+ FPS)"]
        H2["Tier 2: Constrained Capability (Integrated GPU/Mobile, 50% particles, DPR cap 1.5)"]
        H3["Tier 3: Static Fallback (Software WebGL / Low Memory: Unmounted canvas, SVG motif)"]
    end

    Layer1 --> Matrix["Dynamic Rendering Policy Matrix"]
    Layer2 --> Matrix
    Layer3 --> Matrix
    Matrix --> Output["Final Rendered Client Output"]
```

### Layer Interaction Guarantees:
1. **Focus Absolute Override:** If `theme === 'focus'`, decorative WebGL is **always completely unmounted**, regardless of whether the device is a top-tier workstation.
2. **Reduced Motion Inclusivity:** If a visitor prefers `obsidian` but enables `prefers-reduced-motion`, they receive Obsidian's deep void colors, silver typography, and electric violet accents, but the WebGL camera is stationary, rotations are paused, and all CSS transitions are instant ($0\text{ms}$). They are never forced into Focus mode simply because they need reduced motion.
3. **Hardware Graceful Degradation:** If an older mobile phone selects `blueprint`, the system serves the Blueprint theme with an optimized lightweight 2D static SVG schematic or reduced-particle WebGL canvas, preserving smooth scrolling without crashing browser memory.

---

## 4. Architectural Relationship to Task 1.4 Tokens

The Experience Architecture directly inherits the **Three-Layer Design Token Model** established in Task 1.4:
- All themes consume the standardized Layer 2 Semantic Tokens (`--color-bg-base`, `--color-text-primary`, `--color-accent-primary`, etc.).
- No theme writes custom one-off hex values inside component templates.
- Changing themes simply rebinds the root `[data-theme="..."]` custom properties, enabling instantaneous styling updates across React Server Components without HTML duplication or client re-rendering cascades.
