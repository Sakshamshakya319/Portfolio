# Evolving Polyhedral Lattice Transformation

## Geometric premise

An icosahedron and dodecahedron are dual polyhedra: vertices of one correspond to faces of the other. Their vertex counts, adjacency, and face topology differ. A direct vertex-by-index interpolation between their buffers is therefore not a safe general morph contract. The visual identity can show both representations, but topology changes need explicit correspondence data or a crossfade.

## Recommended construction

Keep one low-complexity, stable lattice topology as the through-line. Scene 02 places particles near predetermined anchor positions; Scene 03 reveals edges in a fixed order; Scene 04 changes lighting/material and introduces the dual form as a separate, short crossfade or mapped overlay; Scene 05 settles the original lattice mark. Reuse buffers where possible and do not rebuild the renderer during theme transitions.

| Approach | Visual quality | GPU/mobile | Memory | Complexity / maintenance | Theme adaptation | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| Fixed topology, controlled displacement | Coherent, subtle | Low to medium | Low | Low; stable correspondence | Excellent | **Use for primary lattice motion.** |
| Particle positions interpolated between predefined sets | Strong point-to-form story | Medium; bounded by count | Medium for target buffers | Medium; validate matching arrays | Good | Use for origin-to-anchor distribution if arrays are authored together. |
| Progressive edge construction | Clear “Build” meaning | Low to medium | Low | Low; deterministic ordering | Excellent | **Use as the central assembly beat.** |
| Crossfade separate icosahedron and dodecahedron representations | Accurate dual structures | Temporary overdraw | Medium/high during overlap | Low geometry risk, moderate visual tuning | Good | Use briefly if dual form is necessary. |
| Shader-driven arbitrary morph | Highly fluid | Variable, can cost fill/ALU | Low to medium | High; difficult to debug, topology pitfalls | Medium | Avoid as the default; reserve for a measured enhancement. |

## Continuity and fallback

Use the same center point, projected scale, and silhouette landmarks across each scene. Keep camera movement subtle, with no pointer input required. On mobile reduce line count and simplify the dual-form overlay. The SVG fallback uses a stable final lattice drawing; no runtime interpolation is necessary. Theme changes affect color/line treatment, not vertex order.

All counts and resource ceilings belong to the proposal budget in [Performance Budget](PERFORMANCE_BUDGET.md), not guaranteed device performance.
