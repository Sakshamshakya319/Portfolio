# Accessibility Strategy

## Interaction and semantics

- Homepage content is present and operable without the intro system.
- Skip is a native button with an accessible name, visible focus, minimum 44 × 44 CSS px target, and no hidden-gesture dependency.
- The intro is not a modal and does not trap focus. Do not move focus during camera or scene transitions.
- Keep one meaningful `h1` for the homepage. Mark WebGL and SVG ornaments `aria-hidden="true"`; expose any needed narrative summary once in static text.
- Do not put animation frames, coordinates, or progress ticks in a live region.
- Respect browser zoom, keyboard navigation, touch input, and OS reduced-motion changes while active.

## Motion and sensory safety

`prefers-reduced-motion: reduce` selects a still treatment or direct content; it removes rotation, parallax, camera movement, and auto-advancing text. No flashing or rapid high-contrast alternation. If the preference changes during playback, cancel motion and resolve to content immediately. Focus theme never starts decorative WebGL.

## Contrast, language, and fallback

Use the five themes' semantic color tokens and verify final text/control pairs against WCAG 2.2 AA in the implementation. Do not claim conformance before measurement. Keep text as DOM text, not shader text. Add correct `lang`/`dir` if any additional language is later approved. Static SVG has a text alternative only when it conveys information not already supplied by DOM; otherwise mark it decorative.

## Motion-reduction equivalent

The equivalent is the completed, still lattice beside the homepage hero, with the same selected theme and all controls available. This is an alternative presentation, not a reduced-quality page. See [future test cases](INTRO_TESTING_STRATEGY.md).
