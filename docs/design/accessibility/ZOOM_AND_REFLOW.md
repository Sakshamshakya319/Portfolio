# Zoom and Reflow

- Preserve browser zoom and text enlargement; never disable pinch zoom or clamp text with fixed-height clipping.
- Test at 200% text resize and 400% browser zoom/equivalent 320 CSS px viewport, plus WCAG reflow height 256px where relevant.
- At narrow widths, page content flows one dimension. Two-dimensional data/code/diagram areas are locally contained, keyboard reachable, labeled, and given meaningful text alternative/summary when needed.
- Navigation collapses into a usable menu; command palette fits viewport and keyboard; forms remain single-column; dialog close and focused control remain visible.
- Increase text spacing per WCAG 1.4.12 without loss/overlap. Allow user OS text size and browser defaults to affect rem-based layout.
- Do not rely on fixed position for essential text/actions; sticky headers/TOC must not cover focus or fragment target and may turn off at high zoom/short viewport.
- Long code, URLs, CJK/non-Latin runs and CMS values may wrap, break safely, or use a bounded region; don't induce document-wide horizontal scroll.

Future verification must include keyboard and visual inspection because screenshots/scanners do not prove zoom usability. [WCAG Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow), checked 2026-11-29.
