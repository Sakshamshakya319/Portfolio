# Navigation Performance

## Budgets and policy

- Keep global navigation and core route labels available without client-side data fetches.
- Render route metadata and initial content on the server where appropriate; hydrate only interactive leaves.
- Use query-driven discovery with bounded results and pagination. Do not load the full content corpus into the browser.
- Use selective App Router prefetching. Avoid forced prefetch for large grids, admin-heavy routes, and expensive dynamic content.
- Load command-palette content results on demand; local route commands remain instant.
- Lab listings use static previews and metadata. Mount WebGL only after explicit visitor intent or when the relevant experiment is entered, with poster/static fallback.
- Avoid duplicate analytics and search requests; cancel stale queries and debounce submitted-content search.
- Keep interaction animations short, compositor-friendly, and disabled under reduced motion.
- Respect Cloudflare free-tier constraints by avoiding unnecessary Worker invocations and paid external search services.

## Acceptance

Measure in implementation against the project performance budgets in `docs/requirements/NON_FUNCTIONAL_REQUIREMENTS.md`; this specification makes no runtime performance claim.
