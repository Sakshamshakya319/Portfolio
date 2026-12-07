# WebGL Theme Integration & Rendering Policy

> **Task 1.9 architecture clarification (2026-11-29):** This earlier Task 1.5 table is a conceptual design proposal, not an implemented or measured device policy. Particle counts, line widths, exact colors, and camera settings are candidates that require profiling and token review. A persistent canvas across all animated themes/routes is not the Task 1.9 route policy: the proposed owner is a single homepage/intro canvas, while other routes have no ambient canvas and Lab/Journal scenes are explicit and route-scoped. The Focus fallback remains static; GPU utilization cannot be guaranteed as a numeric zero by this document. See [Task 1.9 rendering architecture](../rendering/CREATIVE_RENDERING_ARCHITECTURE.md), [canvas policy](../rendering/WEBGL_CANVAS_ARCHITECTURE.md), and proposed [ADR-009](../../architecture/ARCHITECTURE_DECISIONS.md#adr-009-route-scoped-rendering-and-animation-ownership).

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/EXPERIENCE_ARCHITECTURE.md](EXPERIENCE_ARCHITECTURE.md)  
> **WebGL Tokens:** [docs/design/system/WEBGL_DESIGN_TOKENS.md](../system/WEBGL_DESIGN_TOKENS.md)  

---

## 1. WebGL Rendering Policy Matrix

| Policy Dimension | Obsidian | Canvas | Terminal | Blueprint | Focus |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Canvas Mount Status** | **Mounted & Active** | **Mounted & Active** | **Mounted & Active** | **Mounted & Active** | **100% UNMOUNTED** |
| **Signature Motif Representation**| Illuminated spatial sculpture | Ink-inspired drafting geometry | Structured coordinate particles | Precision CAD wireframe | Lightweight static 2D SVG |
| **Background Clear Color** | `#070709` | `#FBF9F5` | `#000000` | `#0A1120` | Transparent / Disabled |
| **Wireframe Color** | `#6366f1` (Electric Indigo)| `#a73a00` (Terracotta) | `#F59E0B` (Amber) | `#06B6D4` (Drafting Cyan)| None |
| **Particle Emissive Color** | `#c7d2fe` (Soft Indigo) | `#3E3932` (Charcoal Dust)| `#34D399` (CRT Green) | `#FDE047` (Yellow Marker)| None |
| **Wireframe Line Width** | `1.5px` | `1.0px` | `1.0px` | `1.25px` | N/A |
| **Particle Count (Tier 1)** | `600` | `300` | `400` | `800` | `0` |
| **Particle Count (Tier 2/Mobile)**| `300` | `150` | `200` | `400` | `0` |
| **Camera Projection** | Perspective (FOV 45°) | Perspective (FOV 35°) | Orthographic (Diagnostic)| Isometric Perspective | None |
| **Orbit Lerp / Mouse Follow** | Smooth exponential follow | Minimal peaceful drift | Stepped digital tracking | Constrained CAD pan | Disabled |
| **Reduced Motion Behavior** | Rotation speed = 0.0 | Rotation speed = 0.0 | Rotation speed = 0.0 | Rotation speed = 0.0 | Static SVG |

---

## 2. Dynamic Uniform Lerping Architecture (Zero Context Loss)

A common performance pitfall is unmounting and recreating the WebGL canvas whenever the user changes themes. Recreating a WebGL rendering context causes expensive GPU shader re-compilation, texture re-uploads, and visible white flashes.

The **Living Portfolio WebGL Bridge** uses **Uniform Mutation with Exponential Lerp**:
1. **Persistent Three.js Context:** For animated themes (Obsidian, Canvas, Terminal, Blueprint), the `<canvas>` stays mounted.
2. **Three.Color Conversion:** CSS custom properties (`--webgl-bg-color`, `--webgl-lattice-wire`) are parsed into `THREE.Color` objects using standard sRGB color space mappings.
3. **Smooth Frame Lerping:** The R3F `useFrame()` render loop continuously updates active uniforms towards target uniforms:

```typescript
// Inside R3F useFrame() render loop
useFrame((state, delta) => {
  if (!uniformsRef.current) return;
  const lerpAlpha = 1.0 - Math.exp(-8.0 * delta); // ~300ms smooth transition
  
  // Smoothly blend clear color and wireframe color
  uniformsRef.current.uLatticeColor.lerp(targetUniforms.uLatticeColor, lerpAlpha);
  uniformsRef.current.uNodeColor.lerp(targetUniforms.uNodeColor, lerpAlpha);
  uniformsRef.current.uParticleColor.lerp(targetUniforms.uParticleColor, lerpAlpha);
  uniformsRef.current.uWireWidth += (targetUniforms.uWireWidth - uniformsRef.current.uWireWidth) * lerpAlpha;
});
```

---

## 3. Focus Theme Unmounting & Resource Teardown

When switching to the **Focus** theme:
1. The R3F render loop is immediately terminated (`gl.setAnimationLoop(null)`).
2. Geometries and materials are disposed of cleanly (`geometry.dispose()`, `material.dispose()`).
3. The `<canvas>` DOM node is completely unmounted.
4. The static 2D vector SVG (`/concepts/focus/motif-static.svg`) is rendered in its place.
5. GPU utilization drops to **$0.0\%$**.
