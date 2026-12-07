# Motion Tokens & Animation Physics Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  
> **Reduced Motion Guide:** [docs/requirements/NON_FUNCTIONAL_REQUIREMENTS.md](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)  

---

## 1. Architectural Motion Philosophy

In the **Living Portfolio**, motion is an engineering instrument, not decoration. It serves three functional purposes:
1. **Spatial Anchoring:** Reinforcing physical orientation as the user navigates between the Six Chapters and zooms into project case studies.
2. **Material Responsiveness:** Providing immediate, tactile tactile feedback upon interaction (buttons, inputs, sliders, command palette).
3. **Procedural Life:** Driving the continuous, subtle breathing and orbital rotation of the signature Polyhedral Lattice WebGL motif.

### Universal Constraint:
Animations must never impede user intent, block navigation, or induce motion sickness.

---

## 2. Motion Duration Scale (Layer 1 & Layer 2)

| Duration Token | Milliseconds | Usage Archetype |
| :--- | :--- | :--- |
| `--duration-instant` | `0ms` | Reduced motion override, instantaneous theme token swap |
| `--duration-micro` | `100ms` | Micro-interactions: button press, checkbox toggle, icon color shifts |
| `--duration-fast` | `150ms` | Tooltip appearance, hover highlight pill transitions |
| `--duration-standard`| `250ms` | Dropdown menus, modal dialog popups, tabs switching |
| `--duration-deliberate`| `400ms` | Drawer slide-outs, accordion expansions, card expand/collapse |
| `--duration-cinematic` | `650ms` | Chapter navigation scroll, WebGL camera repositioning |
| `--duration-ambient` | `3000ms`+ | Continuous procedural breathing, subtle particle drift |

---

## 3. Physical Easing Curves & Spring Physics

Motion uses physically modeled cubic-bezier curves rather than generic linear or standard CSS ease:

```css
/* Layer 1 Primitive Easings */
--ease-standard: cubic-bezier(0.2, 0.0, 0.0, 1.0);       /* Fast out, gradual rest */
--ease-out-smooth: cubic-bezier(0.16, 1, 0.3, 1);        /* Natural physical arrival */
--ease-in-out-cinematic: cubic-bezier(0.65, 0, 0.35, 1); /* Symmetrical camera zoom */
--ease-elastic: cubic-bezier(0.34, 1.56, 0.64, 1);       /* Subtle playful pop (badges) */
```

### Motion / Framer Motion Spring Parameters:
For interactive physics (e.g. Command Palette dialog, hover cards, cursor trail):

```typescript
// Gentle Interactive Spring (Command Palette / Menus)
export const springGentle = {
  type: "spring",
  stiffness: 380,
  damping: 30,
  mass: 1
};

// Snappy Responsive Spring (Buttons / Toggles)
export const springSnappy = {
  type: "spring",
  stiffness: 500,
  damping: 35,
  mass: 0.8
};

// Cinematic Floating Spring (WebGL Camera Orbit Target)
export const springCinematic = {
  type: "spring",
  stiffness: 80,
  damping: 20,
  mass: 1.2
};
```

---

## 4. Strict Reduced Motion Overrides (Accessibility Mandate)

When a user enables `@media (prefers-reduced-motion: reduce)`, the design system mandates:
1. **All CSS Durations Collapse:** `--duration-*` tokens resolve to `0ms`.
2. **Spring Physics Terminate:** `spring` configurations jump immediately to target values.
3. **WebGL Camera Stays Stationary:** WebGL background camera transitions switch to instant cross-fades; procedural rotation is paused.
4. **Parallax & Scroll-Driven Transforms Disabled:** Elements render at rest coordinates.

```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  :root {
    --duration-micro: 0ms;
    --duration-fast: 0ms;
    --duration-standard: 0ms;
    --duration-deliberate: 0ms;
    --duration-cinematic: 0ms;
  }
}
```
