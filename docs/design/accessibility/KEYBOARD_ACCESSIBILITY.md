# Keyboard Accessibility

## Global behavior

Tab/Shift+Tab follow logical DOM order; Enter activates links/buttons; Space activates buttons and native toggles; Escape closes a dismissible topmost dialog/drawer and returns focus. No positive `tabindex`, keyboard trap, focus loss, or keyboard shortcut that fires while typing in a text field/contenteditable.

## Feature contracts

| Feature | Keyboard contract |
|---|---|
| Public nav | Native links; current route indicated semantically; skip link first |
| Drawer/palette/theme chooser | Dialog focus enters and stays only while truly modal; visible close; Escape; restore trigger |
| Filters/TOC | Native links, buttons, select/details; URL state remains operable |
| Diagram | Focusable/selectable nodes or equivalent structured list; direct controls for pan/zoom/fit; no drag-only task |
| Lab | Native labeled controls; Start/Pause/Reset/Exit; demo has keyboard path |
| Contact/Studio forms | Native input behavior, label/help/error relation, submit feedback and predictable focus |
| Editor | Avoid overriding text navigation/selection; toolbar buttons named; shortcuts documented and non-conflicting |
| Tooltips | Available on focus and dismissible; essential content not tooltip-only |

Focus style must meet visible/contrast expectations in each theme and remain visible under sticky headers, zoom, and forced colors. Modal details follow [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), checked 2026-11-29. Verify manually in implementation; no keyboard audit was run on Task 1.8 artifacts.
