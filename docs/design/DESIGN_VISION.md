# Design Vision — Living Portfolio

> **Brand Identity:** Always Building  
> **Design Philosophy:** Human-Crafted, Authentically Engineered, Restrained Elegance  
> **Related Document:** [Experience Overview](./EXPERIENCE_OVERVIEW.md)

---

## 1. Core Design Philosophy: "Always Building"

The portfolio landscape is saturated with homogenous, generic templates: neon gradients, meaningless floating 3D spheres, unreadable frosted glass cards, and copy-paste layout patterns. 

**Living Portfolio** rejects these clichés in favor of a **deliberate, human-engineered design language**. It reflects the workspace and mindset of a senior builder:
- **Clarity over Clutter:** Every visual accent, shader, and animation serves an informational or contextual purpose.
- **Typography as Architecture:** High-contrast, meticulously calibrated type hierarchies establish structure before decorative elements appear.
- **Tangible Depth:** Tactile surfaces, subtle light refraction, and mechanical precision replace flat cards and generic blur effects.
- **Transparency of Process:** Exposing real architectural schematics, code benchmarks, and development hurdles rather than polished marketing rhetoric.

```mermaid
flowchart TD
    Philosophy["'Always Building' Ethos"]
    Philosophy --> Craft["Human-Crafted Aesthetics"]
    Philosophy --> Restraint["Restrained Micro-Interactions"]
    Philosophy --> Systems["Unified Multi-Theme System"]
    
    Craft --> C1["Sharp typographic contrast & custom grid layout"]
    Craft --> C2["Functional schematics instead of decorative fluff"]
    Restraint --> R1["Animation triggers tied to user intent"]
    Restraint --> R2["Strict 60 FPS performance budget"]
    Systems --> S1["5 distinct themes sharing identical data"]
    Systems --> S2["Consistent visual ergonomics across all views"]
```

---

## 2. Visual Principles and Anti-Patterns

### 2.1. Principles to Uphold
1. **Dark-Mode Native Foundation:** Deep, rich background tones (slate, charcoal, obsidian) preventing eye fatigue while allowing WebGL elements and code syntax highlighting to resonate with clarity.
2. **Structural Grids & Borders:** Fine, deliberate borders (1px hairline rules) and structural bounding boxes evoking blueprints, circuit traces, and architectural schematics.
3. **Intentional Motion:** Animations communicate state transitions, spatial continuity, or technical causality. Motion never delays content access or blocks user interaction.
4. **Mechanical Sound & Tactile Feedback (Optional):** Subtle, opt-in audio micro-feedback for terminal keystrokes and theme switches, disabled by default.

### 2.2. Anti-Patterns Explicitly Prohibited
- ❌ **No Floating Generic 3D Objects:** No floating donuts, bouncy abstract shapes, or non-functional spinning cubes.
- ❌ **No Excessive Glassmorphism:** Heavy blur filters (`backdrop-blur-2xl`) with low-contrast text are banned due to mobile rendering lag and severe legibility degradation.
- ❌ **No Uncontrolled Parallax:** Sluggish multi-layer scroll hijacking that disconnects the user from physical scroll mechanics.
- ❌ **No Inaccessible Color Contrasts:** Low-contrast muted grays that fail WCAG 2.1 AA thresholds.

---

## 3. The 5 Experience Themes Design Language

| Theme | Mood & Metaphor | Typography Direction | Color Foundation | Defining Visual Element |
| :--- | :--- | :--- | :--- | :--- |
| **Obsidian** | Cinematic, atmospheric, deep space | Contemporary Geometric Sans | Void blacks, deep charcoals, refracted cold silver | Volumetric particle fields, subtle light rays |
| **Canvas** | Editorial, scholarly, print publication | Expressive Editorial Serif + Clean Sans | Warm paper off-blacks, ivory tones, ink accents | Multi-column journalistic grid, drop caps |
| **Terminal** | Cybernetic, command-line, developer workbench | Monospaced Typeface System | True black `#000`, phosphor green/amber accents | ASCII borders, blinking caret cursor, status telemetry |
| **Blueprint** | Precision engineering, architectural drafting | Technical Mono + Clean Grotesk | Drafting navy/slate, cyan/electric accents | Coordinate axes, dimension markers, isometric grids |
| **Focus** | Minimalist, high density, Swiss design | Pure Neutral Sans-Serif | High-contrast stark monochrome (black, white, gray) | Clean borders, high information density, zero WebGL |

---

## 4. Creative Development Integration

Creative elements (Three.js canvas, GLSL shaders, GSAP timelines) exist in harmony with traditional web standards:
- The WebGL canvas lives on a dedicated background or isolated stage layer (`z-index: 0`).
- HTML content remains standard, accessible, copyable DOM elements (`z-index: 10`).
- Canvas rendering throttles or suspends entirely when scrolled off-screen or when the browser tab loses focus.

---

## 5. Related Documentation

- [Experience Overview](./EXPERIENCE_OVERVIEW.md)
- [Frontend Architecture](../architecture/FRONTEND_ARCHITECTURE.md)
- [Design Vision Research (Task 1.3)](../workflows/DEVELOPMENT_ROADMAP.md#phase-1--project-foundation--design-planning)
