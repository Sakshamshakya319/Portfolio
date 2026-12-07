# Grid and Container System

## Grid

Keep the existing conceptual 4/8/12-column system. Mobile uses four narrow columns to align labels, controls, and full-width cards; prose spans a single reading column. Tablet uses eight columns for balanced media/text pairs. Desktop uses twelve columns for asymmetric editorial placement. Ultrawide adds surrounding negative space rather than longer text lines or stretched cards.

Use flexible fractions, intrinsic sizing, `minmax(0, 1fr)`, and wrapping for variable content. Avoid fixed widths and layout ordering that disagrees with DOM order. Full-bleed media may span the viewport while its caption and controls stay in the standard container.

## Existing container contracts

| Token | Max | Responsive behavior |
|---|---:|---|
| `--container-cinematic` | 1600px | Fluid below max; motif stays compositionally capped at 1920/2560 |
| `--container-standard` | 1200px | Default section/content frame |
| `--container-case-study` | 1000px | Case study copy and diagram annotations |
| `--container-editorial` | 720px | Long-form reading; body measure remains around existing 65ch target |
| `--container-cms` | 1400px | Desktop workspace; collapses to full available width on small screens |

These are maximums, not minimum widths. Use the existing page-gutter token and account for `env(safe-area-inset-*)` on edge-to-edge controls. Nested containers must not add full page gutters a second time; inner content uses its own local spacing. No new global container scale is proposed.

At narrow widths, prevent page-level horizontal overflow. Code, tables, and diagrams may scroll within a labeled, keyboard-focusable bounded region; provide copy, summary, or structured alternative. Source of truth: [spacing/layout tokens](../system/SPACING_AND_LAYOUT.md) and `specifications/layout-tokens.json`.
