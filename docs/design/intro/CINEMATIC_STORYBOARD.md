# Cinematic Storyboard

> All scenes are conceptual; see original SVG boards in [`storyboard/`](storyboard/). Artwork is not a product screenshot.

## Shared stage

The page content and navigation exist underneath a full-viewport visual layer. The layer uses the active theme's semantic tokens, not hard-coded per-component color logic. Text is left-aligned on desktop and composed as a clear upper/lower pair on mobile, leaving a safe central field for the motif. The motif never covers Skip or the homepage's primary content after transition.

## Frames

| ID / time | Purpose and copy | Background, geometry, particles | Camera, material, light | Desktop / mobile composition | Transition, reduced-motion and static equivalent |
| --- | --- | --- | --- | --- | --- |
| 00 · Origin / 0.00–0.35 | Establish a point of possibility; no required reading. | Theme canvas; one small core point, faint halo, no particle cloud. | Centered orthographic-like framing; matte point with restrained emissive edge. | Center / slightly above center; mobile scales mark to safe width. | Point resolves into Scene 01. Reduced motion: show one still point or go directly to hero. SVG: circle plus two fine rings. |
| 01 · Imagine / 0.35–1.15 | “Imagine.” / “Everything begins with a thought.” | Quiet field; central origin point and a few drifting marks. | Camera fixed; one soft light; no cursor dependency. | Text in left third, point right of center / text above a compact point. | Point emits a small number of marks. Reduced: final still. SVG: point with sparse orbit marks. |
| 02 · Explore / 1.15–1.95 | “Explore.” / “Curiosity connects possibilities.” | Marks expand into coordinate relationships, not a star field. | Gentle parallax only; fine line material; light reveals selected links. | Offset coordinate frame behind text / cropped schematic with larger marks and no tiny labels. | Nodes find stable positions. Reduced: pre-drawn connected diagram. SVG: six nodes and sparse links. |
| 03 · Build / 1.95–2.90 | “Build.” / “Ideas become something real.” | Edges construct a consistent lattice topology; no simulated code stream. | Camera eases toward the structure; crisp wire material and controlled core light. | Lattice occupies right half / lattice centered below copy, fewer edges. | Progressive edge reveal settles into topology. Reduced: complete static lattice. SVG: partial-to-complete wireframe panel. |
| 04 · Evolve / 2.90–3.75 | “Evolve.” / “Creation is never truly finished.” | Same lattice gains a surface/light interpretation; one measured transformation. | Small camera orbit, then settle; material interpolation and one key light. | Form enlarges without competing with copy / reduced detail, no clipped points. | Crossfade representations if topology differs. Reduced: final still with no pulse. SVG: line and shaded-face variants. |
| 05 · Always Building / 3.75–4.15 | “Always Building.” / “A living archive of engineering, creativity and curiosity.” | Recognizable signature lattice, stable and not spinning. | Camera begins pullback; geometry holds position for handoff. | Mark aligns with hero visual anchor / simpler SVG aligns beside hero text. | Brand statement resolves; homepage transition starts. Reduced: immediate hero and one static mark. |
| 06 · Homepage / 4.15–4.50 | Give full access to navigation and identity content. | Intro overlay clears; same motif may remain as homepage decoration if available. | Camera/resource ownership transfers or scene is disposed once; no competing canvas. | Header and hero are already laid out / native stacked hero and safe-area padding. | Fallback is a short opacity-free reveal or direct visibility; semantic hero is never duplicated. |

## Implementation ownership by visual property

| Property | Future owner |
| --- | --- |
| DOM text position, opacity and overlay controls | Motion for interface transitions; CSS for static layout |
| Master scene ordering and interrupt/cleanup | GSAP coordinator |
| Camera and geometry buffers | Three.js via one R3F scene owner |
| Vertex/particle appearance | GLSL only where it improves on a CPU/static alternative |
| Theme-specific colors | CSS variables for DOM; explicit token bridge for scene materials |

Do not let GSAP, Motion and the R3F frame loop write the same property. The [timeline](MASTER_ANIMATION_TIMELINE.md) and [theme profiles](THEME_INTRO_VARIATIONS.md) define the planned parameters.
