# Color and Contrast Review

> Recalculated 2026-11-29 from Task 1.4 `theme-palettes.json` OKLCH tokens. These calculations check selected pairs only and do not establish conformance.

## Calculation and sample results

The five theme palette JSON is the current source: convert each OKLCH color to sRGB, clamp gamut as browser output does, then calculate WCAG relative luminance and contrast. Rounded results below are from the present values; implementation should verify computed CSS colors after the token pipeline is active.

| Theme | Primary / base | Secondary / base | Tertiary / base | Accent / base | Focus / base |
|---|---:|---:|---:|---:|---:|
| Obsidian | 18.61:1 | 10.87:1 | 6.28:1 | 5.16:1 | 5.16:1 |
| Canvas | 19.06:1 | 12.17:1 | 6.27:1 | 6.77:1 | 6.77:1 |
| Terminal | 18.15:1 | 10.19:1 | 7.29:1 | 9.08:1 | 9.08:1 |
| Blueprint | 17.76:1 | 11.51:1 | 7.01:1 | 8.85:1 | 8.85:1 |
| Focus | 21.00:1 | 13.28:1 | 7.86:1 | 21.00:1 | 21.00:1 |

For ordinary text, the cited pairs exceed 4.5:1. Accent/focus are candidate text/focus colors on base only; check hover, active, inverse, overlays, surfaces and actual focus adjacent-color states separately. Non-text control cues need at least 3:1 where SC 1.4.11 applies. See [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and its contrast formula, checked 2026-11-29.

## Existing matrix discrepancy

Task 1.4 `COLOR_CONTRAST_MATRIX.md` labels HEX examples and several ratios that do not match those HEX pairs (for example, `#6366f1` on `#070709` is 4.51:1, not the listed 5.8:1). It also mixes older HEX values with current OKLCH JSON. The resolved-token table above supersedes those old summary ratios; the raw HEX samples are historical and must not be used as current palette audit evidence. Recompute all computed styles after implementation and update the historical matrix at that time.

## Visual rules

Never place essential text directly over moving/variable WebGL without opaque-enough stable backing. Links/selected/errors/status have shape, label, underline or icon cues in addition to hue. Test code syntax, focus ring on every surface, disabled state, transparent overlays, and all five themes. The matrix does not cover component conformance.
