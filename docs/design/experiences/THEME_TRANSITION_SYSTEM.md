# Theme Transition System & Choreography

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/THEME_ENGINE_SPECIFICATION.md](THEME_ENGINE_SPECIFICATION.md)  
> **Motion Tokens:** [docs/design/system/MOTION_TOKENS.md](../system/MOTION_TOKENS.md)  

---

## 1. Transition Choreography Principles

When a visitor switches themes, the transition must feel like an intentional architectural reconfiguration — smooth, tactile, and physically grounded. It must never feel like a jarring screen flash, nor should it lock user interaction behind an agonizingly slow transition.

### Core Transition Rules:
1. **Interactive Non-Blocking:** The interface remains completely responsive during transition; the visitor can continue scrolling or clicking immediately.
2. **Single Property Authority:** Avoid animation collisions. CSS controls DOM color interpolation; Motion controls UI component transforms; React Three Fiber controls shader uniforms.
3. **Context Preservation:** Switching themes never resets scroll position, collapses an expanded case study, clears a form input, or replays the first-visit intro.
4. **Reduced-Motion Collapsible:** When `prefers-reduced-motion` is active, transition duration is $0\text{ms}$ (instant state swap).

---

## 2. Animation Authority & Layer Coordination

```mermaid
flowchart TD
    Trigger["User Selects Theme (e.g. 'terminal' to 'canvas')"]
    
    subgraph CSS_Layer["CSS Custom Properties Layer"]
        C1["DOM attribute updates: [data-theme='canvas']"]
        C2["Background & Surface Colors interpolate over 200ms"]
        C3["Borders & Text Colors transition via CSS transition"]
    end

    subgraph Motion_Layer["Framer Motion / UI Micro-Interactions"]
        M1["Theme Switcher Dock indicator slides with spring physics"]
        M2["Subtle scale pop (0.98 -> 1.0) on active selection pill"]
    end

    subgraph R3F_Layer["React Three Fiber / Shader Layer"]
        R1["Zustand bridge notifies canvas manager"]
        R2["Shader Uniforms (uBgColor, uLatticeColor, uWireWidth) lerp smoothly over 300ms"]
        R3["Lattice geometry updates wireframe width without rebuilding mesh"]
    end

    Trigger --> CSS_Layer
    Trigger --> Motion_Layer
    Trigger --> R3F_Layer
```

---

## 3. Transition Timing & Interpolation Specifications

| Surface / Property | Transition Driver | Duration | Easing Function | Visual Effect |
| :--- | :--- | :--- | :--- | :--- |
| **Page Background (`--color-bg-base`)** | CSS `transition` | `200ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Soft background wash |
| **Card Surfaces (`--color-bg-surface`)** | CSS `transition` | `180ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Subtle plane rest |
| **Borders (`--color-border-*`)** | CSS `transition` | `150ms` | `ease-out` | Hairline shift |
| **Theme Selector Indicator Pill** | Motion Spring | `~280ms` | `stiffness: 500, damping: 35` | Snappy physical slide |
| **WebGL Shader Colors (`uLatticeColor`)**| R3F `useFrame()` Lerp | `300ms` | Exponential decay lerp ($\lambda = 8.0$) | Silky color morphing |
| **Reduced Motion Preference** | CSS / R3F | **`0ms`** | `instant` | Immediate token swap |

---

## 4. Rapid Switching & Interruption Handling

Visitors frequently click through multiple themes in rapid succession to compare visual modes.

The engine handles rapid interruptions robustly:
1. **CSS Native Velocity:** Because CSS transitions run natively on the compositor thread, initiating a new transition mid-flight seamlessly reverses or redirects from the current interpolated value without snapping to black.
2. **WebGL Exponential Lerp Decay:** The R3F render loop computes:

$$\mathbf{u}_{\text{current}} \leftarrow \mathbf{u}_{\text{current}} + (\mathbf{u}_{\text{target}} - \mathbf{u}_{\text{current}}) \cdot (1.0 - e^{-\lambda \cdot \Delta t})$$

When the target changes mid-interpolation, the equation simply adopts the new target vector; there is zero frame stutter, no queue pileup, and no memory leak.
3. **Debounced Persistence:** While DOM attributes update instantaneously, writes to `localStorage` are debounced by $150\text{ms}$ to eliminate redundant disk writes during rapid cycling.
