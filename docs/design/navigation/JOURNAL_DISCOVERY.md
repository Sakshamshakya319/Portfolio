# Digital Journal Discovery

## Browse model

Journal index displays a featured article, latest published writing, category/tag controls, search entry, dates, updated dates when meaningful, and reading-time estimates. Query filtering uses `/blog?category=...&tag=...`; do not create taxonomy paths until an archive has an editorial introduction and enough unique value. RSS is served at `/feed.xml` and contains published articles only.

## Article reading

- Article header carries title, summary/byline and publication date; updated date appears only after material revision.
- A table of contents appears only for long articles; use in-page anchors and preserve native browser navigation.
- Previous/next points to adjacent published posts; “Back to Journal” always available.
- Related project, experiment and article links use explicit editorial relationships. Never fill space with arbitrary content.
- Theme switches keep pathname, anchor, search/filter state and scroll position. Reading-progress UI is optional and must not cover text or capture focus.

## SEO and accessibility

Each published article has a unique title/description/canonical and social metadata. Article structured data can include true author, headline, dates and images; omit unavailable fields rather than inventing credentials. Direct article entry never triggers the first-visit intro. Article body uses semantic headings, code labels, link text, and navigable footnotes.

Unpublished/archived/deleted entries are absent from listings, search, feed and sitemap. Missing slugs use not-found behavior. If there are no published posts, show a clear empty state rather than a fabricated article.
