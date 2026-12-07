# Responsive Component Contracts

Use design tokens from Task 1.4; contracts below set behavior, not duplicate token values. Minimum practical width is 320 CSS px for page chrome/content; complex diagram/data regions may require local scrolling plus text alternative.

| Component | Desktop / tablet / mobile behavior | Interaction, semantics, motion, fallback |
|---|---|---|
| Public header/menu | Full primary nav / compact or overflow / brand + search + drawer | Header/nav, active link, focus-visible; no hover dependency; immediate reduced motion |
| Hero/chapter | Asymmetric / balanced / stacked | h1/h2 semantics; static lattice; avoid blocking height |
| Project preview/filter | Showcase + inline / adaptive / stacked cards + compact facets | Links and labeled filters; URL state; no hover-only data |
| Article/TOC/code | Prose + side TOC / TOC disclosure / single column + disclosure | Article/headings, anchor focus, bounded code scroll/copy, static content |
| Architecture diagram | Canvas + text alternative / bounded canvas / simplified view + list | Keyboard/select controls; no drag-only; announce explicit selection only |
| Lab preview/demo | Static-first gallery + activated canvas / adaptive / preview + explicit Start | Labeled parameters, pause/reset, reduce motion; fallback explanation |
| Activity/footer | Multi-column / reflow / vertical list | Semantic time/date, links, no decorative motion required |
| Theme/palette/dialog | Dialog/popover / responsive panel / viewport-bounded modal | Native control semantics, focus behavior, close control, Escape where expected |
| Contact form/buttons/inputs | Grouped / reflow / single column | Label, instructions, errors/status, 44px target, keyboard viewport support |
| CMS shell/table/editor/media | Sidebar/table / collapsible / drawer + labeled list/editor | Private, distinct theme; unsaved state; accessible validation and recovery |
| Tooltip | On hover + focus / same / explicit trigger as needed | Content also available to touch, dismissible; avoid essential content in tooltip |

Exact keyboard and screen-reader behavior is specified in `docs/design/accessibility/` and Task 1.7 navigation contracts. Theme visual changes preserve one semantic content model.
