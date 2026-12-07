# WCAG 2.2 AA Requirements Matrix

This is a future criteria map, not a conformance report. Applies as relevant to public routes and Studio; test actual pages and states, not only static markup.

| SC | Level | Portfolio application / evidence expected |
|---|---|---|
| 1.1.1 Non-text Content | A | Informative project media/diagrams have equivalent text; decorative motif is ignored |
| 1.3.1 Info and Relationships | A | Landmarks, headings, labels, table headers, lists, field/error relationships are semantic |
| 1.3.2 Meaningful Sequence | A | DOM, reading and keyboard order remain meaningful after responsive layout |
| 1.3.3 Sensory Characteristics | A | Instructions name controls/labels, not only shape/position/color |
| 1.4.1 Use of Color | A | Status, selected, required, error and links have non-color cues |
| 1.4.3 Contrast (Minimum) | AA | Text: 4.5:1 normal, 3:1 large; validate each theme and actual surface |
| 1.4.4 Resize Text | AA | Text can be resized to 200% without loss of content/function |
| 1.4.5 Images of Text | AA | Use live text except allowed essential/logotype cases |
| 1.4.10 Reflow | AA | At 320 CSS px width and 256 CSS px height, no loss or two-axis scroll except content inherently requiring it |
| 1.4.11 Non-text Contrast | AA | Essential control boundaries/states and focus visuals contrast 3:1 against adjacent colors |
| 1.4.12 Text Spacing | AA | User overrides for line/paragraph/letter/word spacing do not clip or lose content |
| 1.4.13 Content on Hover or Focus | AA | Additional content dismissible, hoverable, persistent where applicable |
| 2.1.1 Keyboard / 2.1.2 No Keyboard Trap | A | All functionality, including filters, diagrams, palettes and editor, has keyboard path and exit |
| 2.2.2 Pause, Stop, Hide | A | Moving/auto-updating content has required control when criterion conditions apply; intro skip is immediate |
| 2.3.1 Three Flashes or Below Threshold | A | No harmful flashing in visual effects or demos |
| 2.4.1 Bypass Blocks | A | Skip-to-main bypasses repeated shell navigation |
| 2.4.2 Page Titled | A | Each route has useful unique title |
| 2.4.3 Focus Order / 2.4.6 Headings and Labels | A/AA | Focus order preserves meaning; headings/controls describe purpose |
| 2.4.7 Focus Visible | AA | Keyboard focus is visible |
| 2.4.11 Focus Not Obscured (Minimum) | AA | Sticky UI/overlays do not fully obscure focused component |
| 2.5.1 Pointer Gestures / 2.5.2 Pointer Cancellation | A | Complex gestures have simpler alternatives; activation can be cancelled/undone as required |
| 2.5.3 Label in Name | A | Accessible name includes visible label |
| 2.5.4 Motion Actuation | A | Device-motion actions have interface alternative and can be disabled |
| 2.5.7 Dragging Movements | AA | Drag functionality has single-pointer alternative unless essential |
| 2.5.8 Target Size (Minimum) | AA | At least 24×24 CSS px or meet a defined exception; project targets 44px for important controls |
| 3.2.3 Consistent Navigation / 3.2.4 Consistent Identification | AA | Repeated shell links and same-function controls are consistent |
| 3.3.1 Error Identification / 3.3.2 Labels or Instructions | A | Errors are textual; fields have labels and instructions |
| 3.3.3 Error Suggestion | AA | When known and safe, show a correction |
| 3.3.7 Redundant Entry / 3.3.8 Accessible Authentication | AA | Avoid re-entry in a process; auth steps support accessible mechanisms |
| 4.1.2 Name, Role, Value / 4.1.3 Status Messages | A/AA | Custom controls expose state; async result/save/error status is announced without focus theft |

SC levels and wording are governed by [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), checked 2026-11-29. Applicability/exceptions need page-specific review. Passing an automated scan alone is insufficient.
