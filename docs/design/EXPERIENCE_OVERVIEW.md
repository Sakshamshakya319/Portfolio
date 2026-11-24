# Experience Overview & Interactive Narrative — Living Portfolio

> **Brand Identity:** Always Building  
> **Subsystem:** Creative Experiences, Themes & Interactive Storytelling  
> **Related Document:** [Design Vision](./DESIGN_VISION.md)

---

## 1. Overview of Interactive Experiences

The Living Portfolio integrates two primary creative interaction vectors:
1. **The Signature Opening Journey:** *"From Thought to Creation"* — An introductory narrative that sets the philosophical tone of the portfolio.
2. **The 5-Theme Engine:** A dynamic client-side visual transformation system allowing visitors to experience the portfolio through different creative lenses.

---

## 2. "From Thought to Creation" Signature Experience

```mermaid
stateDiagram-v2
    [*] --> CheckVisit: Visitor Lands on Homepage
    CheckVisit --> DirectVisit: Direct link / Deep link / Repeated visit
    CheckVisit --> ReducedMotionCheck: First visit to Root '/'
    ReducedMotionCheck --> InstantFallback: prefers-reduced-motion active
    ReducedMotionCheck --> Stage1_Imagine: Motion allowed
    
    Stage1_Imagine --> Stage2_Explore: Particle coalescence
    Stage2_Explore --> Stage3_Build: Wireframe & geometry synthesis
    Stage3_Build --> Stage4_Evolve: Shading & lighting compilation
    Stage4_Evolve --> Stage5_AlwaysBuilding: Crystallization
    Stage5_AlwaysBuilding --> PortfolioActive: Seamless camera transition to UI
    
    Stage1_Imagine --> PortfolioActive: Skip Triggered (Anytime)
    Stage2_Explore --> PortfolioActive: Skip Triggered (Anytime)
    Stage3_Build --> PortfolioActive: Skip Triggered (Anytime)
    Stage4_Evolve --> PortfolioActive: Skip Triggered (Anytime)
    
    DirectVisit --> PortfolioActive
    InstantFallback --> PortfolioActive
```

### 2.1. Sequence Storyboard Breakdown
1. **Stage 1 — Imagine:** Subtle point-light in dark void. Floating dust particles respond to cursor movements, symbolizing raw conceptual ideas.
2. **Stage 2 — Explore:** Particles align into dynamic vector coordinate grids and structural schematics, representing architectural deconstruction and planning.
3. **Stage 3 — Build:** Wireframes assemble into geometric forms with simulated code streams and shader compilation flashes, representing actual software development.
4. **Stage 4 — Evolve:** Mathematical procedural textures refine and smooth the models; real-time lighting calculations represent optimization and benchmarking.
5. **Stage 5 — Always Building:** The 3D scene resolves into the primary brand mark, dissolving smoothly into the interactive portfolio header as page content animates into place.

### 2.2. Visitor Control and Ergonomics
- **Persistence Mechanism:** A client cookie or `localStorage` key (`lp_intro_seen=true`) records completed views. Subsequent visits automatically skip the intro.
- **Bypass Guarantees:** Landing directly on `/work/*`, `/blog/*`, `/lab/*`, `/about`, or `/resume` completely suppresses the intro sequence.
- **Replay Capability:** A "Replay Experience" action is permanently available in the site footer and Command Palette (`Cmd+K`).

---

## 3. Theme Engine Architecture

```mermaid
flowchart TD
    UserSelection["User Selects Theme (Cmd+K / Switcher)"] --> CookieStore["Set Cookie: lp_theme"]
    CookieStore --> DOMUpdate["Update HTML attribute: data-theme='...'"]
    DOMUpdate --> CSSVars["CSS Variables Switch Instantly"]
    CSSVars --> UIComponents["Tailwind Components Adapt"]
    CSSVars --> WebGLBridge["Zustand Bridge Updates WebGL Scene Uniforms"]
```

### 3.1. Theme Mechanics
- **Zero Page Reload:** Theme switching operates purely through client-side state manipulation without triggering server requests or page refreshes.
- **CSS Custom Properties:** All color palettes, border radiuses, typography families, and shadow definitions are declared as CSS custom properties under `[data-theme="obsidian"]`, `[data-theme="canvas"]`, etc.
- **WebGL Shader Synchronization:** A lightweight Zustand store (`themeStore`) communicates active palette values to active Three.js shader uniforms, ensuring 3D scenes adapt their lighting, particle colors, and background clear colors dynamically.

---

## 4. Device Tiering & Fallback Architecture

To ensure fluid performance across all hardware:

```text
+--------------------------------------------------------------------------+
| Device Capability Assessment                                            |
| Detect WebGL2 support, device memory, hardware concurrency & GPU vendor  |
+--------------------------------------------------------------------------+
       |                                |                               |
       v                                v                               v
+---------------+              +-----------------+             +------------------+
| Tier 1: High  |              | Tier 2: Mid     |             | Tier 3: Low /    |
| Dedicated GPU |              | Mobile / iGPU   |             | Reduced Motion   |
+---------------+              +-----------------+             +------------------+
| • Full R3F    |              | • 50% particles |             | • No WebGL       |
| • GLSL Bloom  |              | • Simplified    |             | • Static SVG     |
| • 60 FPS      |              |   shaders       |             | • Instantaneous  |
| • Lenis Scroll|              | • Native scroll |             |   transitions    |
+---------------+              +-----------------+             +------------------+
```

---

## 5. Related Documentation

- [Design Vision](./DESIGN_VISION.md)
- [Frontend Architecture](../architecture/FRONTEND_ARCHITECTURE.md)
- [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
