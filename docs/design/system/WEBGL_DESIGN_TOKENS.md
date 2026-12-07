# WebGL Design Tokens & Shader Theme Bridge Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  
> **Creative Motif:** [docs/design/research/CREATIVE_DIRECTION_PROPOSAL.md](../research/CREATIVE_DIRECTION_PROPOSAL.md)  

---

## 1. Role of WebGL in the Architectural Archive

The signature visual motif of the **Living Portfolio** is the **Evolving Polyhedral Lattice** — a real-time, interactive 3D geometric structure rendered via Three.js and React Three Fiber (R3F) in the background canvas.

The WebGL scene is not a disconnected background video or canvas toy; it is an architectural participant in the user experience:
- It responds to scroll progress as the user traverses the Six Chapters.
- Its nodes represent portfolio projects, research essays, and developer experiments.
- Its color palette, wireframe thickness, and emissive particles dynamically morph when the user switches between the Five Themes.

---

## 2. WebGL Design Token Definitions

WebGL shaders cannot directly parse CSS custom properties. Therefore, the design system defines a formal schema of **WebGL Design Tokens** exposed via CSS custom properties and parsed into Three.js uniforms:

| WebGL Token Name | CSS Custom Property | Default (Obsidian) | Terminal Theme | Blueprint Theme | Canvas Theme |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Scene Clear Color** | `--webgl-bg-color` | `#070709` | `#000000` | `#0A1120` | `#FBF9F5` |
| **Lattice Wireframe Color**| `--webgl-lattice-wire`| `#6366f1` | `#F59E0B` | `#06B6D4` | `#a73a00` |
| **Lattice Node Color** | `--webgl-lattice-node`| `#818cf8` | `#FBBF24` | `#38BDF8` | `#c84c0c` |
| **Particle Emissive Color**| `--webgl-particle-color`| `#c7d2fe` | `#34D399` | `#FDE047` | `#3E3932` |
| **Wireframe Line Width** | `--webgl-wire-width` | `1.5px` | `1.0px` | `1.25px` | `1.0px` |
| **Lattice Opacity** | `--webgl-lattice-opacity`| `0.85` | `0.95` | `0.90` | `0.70` |
| **Particle Count** | `--webgl-particle-count`| `600` | `400` | `800` | `300` |
| **Ambient Light Intensity**| `--webgl-light-ambient` | `0.4` | `0.2` | `0.5` | `0.8` |
| **Key Light Intensity** | `--webgl-light-key` | `1.2` | `0.8` | `1.4` | `1.0` |

---

## 3. The CSS-to-Shader Uniform Bridge Contract

To synchronize the 3D scene with the active CSS theme without triggering canvas context loss or re-instantiating WebGL meshes, the design system specifies the **Uniform Bridge Contract**:

```typescript
// WebGL Theme Bridge Interface Contract
export interface WebGLThemeUniforms {
  uBgColor: THREE.Color;
  uLatticeColor: THREE.Color;
  uNodeColor: THREE.Color;
  uParticleColor: THREE.Color;
  uWireWidth: number;
  uOpacity: number;
  uLightAmbient: number;
  uLightKey: number;
}
```

### Transition Interpolation Standard:
When `data-theme` changes:
1. The Zustand theme store reads computed styles from `getComputedStyle(document.documentElement)`.
2. Target values are assigned to a target uniforms object.
3. In the R3F `useFrame()` render loop, active uniforms smoothly interpolate towards target values using exponential decay lerp:

$$\mathbf{u}_{\text{active}} = \text{lerp}(\mathbf{u}_{\text{active}}, \mathbf{u}_{\text{target}}, 1.0 - e^{-\lambda \cdot \Delta t})$$

where $\lambda \approx 8.0$ ($~300\text{ms}$ visual transition time). This guarantees silky color morphing between themes without visual hitches.

---

## 4. Performance & Low-Power Fallback Rules

- **Focus Theme Override:** When `data-theme="focus"` is active, the entire R3F canvas is cleanly unmounted or deactivated (`gl.setAnimationLoop(null)`), reducing GPU utilization to $0\%$.
- **Mobile Hardware Scaler:** On mobile viewports ($< 768\text{px}$) or low-memory hardware, particle count drops by $50\%$ and pixel ratio is capped at `1.5` (`Math.min(window.devicePixelRatio, 1.5)`).
- **Reduced Motion:** When `prefers-reduced-motion` is detected, rotation velocity is locked to `0.0`.
