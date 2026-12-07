# Navigation Testing Strategy

This is a future implementation checklist; no navigation UI or route is implemented by Task 1.7.

## Test layers

1. **Schema checks:** route paths unique across public/admin; registries parse; commands point to valid destinations; relationships use valid record types.
2. **Unit checks:** query parsing/serialization, canonicalization, authorization boundary wiring, result filtering, breadcrumb hierarchy, theme persistence, and intro bypass.
3. **Component checks:** keyboard traversal, Escape handling, focus entry/return, active item, menu disclosure, empty/loading/error states, and five-theme semantics.
4. **Route integration:** direct deep links, refresh, not-found/unpublished behavior, browser history, filter query preservation, sitemap/robots output, metadata, RSS, and admin authorization.
5. **End-to-end:** recruiter journey, developer discovery, Journal reading, Lab static fallback, command palette, contact, admin publish, and mobile nav.
6. **Accessibility/performance:** automated axe-style checks plus manual keyboard/screen-reader/zoom/reduced-motion review; measure route transitions, prefetch, and WebGL initiation on constrained devices.

## Critical negative cases

- Unpublished/admin content never appears in public search, sitemap, RSS, relationships, or palette.
- A `/admin` command is never offered to a public visitor as an authorized action.
- A URL with invalid facets safely falls back without a server error.
- Palette and drawer remain usable when content search fails.
- Turning off motion does not hide navigation or delay route access.
- Direct links bypass the first-visit intro.

## Acceptance

The implementation phase maps each criterion to a deterministic automated check or a documented manual audit, with no unsupported claim of testing this spec alone.
