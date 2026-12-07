# Theme Engine Specification & Architecture

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/EXPERIENCE_ARCHITECTURE.md](EXPERIENCE_ARCHITECTURE.md)  
> **Tailwind Integration:** [docs/design/system/TAILWIND_V4_INTEGRATION.md](../system/TAILWIND_V4_INTEGRATION.md)  

---

## 1. Theme Engine System Overview

The **Living Portfolio Theme Engine** is an ultra-lightweight, zero-runtime-cost client/server theming system engineered for Next.js App Router and Cloudflare Workers edge delivery.

### Core Architectural Requirements:
1. **Zero Flash of Incorrect Theme (FOUC):** Initial page loads must paint with the correct theme on the very first frame.
2. **Zero Layout Thrashing:** Theme switching must not trigger DOM unmount cascades or force layout recalculations across unchanged content.
3. **Zero Database Overhead:** Public visitor theme preferences are managed purely client-side; changing themes never queries Cloudflare D1 or consumes Worker CPU cycles.
4. **Public Edge Cache Preservation:** Content served from Cloudflare's edge cache must not be partitioned or invalidated by user theme preferences.
5. **Bidirectional WebGL Synchronization:** R3F Three.js shader uniforms smoothly morph their parameters without recreating the WebGL rendering context.

---

## 2. End-to-End Theme Engine Topology

```mermaid
sequenceDiagram
    autonumber
    participant Browser as Client Browser
    participant HTML as Root Layout Head (Inline Script)
    participant Store as Zustand Theme Store
    participant DOM as Root <html data-theme>
    participant CSS as Tailwind v4 @theme inline
    participant R3F as WebGL Theme Uniform Bridge

    Note over Browser,HTML: Page Request & Initial Paint
    Browser->>HTML: Request '/' (Edge Cached HTML)
    HTML->>HTML: Execute synchronous inline script (<2ms)
    HTML->>DOM: Read localStorage key 'lp_theme', fallback to 'obsidian'
    HTML->>DOM: Set documentElement attribute [data-theme="..."]
    Note over DOM,CSS: First Frame Paints Correct Theme (Zero FOUC)
    
    Note over Store,R3F: Interactive Theme Switch (e.g. User selects 'canvas')
    Browser->>Store: setTheme('canvas')
    Store->>DOM: setAttribute('data-theme', 'canvas')
    Store->>Browser: localStorage.setItem('lp_theme', 'canvas')
    Store->>Store: Update internal activeTheme state
    DOM->>CSS: CSS Custom Properties cascade instantly on GPU
    Store->>R3F: Dispatch theme change event with target THREE.Color tokens
    R3F->>R3F: useFrame() smoothly lerps shader uniforms over 300ms
```

---

## 3. Four Core Engine Subsystems

### Subsystem 1: The Declarative Configuration Registry
- A centralized, statically typed configuration dictionary defining the five themes.
- Stores metadata: theme identifier, display name, description, visual role assignments, layout profiles, and WebGL rendering policies.
- Statically importable on both server and client without bundle bloating.

### Subsystem 2: The Semantic CSS Token Layer
- Operates via CSS custom properties scoped to root selectors: `:root, [data-theme="obsidian"]`, `[data-theme="canvas"]`, etc.
- In Tailwind CSS v4, dynamic utility classes (`bg-surface`, `text-primary`, `border-subtle`) are resolved at runtime via `@theme inline`, automatically reflecting active CSS variables without requiring class-name swapping on DOM nodes.

### Subsystem 3: The Zustand Preference Store
- Manages transient theme selection, active transition states, and persistence synchronization.
- Decoupled from heavy UI components to prevent unnecessary re-render passes. Only components that display theme-specific controls (e.g. Theme Switcher icon, WebGL canvas) subscribe to the store; general UI components consume CSS variables directly.

### Subsystem 4: The WebGL Uniform Bridge
- Bridges DOM CSS variables with Three.js WebGL shaders.
- Listens to theme transitions and drives real-time color and parameter lerping inside the R3F animation loop.
