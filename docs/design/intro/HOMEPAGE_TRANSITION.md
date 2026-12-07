# Homepage Transition

## Handoff principle

The homepage's semantic HTML, navigation, and primary hero are rendered before and during the introduction. The animation may cover their first-paint presentation, but it does not own route availability, data loading, or focus semantics. A visitor who skips or has no graphics sees the same homepage content.

## Preferred handoff

1. Keep the same lattice center and scale at the end of Scene 05 and at the hero visual anchor.
2. Begin revealing header and hero layout from 3.75 seconds so the final 0.75-second handoff is short.
3. Transfer ownership only if a single scene/canvas manager can safely serve both intro and hero. Otherwise clear the overlay and render the homepage's static motif; do not mount two high-cost canvases for a visual trick.
4. Remove intro-only copy and controls, preserve one accessible heading, then dispose resources not owned by the homepage.
5. On reduced motion or static fallback, directly render the final layout without a camera move.

Avoid cloning canvas DOM nodes or retaining an unowned render loop. Cleanup runs on completion, Skip, route change, unmount, and context loss. The transition must not move keyboard focus; focus stays where the visitor put it. If the overlay temporarily traps interaction in a future implementation, it needs dialog semantics, a visible exit, and a defined focus return, but the preferred design does not trap interaction.
