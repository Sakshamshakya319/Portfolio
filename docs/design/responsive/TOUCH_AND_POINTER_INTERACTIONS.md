# Touch and Pointer Interactions

Every action works by native link/button keyboard operation and visible touch control. `(hover: hover)` and `(pointer: fine)` may add preview detail; they never reveal the only copy, CTA, status, or project information. Hybrid devices use `any-pointer`/`any-hover` carefully without hiding the primary path from touch.

| Interaction | Pointer enhancement | Touch / keyboard equivalent |
|---|---|---|
| Project preview | Subtle media preview | Tap named card link; all summary text visible |
| Tooltip | Hover and focus | Focus and explicit info button; no hover-only disclosure |
| Lattice response | Optional bounded pointer parallax | Static state; explicit controls only if meaningful |
| Architecture node | Pointer highlight | Select node with button; list/tree summary and detail panel |
| Theme preview | Preview on hover/focus | Tap/select; apply button or immediate announced selection |
| Experiment | Pointer manipulation | Labeled sliders/buttons with reset; keyboard-operable native controls |
| Article demo | Optional pointer drag | Buttons/keyboard alternatives; avoid conflicting text selection |
| Navigation | Hover accent | Native links, visible active state, menu trigger |

No custom cursor on touch-first surfaces, gesture-only route changes, simulated hover requiring a second tap, or dragging-only operation. For WCAG 2.2 SC 2.5.7, every author-defined drag action needs a single-pointer alternative unless dragging is essential. Touch targets use the project's 44px design policy; AA SC 2.5.8 minimum is 24px subject to exceptions. Sources: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), checked 2026-11-29.
