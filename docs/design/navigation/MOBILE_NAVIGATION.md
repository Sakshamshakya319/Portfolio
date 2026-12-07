# Mobile Navigation Architecture

## Recommendation

Use a compact top header with brand, visible Search button, and a menu toggle. The toggle opens a full-height, scrollable modal navigation drawer—not bottom navigation. The drawer lists the same four destinations, résumé utility, More destinations, theme selector, accessibility settings, and an intro replay action when relevant. Search stays directly reachable without first opening the drawer.

## Interaction contract

- Native button opens/closes a semantically labeled dialog/drawer; Escape closes; focus enters the drawer and returns to the trigger on close.
- Route links keep 44×44px minimum touch areas, visible active destination and focus indicator. No hover-only affordance.
- Selecting a link closes the drawer after navigation is accepted; native Next navigation/scroll restoration is preserved. Avoid custom scroll lock unless modal semantics require it; restore page scroll after close.
- Respect `prefers-reduced-motion`; use immediate state changes when requested. Safe-area padding applies to top/bottom controls.
- Keyboard navigation is complete; screen readers hear a concise dialog name, link labels, and current destination.

## Concept layouts

| Width | Composition |
| --- | --- |
| 320px | Compact brand + menu/search actions; drawer uses one column, large labels, scrollable More/Experience groups; no clipped controls. |
| 390px | Same structure with comfortable text measure; search and menu controls separated by 44px target boxes. |
| Tablet (768–1023px) | Compact header may retain Work/Journal/Lab/About if space permits; overflow still opens the same drawer; do not create a third navigation tree. |

These are conceptual widths; Task 1.8 owns final responsive breakpoint and device testing. Do not add bottom navigation without usability evidence.
