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

The detailed Task 1.6 behavior, storyboard, timeline, persistence, accessibility, fallback and implementation contracts live in [`intro/`](intro/INTRODUCTION_VISION.md). The introduction is a documentation-only design at this stage; no runtime sequence is implemented.

```mermaid
stateDiagram-v2
    [*] --> CheckVisit: Visitor Lands on Homepage
    CheckVisit --> DirectVisit: Direct link / Deep link / Repeated visit
    CheckVisit --> ReducedMotionCheck: First visit to Root '/'
    ReducedMotionCheck --> InstantFallback: prefers-reduced-motion or Focus theme
    ReducedMotionCheck --> Stage1_Imagine: Motion allowed and graphics ready
    ReducedMotionCheck --> InstantFallback: Graphics not ready by 350ms
    
    Stage1_Imagine --> Stage2_Explore: Particle coalescence
    Stage2_Explore --> Stage3_Build: Wireframe & geometry synthesis
    Stage3_Build --> Stage4_Evolve: Shading & lighting compilation
    Stage4_Evolve --> Stage5_AlwaysBuilding: Crystallization
    Stage5_AlwaysBuilding --> PortfolioActive: Seamless camera transition to UI
    
    Stage1_Imagine --> PortfolioActive: Skip Triggered (Anytime)
    Stage2_Explore --> PortfolioActive: Skip Triggered (Anytime)
    Stage3_Build --> PortfolioActive: Skip Triggered (Anytime)
    Stage4_Evolve --> PortfolioActive: Skip Triggered (Anytime)
    Stage5_AlwaysBuilding --> PortfolioActive: Skip Triggered (Anytime)
    
    DirectVisit --> PortfolioActive
    InstantFallback --> PortfolioActive
```

### 2.1. Sequence Storyboard Breakdown
The five narrative beats are **Imagine → Explore → Build → Evolve → Always Building**. A solitary point becomes a sparse coordinate network, a fixed-topology lattice, and a refined but stable signature mark. The approved design avoids cursor-dependent interaction, simulated code streams, and required shader effects. The proposed enhanced sequence targets 4.5 seconds with a 5-second hard maximum; it switches to a static treatment if graphics are not ready within 350 ms. See [`intro/CINEMATIC_STORYBOARD.md`](intro/CINEMATIC_STORYBOARD.md) and [`intro/MASTER_ANIMATION_TIMELINE.md`](intro/MASTER_ANIMATION_TIMELINE.md).

### 2.2. Visitor Control and Ergonomics
- **Persistence Mechanism:** A minimal, versioned local preference records the last intro version completed or intentionally skipped. Theme remains separately owned by the Task 1.5 theme preference. Storage failure never blocks content.
- **Bypass Guarantees:** Only an eligible first visit to `/` can auto-play. Returning visits, deep links, administrative routes, reduced-motion preference, and Focus theme bypass it. Deep links preserve their requested URL.
- **Replay Capability:** The design proposes “Replay introduction” in Experience settings and the Universal Command Palette. It preserves theme and application state and never silently redirects visitors from another route.
- **Access and fallback:** Skip is visible before graphics preparation; static SVG/CSS and direct content are available when WebGL is unavailable or slow.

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

> **Responsive extension:** Task 1.8 separates viewport, input, accessibility preferences, graphics capability, and network into independent inputs. Its policy supersedes any implication here that device class or viewport alone determines graphics tier. See [Device and Capability Policy](responsive/DEVICE_CAPABILITY_POLICY.md) and [Introduction Responsive Strategy](responsive/INTRO_RESPONSIVE_STRATEGY.md).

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
