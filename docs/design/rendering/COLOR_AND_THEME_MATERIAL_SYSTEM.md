# Color Management and Theme Material System

## Color pipeline

Existing design tokens are the theme source of truth. CSS/theme values (including documented OKLCH tokens) are resolved to a canonical sRGB color at the bridge boundary, converted exactly once into Three.js' Linear-sRGB working space for material/shader lighting, then transformed once to the renderer display output (sRGB). Never interpolate raw OKLCH strings in GLSL or feed already-linear values through an sRGB conversion again. Explicitly mark color textures as sRGB and data textures as no-color-space. If postprocessing is adopted, include exactly one output/tone/color transform at the final stage.

The Three.js color manual states that material/light/shader colors use Linear-sRGB and that custom shader materials must supply output conversion. Validate theme samples visually and numerically after implementation; Task 1.4 color tokens and Task 1.8 contrast notes remain authoritative for CSS content.

## Material profiles

| Theme | Graphics treatment | Motion/quality posture |
| --- | --- | --- |
| Obsidian | Dark neutral, crisp silver structure, controlled signature accent | Ambient identity scene may run if policy allows |
| Canvas | Warm paper-like neutral, ink structure, restrained warm highlights | Lower contrast glare; calm state transitions |
| Terminal | Near-black base, phosphor/monochrome accents, restrained scanline only if justified | Technical state; no perpetual flashing |
| Blueprint | Blueprint ground, technical lines, measured cyan/blue accents | Schematic state; motion remains subordinate to labels |
| Focus | No decorative WebGL; CSS/SVG static motif only when useful | No decorative animation initialization |

Theme switch sends a complete profile snapshot to the scene bridge and interpolates only approved material fields. It must not remount the canvas. If the canvas is not mounted, store only the selected profile ID and apply it at future mount. Rapid switches cancel/rebase to the newest target. Theme identity stays distinct; shared geometry and content remain stable.

```mermaid
sequenceDiagram
  participant UI as Theme selector
  participant Store as Theme preference
  participant Bridge as Scene profile bridge
  participant Mat as Material/uniform owner
  UI->>Store: select theme ID
  Store->>Bridge: atomic validated profile
  Bridge->>Mat: cancel old tween; apply latest target
  Mat-->>Bridge: transition completed or snapped
  Bridge-->>UI: content remains interactive
```

