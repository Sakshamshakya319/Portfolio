# Breadcrumb Strategy

## Rules

- Show breadcrumbs on nested public content pages: project details, Journal entries, Lab details, and deeper future public archives.
- Keep the homepage as the root link; each ancestor points to a real, stable route.
- Example: `Home / Work / Identity Graph`.
- Example: `Home / Journal / Systems / Designing Small Tools` (include a category only when it is a real navigable archive and is stable).
- Do not render a breadcrumb on top-level routes or the homepage.
- Admin uses its own workspace breadcrumb, separate from the public footer and public schema.
- The final item is plain text with `aria-current="page"`; ancestor items are links. Provide a labeled navigation landmark.
- On narrow screens, allow a compact ancestor presentation while keeping the current page name available to assistive technology.

## Structured data

Use `BreadcrumbList` only when the visible breadcrumb represents the hierarchy. Keep position numbers sequential and URLs canonical. Do not fabricate taxonomy paths for query-string filters. [Google’s breadcrumb guidance](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)

## Acceptance

Every breadcrumb link resolves, hierarchy matches the sitemap, and visual/current-page state is conveyed without relying on color.
