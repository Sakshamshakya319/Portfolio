# Homepage Responsive Layouts

The same six chapters and semantic content order render at each width. CSS changes arrangement only; it does not create separate desktop/tablet/mobile pages. All viewport descriptions are conceptual compositions.

| Chapter | Desktop | Tablet | Mobile |
|---|---|---|---|
| 01 Digital Identity | Asymmetric hero, expressive headline, bounded lattice scene, direct actions | Balanced copy/visual zones; lighter visual detail if capability calls for it | Identity and selected-work action immediately visible; compact/static-first motif; no cursor dependency or tall blocking canvas |
| 02 Selected Work | Asymmetric project showcases and large media | Two-column where cards fit; otherwise stack | One-column previews with summary and obvious case-study link; no hover-only information |
| 03 Digital Journal | Featured editorial composition and supporting list | Balanced feature/list | Reading-oriented list with title/date/reading time and comfortable targets |
| 04 Developer Lab | Gallery with deliberate activated demos | Lightweight preview cards | Static previews; explicit “open/start” affordance; no listing-wide canvas startup |
| 05 Currently Building | Structured activity timeline and relationships | Balanced timeline | Vertical chronological entries with explicit dates/labels |
| 06 Human Behind the Code | Editorial bio and relevant media | Balanced biography/proof | Direct biography, résumé, contact, professional links |

Maintain heading hierarchy, DOM and focus order independent of CSS placement. The hero must not consume the viewport before name, role, and primary action are available. Keep skip intro and skip-to-main controls separate, visible at the appropriate time, and safe-area aware.

Detailed per-chapter theme combinations remain in [Task 1.5 homepage matrix](../experiences/HOMEPAGE_THEME_MATRIX.md); the route and chapter identity remain stable.
