# Camera, Lighting, and Post-processing

## Camera and composition

Use a restrained perspective/orthographic-like composition that keeps the lattice centered in its own visual field and leaves the HTML hero's text area unobstructed. Camera movement is small, bounded, deterministic, and never required to understand navigation. Pointer parallax is optional, normalized, eased, and disabled for reduced motion, touch-only input, inactive tabs, or Focus. Keep camera projection and scene scale stable across responsive container changes; resize updates aspect/frustum without rebuilding topology.

## Lighting and materials

Start with unlit/low-cost line and point materials where possible. Add a small key/fill/rim setup only where it improves motif legibility; avoid large shadow maps and excessive light counts. Emission is a restrained accent, not a bloom requirement. Ensure theme tokens remain visible against each canvas backdrop and keep all textual labels in DOM.

## Post-processing

Default: no post-processing. Add an effect only with a named artistic purpose, measurable visual improvement, tier-specific budget, and verified output transform. Bloom, blur, film grain, chromatic aberration, and multiple full-screen passes are opt-in candidates, not baseline. Focus and low-quality profiles disable these effects. Postprocess must preserve WebGL context/resource budgets and reduced-motion behavior.

