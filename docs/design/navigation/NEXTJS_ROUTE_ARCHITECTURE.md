# Next.js App Router Architecture

> **Installed version:** Next.js 16.4.6 · **Checked:** local `node_modules/next/dist/docs/` plus official Next.js docs · **Planning only:** no route files created

## Recommended file tree

```text
src/app/
├── layout.tsx                    # single root document/layout, global metadata
├── globals.css
├── (public)/                     # route group; no URL segment
│   ├── layout.tsx                # public header, footer, theme and palette shells
│   ├── page.tsx                  # /
│   ├── about/page.tsx            # /about
│   ├── work/page.tsx             # /work
│   ├── work/[slug]/page.tsx      # /work/:slug
│   ├── blog/page.tsx             # /blog
│   ├── blog/[slug]/page.tsx      # /blog/:slug
│   ├── lab/page.tsx              # /lab
│   ├── lab/[slug]/page.tsx       # /lab/:slug
│   ├── now/page.tsx
│   ├── changelog/page.tsx
│   ├── uses/page.tsx
│   ├── guestbook/page.tsx
│   ├── contact/page.tsx
│   ├── resume/page.tsx
│   ├── settings/page.tsx
│   ├── search/page.tsx
│   ├── feed.xml/route.ts         # future XML feed handler
│   ├── loading.tsx / error.tsx / not-found.tsx
│   ├── sitemap.ts                # /sitemap.xml
│   └── robots.ts                 # /robots.txt
├── (admin)/                      # group only; requires /admin child segment
│   └── admin/
│       ├── layout.tsx            # protected shell boundary, not sole authorization
│       ├── page.tsx              # /admin
│       ├── projects/...
│       ├── journal/...
│       ├── experiments/...
│       ├── architecture/page.tsx
│       ├── activity/page.tsx
│       ├── profile/page.tsx
│       ├── media/page.tsx
│       ├── inbox/page.tsx
│       ├── guestbook/page.tsx
│       ├── analytics/page.tsx
│       ├── seo/page.tsx
│       ├── appearance/page.tsx
│       └── settings/page.tsx
└── api/                          # only future server endpoints, individually protected
```

The root layout already exists; preserve one root layout. Route groups like `(public)` and `(admin)` organize shared layouts but do not appear in URL paths. The `/admin` path requires the literal `admin/` folder under the `(admin)` group. A route group is not a security boundary. Do not define the same URL path in two groups; avoid adding a second root layout that changes navigation into a full page load without a concrete need.

## Rendering and boundaries

- Pages, metadata, route-level loading/error/not-found files, and content renderers default to Server Components.
- Interactive leafs—mobile drawer, filters, theme control, search dialog, and lab demo trigger—are isolated client components.
- Admin layout may render the private shell after verified session, but all reads/mutations and API handlers perform their own authorization. Cloudflare Access and application role checks remain the existing security design.
- Dynamic segments are `[slug]` for public published content and `[id]` for CMS records. Validate identifiers and resolve only published public records; missing, draft, archived, or deleted public records use not-found behavior.
- Use route-level `loading.tsx` only when a real async boundary needs a useful fallback. Use `error.tsx` for recoverable route rendering errors and root `not-found.tsx` for unknown routes. Do not replace security errors with a public “not found” if authorization must be audited.
- Search and filters live in `searchParams`; shareable state must survive refresh/back/forward. Transient dialog/menu state stays local.

## Navigation and prefetch

The installed docs describe `<Link>` prefetching according to route type; dynamic routes can prefetch to a loading boundary, and forcing `prefetch={true}` can do more work. Use default behavior for the few primary nav links. For large project/article/result grids, avoid opting every dynamic detail into full prefetch; use defaults/disabled prefetch until usage and Worker costs are measured. Keep detail `loading.tsx` fallbacks meaningful. Do not prefetch experiments' graphics; initialize those only after an explicit open action.

## Metadata and special files

Use route-level static metadata for stable pages and `generateMetadata` for published content details. The current Next.js metadata docs specify that metadata exports are Server Component-only. Generate sitemap from canonical public routes and published data; keep `robots.ts` crawl policy separate from authentication. `sitemap.ts` and `robots.ts` use Next's metadata file conventions. Verify Cloudflare caching/ISR implications during implementation.

## Grounding sources

- Local installed docs: `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/route-groups.md`, `dynamic-routes.md`, `.../02-components/link.md`, `.../01-metadata/sitemap.md`, `.../01-metadata/robots.md`, and `node_modules/next/dist/docs/01-app/02-guides/optimizing-prefetching.md`.
- [Next.js Route Groups](https://nextjs.org/docs/app/api-reference/file-conventions/route-groups)
- [Next.js Linking and Navigating](https://nextjs.org/docs/app/getting-started/linking-and-navigating)
- [Next.js sitemap convention](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)
- [Next.js Metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
