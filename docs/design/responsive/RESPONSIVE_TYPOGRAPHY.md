# Responsive Typography

## Roles and guardrails

Preserve Space Grotesk for display, Inter for interface/body, Newsreader for editorial reading, and JetBrains Mono for code/telemetry. Use the existing typography token JSON and 4px spacing rhythm as the source; allow wrapping, hyphenation/overflow-wrap for long tokens, and user text resizing. Do not disable browser zoom or clip fixed-height text.

At 320px, test long hero copy, non-Latin/mixed scripts, long URLs, technical identifiers, and enlarged text. Keep article body measure near 65ch within the 720px editorial maximum. Code may horizontally scroll inside its own region and retain copy controls. Diagram labels should be concise with a textual table/list alternative.

## Formula audit (16px root assumed)

Current Task 1.4 formulas do not match the documented minimum sizes at 390px. The following are direct evaluations of the current CSS `clamp()` preferred expression before applying its min/max:

| Token | Existing formula | 390px result | Documented 390px minimum | Finding |
|---|---|---:|---:|---|
| Hero | `clamp(2.75rem, 1.85rem + 4.6vw, 5.5rem)` | 47.54px | 44px | preferred value already exceeds minimum |
| Display 1 | `clamp(2.25rem, 1.65rem + 3.1vw, 4rem)` | 38.49px | 36px | preferred value already exceeds minimum |
| Display 2 | `clamp(1.875rem, 1.45rem + 2.2vw, 3rem)` | 31.78px | 30px | preferred value already exceeds minimum |
| Base | `clamp(.9375rem, .92rem + .1vw, 1rem)` | 15.11px | 15px | consistent within rounding |

Recommended candidate formulas that interpolate the stated endpoints (390px to 1920px), subject to design review: hero `clamp(2.75rem, calc(2.049rem + 2.876vw), 5.5rem)`; display 1 `clamp(2.25rem, calc(1.803rem + 1.830vw), 4rem)`; display 2 `clamp(1.875rem, calc(1.588rem + 1.176vw), 3rem)`. Do not change Task 1.4 tokens during this documentation task; confirm font metrics, line breaks, localization, and zoom in implementation before adopting candidates.

## Responsive roles

| Content | Policy |
|---|---|
| Hero/chapter | Fluid display scale, width-bounded line length, no forced nowrap |
| Project/article title | Wrap naturally; card layout responds to card container |
| Article body | Existing editorial scale/measure; line-height remains comfortable |
| Navigation/button/form | UI family and readable base size; labels may wrap or menu adapts |
| Metadata | Never rely on tiny telemetry scale for essential information |
| Code | Mono token, line-height from existing contract, bounded horizontal scroll |
| CMS table/diagram | Preserve text size; switch to list/summary instead of shrinking |

Source: [Task 1.4 typography tokens](../system/specifications/typography-tokens.json). Values are proposed corrections, not validated production styles.
