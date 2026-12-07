# Route Transitions

## Transition contract

- Use framework navigation and semantic links for route changes; do not intercept normal browser behavior without a clear user benefit.
- Keep transitions short and non-blocking. Route content must become available even if decorative motion fails.
- Respect reduced motion with instantaneous state changes and no scroll hijacking.
- Preserve the selected theme across every route. Preserve the current scroll position for query-only updates when useful; reset to the top for a new document route unless a destination anchor is specified.
- Support direct deep links, browser back/forward, refresh, and opening links in a new tab.
- Do not replay the first-visit intro on internal transitions; see Task 1.6 route bypass and intro state rules.
- Close command palette and mobile drawer after successful navigation. On failure, retain enough context to recover and announce the error.
- Do not initialize WebGL or preload large demo bundles merely because a route link is visible.

## Loading and prefetch

Follow Next.js App Router navigation semantics and existing route loading boundaries. Static destinations may be prefetched by framework defaults; dynamic routes should use lightweight loading boundaries and avoid forced eager prefetch when content is expensive. Validate actual behavior during implementation against the installed Next.js docs.

## Acceptance

Route navigation is usable with keyboard, pointer, assistive technology, reduced motion, and browser history; visual transitions never gate content.
