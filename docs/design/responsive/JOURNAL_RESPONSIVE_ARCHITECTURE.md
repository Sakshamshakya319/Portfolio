# Digital Journal Responsive Reading

Use the existing 720px editorial max container (45rem) and target ~65ch prose measure, centered within fluid gutters. Main article stays a single semantic flow. TOC is a visible side list when there is room; on narrow screens it becomes a native disclosure before the article. Anchor links update fragments and keep target headings visible below any sticky header.

| Content | Responsive contract |
|---|---|
| Headings/prose | Wrap naturally; maintain hierarchy and readable measure |
| Figures | Fluid width, intrinsic width/height, caption; avoid layout shift |
| Tables | Semantic header associations; local scroll region for genuinely 2D data; provide summary for complex tables |
| Code | Preserve whitespace in bounded `overflow-x:auto` region; keyboard-focusable when needed, copy button has name/status feedback |
| Math | Readable fallback text/linear explanation; no clipping |
| Callouts/quotes | Stack within prose column; distinguish by heading/border/text, not color alone |
| Embedded demo | Static poster first, explicit start, touch/keyboard controls, fallback text and source link |

Do not page-scroll horizontally for code/table content. Previous/next and related content remain reachable at end. No content requires scroll animation. Follow [Task 1.7 Journal discovery](../navigation/JOURNAL_DISCOVERY.md) and [editorial type](../system/EDITORIAL_TYPOGRAPHY.md).
