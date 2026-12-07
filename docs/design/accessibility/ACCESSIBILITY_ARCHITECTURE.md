# Accessibility Architecture

> **Task:** 1.8 · Target: WCAG 2.2 Level AA · **Status:** Specification only; no conformance claim

Accessibility is a content and interaction constraint across all five themes, responsive compositions, graphics tiers, and the protected Studio. Use semantic HTML first, native controls second, custom ARIA widgets only when necessary. Keep server-rendered portfolio information useful when JavaScript or WebGL is missing.

## Four principles

- **Perceivable:** text alternatives, semantic relationships, contrast, reflow, captions/labels, no color-only status.
- **Operable:** keyboard and pointer/touch equivalence, visible and unobscured focus, sufficient targets, no drag-only actions, pause/skip for motion.
- **Understandable:** stable navigation, visible labels/help, predictable changes, actionable errors and recovery.
- **Robust:** valid semantic name/role/value and selective live status announcements; test representative browser and assistive technology combinations.

## Shared contracts

- One semantic route/content tree across Obsidian, Canvas, Terminal, Blueprint, and Focus. Theme alters appearance only.
- User/system reduced-motion preferences override decorative motion regardless of theme; Focus also omits decorative WebGL.
- Important controls target 44×44 CSS px as the project usability policy. WCAG 2.2 AA SC 2.5.8 minimum is 24×24 with exceptions; see [target-size policy](TOUCH_TARGET_POLICY.md).
- Color thresholds come from actual resolved theme tokens, not stale HEX annotations. Text pairings, graphical controls, and focus states are separately checked.
- 320 CSS px reflow, zoom/text enlargement, keyboard, and assistive tech are future runtime gates.

## Responsibility boundaries

1. Content model owns meaningful text alternatives, labels, captions, headings, and explicit diagram summaries.
2. Design tokens own semantic color and focus contrast across themes.
3. Shared primitives own accessible button/link/input/dialog contracts.
4. Features own keyboard model and status/error behavior.
5. Implementation verification owns browser/AT evidence; an automated scanner is only one input.

Task 1.7 [navigation accessibility](../navigation/NAVIGATION_ACCESSIBILITY.md) remains the route-level contract; this document adds the WCAG criteria and whole-site operating model.
