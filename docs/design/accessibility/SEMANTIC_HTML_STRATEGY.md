# Semantic HTML Strategy

- Use one `header`, named navigation landmarks when multiple navs exist, one primary `main`, and a meaningful `footer`; provide skip-to-main before repeated navigation.
- Use `article` for independent Journal entries; section/heading hierarchy reflects content, not visual size. One clear page h1, then meaningful nested heading levels.
- Use native anchors for navigation and buttons for actions. Do not make clickable `div` or `<a>` without a valid destination.
- Use lists for repeated cards/entries and native tables with header associations for tabular data. Responsive card conversion must preserve label/value relationships.
- Figures pair meaningful images with caption/alternative; decorative lattice canvas is hidden from the accessibility tree. Architecture diagram has a semantic textual list/description.
- Forms use persistent visible labels, help text, required state, error summary plus field-specific relationships, and safe submission status.
- Native `dialog` is preferred for true modal behavior when its lifecycle fits; only claim `aria-modal` if outside content is actually inert and visually obscured.
- ARIA supplements semantics, never overrides native meaning. Avoid duplicate labels/roles and live announcements for decorative updates.
- CSS visual reorder must not change meaningful reading or keyboard order.

Related: [WAI-ARIA APG modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/), checked 2026-11-29.
