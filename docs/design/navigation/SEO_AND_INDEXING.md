# SEO and Indexing

## Public routes

- Give each indexable public route a unique title, description, canonical URL, and social metadata using the Next.js Metadata API.
- Generate sitemap entries from canonical, published public content only. Include stable `lastModified` when supported by actual content data.
- Serve a robots policy that permits public pages and excludes `/admin/` from crawling, while recognizing that robots directives do not provide access control.
- Mark admin pages `noindex` and protect them independently with the approved Cloudflare Access/server authorization boundary.
- Exclude draft, scheduled, archived, deleted, preview, settings, and unbounded query/filter URLs from the sitemap.
- Keep a single canonical URL for content. Query filters are not separate indexable archives unless a later editorial decision creates stable archive routes.
- Feed/RSS contains published entries only and includes canonical links.

## Structured data

Use only accurate, page-appropriate schema: `Person`/`ProfilePage` for the owner identity where it matches visible content, `Article` for Journal entries, and `BreadcrumbList` for visible hierarchy. Do not emit ratings, reviews, or claims that are not shown on the page. Structured data is supplementary and does not guarantee search features. See [Article](https://developers.google.com/search/docs/appearance/structured-data/article), [ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page), and [Breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) guidance.

## Operational sources

Follow [Next.js metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) and [sitemap file convention](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap). Sitemap generation must use canonical deployment origin configuration, never infer a production URL from arbitrary request headers.

## Acceptance

Sitemap, metadata, canonical links, robots policy, and structured data represent the same published public content set. Admin confidentiality is enforced by authorization, not indexing directives.
