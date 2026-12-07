# GLSL and Shader Uniform Architecture

## Shader organization

Keep vertex and fragment responsibilities explicit: vertex stages transform stable attributes from semantic state and bounded time; fragment stages shape edges, particles, and restrained emissive accents. Prefer a small number of understandable shader variants with compile-time quality defines only when the bundle/compiler strategy is verified. Keep source strings or modules typed and local; do not let CMS entries submit arbitrary GLSL. Compilation errors must trigger the static fallback and a diagnostic event, never a blank page.

Target Three.js WebGLRenderer/WebGL2. ShaderMaterial output conversion is explicit: Three.js documentation says custom ShaderMaterial/RawShaderMaterial must implement output color conversion; use the supported Three.js shader chunk/path for the selected version or a verified equivalent. Avoid copying legacy GLSL snippets without version and precision review. Do not introduce build configuration in this task.

## Uniform contract

Stable, typed, low-frequency interface: `uTime` (bounded scene-local seconds), `uDelta` (clamped seconds), `uProgress` (0..1), `uState` (stable enum/index), `uTheme` (stable profile index), `uQuality` (A/B/C profile), `uReducedMotion` (boolean/0-or-1), `uPointer` (normalized bounded x/y + active flag), `uViewport` (drawing-buffer dimensions), and explicitly named linear-space colors. No arbitrary dynamic keys. Update a uniform only when its source changes; avoid React rerenders for frame values.

```mermaid
flowchart LR
  ThemeTokens[Resolved theme tokens] --> Bridge[Validated profile bridge]
  ScenePolicy[Theme/state/quality/access preferences] --> Bridge
  Pointer[Normalized pointer input] --> Bridge
  Clock[One scene clock] --> Bridge
  Bridge --> Contract[Typed uniform contract]
  Contract --> VS[Vertex shader]
  Contract --> FS[Fragment shader]
  VS --> Color[Linear working color]
  FS --> Color
  Color --> Output[Single renderer output transform to sRGB]
```

Uniform values must be clamped and finite; theme profile changes are atomic snapshots to avoid a frame combining old and new theme fields. Pointer is neutralized when inactive. `uTime` stops or advances only under the current scene's motion policy.

## Compilation and error contracts

Development records shader compile/link failure with scene/profile identifiers and redacted source context where useful. Production exposes no raw shader error text to visitors; it renders the fallback and emits only safe diagnostics. Test shader compilation on supported browser/GPU matrix after implementation. Do not claim compile success in this architecture task.

