# Breakpoint Strategy

## Source of truth

Retain the existing Tailwind v4 default project scale from `docs/design/system/specifications/layout-tokens.json`:

| Token | Min width | Primary composition change |
|---|---:|---|
| Base | 0 | Single-column-first; resilient at 320px |
| `sm` | 640px | Room for paired content when content fits; not a device label |
| `md` | 768px | 8-column tablet composition; optional compact horizontal nav |
| `lg` | 1024px | 12-column asymmetry; desktop shell when navigation fits |
| `xl` | 1280px | Wider composition while content stays container-bound |
| `2xl` | 1536px | More visual negative space; bounded canvas and CMS frame |

Do not add separate 320, 360, 390, 430, 1440, 1920, or 2560 CSS breakpoints. These are representative review sizes. A component may move at another content-driven point only when its minimum viable measure demonstrates the need; record that as a local exception rather than a global tier.

## Review matrix

Review `320, 360, 390, 430, 640, 768, 1024, 1280, 1440, 1920, 2560` widths, plus 320 CSS px reflow at 400% zoom and 256 CSS px height where relevant. Include short landscape mobile, orientation changes, and user text scaling.

## Viewport vs. container query

Use viewport breakpoints for page header/nav mode, global page gutters, chapter grid, page-level columns, and composition of full-bleed hero. Use container queries for project cards, article preview cards, CMS panels, toolbar groups, and media blocks embedded in a narrow article; their parent width determines usable layout better than the device width. Keep semantic DOM order stable across both.

Tailwind’s documented default breakpoints are 40/48/64/80/96rem, matching the existing 640/768/1024/1280/1536px tokens at the 16px root size. If users change their browser default font size, rem breakpoints intentionally scale with that preference. Source: [Tailwind responsive design](https://tailwindcss.com/docs/responsive-design), checked 2026-11-29.
