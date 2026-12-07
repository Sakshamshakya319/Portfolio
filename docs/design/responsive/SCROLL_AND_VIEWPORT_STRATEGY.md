# Scroll and Viewport Strategy

Default to native document scrolling on touch and all content pages. Lenis is optional enhancement only after motion, input, focus, browser history, and performance behavior are verified; never replace native scroll semantics or use scroll hijacking/mandatory snap.

- `svh` gives a stable small-viewport basis; `dvh` tracks changing visible viewport and can resize as browser chrome/keyboard changes; `lvh` describes the large viewport. Use feature-safe fallback ordering and avoid requiring a full-screen height for document content.
- Safe areas use `env(safe-area-inset-*)` for edge-aligned controls. Do not pad nested containers repeatedly.
- Sticky headers/TOCs must not obscure focused items or fragment targets; reserve scroll offset and disable when zoom/short height makes that unsafe.
- Native anchor links and browser back/forward remain intact. Route changes reset or restore scroll according to Task 1.7 rules. Theme changes do not reset the route and should preserve scroll.
- Overlays have their own bounded scroll area; do not lock body scroll unnecessarily. Restore scroll when modal closes. Virtual keyboard opening must not hide input, result count, or close control.
- Resize/orientation/address bar changes update composition but never restart intro, reset a demo, or change content state.
- Horizontal scrolling is local to code/data/diagram regions, labeled, keyboard reachable, and paired with an alternative where necessary.

Sources checked 2026-11-29: [MDN viewport units](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types), [MDN CSS length reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length).
