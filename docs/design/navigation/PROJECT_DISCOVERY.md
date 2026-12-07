# Project Explorer Discovery

## Listing

Start with a small set of featured projects, then a complete searchable catalog. Each result gives project name, concise problem/outcome, status/date where meaningful, technology labels, accessible image text, and an explicit Case study link. Filters: technology, category, and status; sorting defaults to editorial/featured order, with recent as a user option when useful.

Use shareable URL state: `?technology=nextjs&category=fullstack&status=active&sort=recent&page=2`. Normalize case/aliases; discard invalid values and reset page when filters change. Back/forward and refresh restore the exact valid filters. Theme changes do not alter the query. A pagination state should use a stable query parameter and page links, not infinite scroll alone.

Avoid separate technology/category routes until there is enough unique editorial content to make them useful archives. Empty catalog, no matches, and data failure are distinct and offer clear recovery.

## Case study structure

1. Overview and outcome.
2. Problem and constraints.
3. Solution and product showcase.
4. Technology stack.
5. System architecture/diagram.
6. Engineering decisions and trade-offs.
7. Development challenges.
8. Security, accessibility, and performance where evidenced.
9. Release history where available.
10. Explicit related articles/experiments.

Include contextual section anchors when length justifies it. Use a labeled table of contents; headings are stable anchors and keyboard-focusable targets if scripted scrolling is added. Breadcrumb returns to Work; previous/next project and related project links remain ordinary links.

## Data and URL behavior

Search/filter client input may be local while editing, but committed filters live in URL state. Content reads are server-owned and published-only. Cache listing/detail reads where compatible with the current edge strategy; invalidate the detail, listing and relevant search index after publish/archive. Full detail prefetch is not forced across a large grid. See [navigation performance](NAVIGATION_PERFORMANCE.md).
