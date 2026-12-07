# Website Sitemap

## Public routes

```text
/
├── /about
├── /work
│   └── /work/[slug]
├── /blog
│   └── /blog/[slug]
├── /lab
│   └── /lab/[slug]
├── /now
├── /changelog
├── /uses
├── /guestbook
├── /contact
├── /resume
├── /settings
├── /search?q=...
├── /feed.xml
├── /sitemap.xml
└── /robots.txt
```

## Private Portfolio Studio routes

```text
/admin
├── /admin/projects
│   ├── /admin/projects/new
│   └── /admin/projects/[id]/edit
├── /admin/journal
│   ├── /admin/journal/new
│   └── /admin/journal/[id]/edit
├── /admin/experiments
│   ├── /admin/experiments/new
│   └── /admin/experiments/[id]/edit
├── /admin/architecture
├── /admin/activity
├── /admin/profile (tabs: biography, experience, education, skills, achievements)
├── /admin/media
├── /admin/inbox
├── /admin/guestbook
├── /admin/analytics
├── /admin/seo
├── /admin/appearance
└── /admin/settings (tabs: preferences, audit history)
```

All admin pages and APIs require real authorization, independent of whether a link is visible. Draft previews are authenticated and excluded from public search/sitemaps. `/admin/settings?tab=audit` is a tab within settings, not a separate route.

## Facets and resources, not extra page hierarchies

| Capability | Contract | Rationale |
| --- | --- | --- |
| Project technology/category/status | `/work?technology=nextjs&category=fullstack&status=active` | Shareable/filterable; one canonical Work page. |
| Journal category/tag | `/blog?category=architecture&tag=cloudflare` | Maintainable with a small catalog; no thin archive pages. |
| Search | `/search?q=...` | Shareable, works without palette, supports mobile and direct entry; noindex query results. |
| Changelog entry | `/changelog#release-2026-11` | A release is a section in the chronological feed unless it merits a full article. |
| RSS | `/feed.xml` | Journal subscription resource; not a page in the visible sitemap. |
| Themes | Same path; theme preference only | No duplicate `/canvas/...` URLs. |

Category/tag/technology archives become independent routes only when they have enough original editorial content and a search/discovery need. Any future route addition needs canonical, sitemap, and redirect planning.

## Technical resources

`/sitemap.xml` lists canonical, public, indexable pages plus published project/article/experiment details. `/robots.txt` points to the sitemap and controls crawl behavior only; neither is an access control. `/feed.xml` includes published Journal items only. None contains drafts, private profile fields, admin URLs, visitor preferences, or search query variants.

See the [public route inventory](PUBLIC_ROUTE_INVENTORY.md) and [admin route inventory](ADMIN_ROUTE_INVENTORY.md) for route-level contracts.
