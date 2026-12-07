# Navigation Accessibility

## Requirements

- Use semantic `header`, `nav`, `main`, and `footer` landmarks with distinct accessible names when there are multiple navigation regions.
- All links and controls work by keyboard. Focus is visible, logical, and not obscured; opening a modal palette/drawer moves focus appropriately, traps it only while modal, and restores focus on close.
- Menus use native links/buttons and a simple, predictable disclosure pattern. Escape closes overlays; touch and keyboard both operate them.
- Provide a skip link to main content. Announce result counts, loading, and errors without continuously announcing every keystroke.
- Ensure target size is at least 44×44 CSS pixels as the project design target; maintain WCAG 2.2 AA requirements and contrast across all five themes.
- Do not make color, hover, motion, or icon shape the sole cue for selected state or meaning.
- Maintain heading order, descriptive link names, current-page semantics, and text alternatives for icon-only controls.
- Support 200% zoom, reflow, high contrast, reduced motion, and screen-reader navigation.
- Search result selection must not run shell commands or arbitrary code. Admin controls remain behind independent authorization.

## Audit scope

Task 1.7 defines criteria only. Run the applicable accessibility checks against implemented components during the implementation phase; this document does not claim conformance of unbuilt UI.

## Acceptance

Each navigation pattern has keyboard, touch, screen-reader, focus, contrast, reduced-motion, and narrow viewport behavior documented and later verified.
