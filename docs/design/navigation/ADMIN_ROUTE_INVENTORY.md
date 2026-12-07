# Portfolio Studio Route Inventory

All entries are proposed route contracts inside the Cloudflare Access-protected `/admin/*` boundary. Route groups organize files but do not authorize requests. Every server page, action, and API must independently verify access and role. Draft and private content must not enter public navigation, search, feeds, or sitemap.

| Path | Purpose / content | Actions and navigation | Data / access / metadata | Loading, empty, error | Phase |
| --- | --- | --- | --- | --- | --- |
| `/admin` | Workspace dashboard, draft counts, recent publishing, inbox summary | Quick-create and continue editing; sidebar root | Admin summaries; Access + app authorization; `noindex` | Skeleton by module; empty setup guide; errors isolated by widget | 6 |
| `/admin/projects` | Project catalog, status, search/sort | Create, edit, preview, archive; Content group | Project records; admin only | Empty first-project CTA; errors preserve filters | 10 |
| `/admin/projects/new` | New project editor | Save draft, preview, publish, cancel | Draft project; role-gated mutations | Unsaved-change warning; validation summary | 10 |
| `/admin/projects/[id]/edit` | Project editor and its system diagram tab | Save/revise, preview, publish/archive; breadcrumb to Projects | Project, revisions, linked content; private | Missing ID not found; stale revision conflict; diagram tab optional | 10 |
| `/admin/journal` | Article list/status/revision | Create/edit/preview/publish/archive | Journal records; private | Empty “write first article”; state persists in URL | 11 |
| `/admin/journal/new` | New article editor | Draft, preview, publish, cancel | Draft article; private | Save status, editor failure recovery | 11 |
| `/admin/journal/[id]/edit` | Existing article editor, TOC preview and SEO fields | Save revision, preview, publish/archive | Article, revisions, related IDs; private | Missing ID, validation errors, unsaved warning | 11 |
| `/admin/experiments` | Experiment catalog, versions/status | Create, edit, preview, publish/archive | Experiment metadata; private | Empty-state create; filter error | 12 |
| `/admin/experiments/new` | New experiment metadata/demo setup | Draft, preview, publish, cancel | Draft experiment; private | No live embed required during edit | 12 |
| `/admin/experiments/[id]/edit` | Experiment explanation, preview, source/link details | Save, preview fallback, publish/archive | Experiment and relationships; private | Failed preview does not lose edits | 12 |
| `/admin/architecture` | Diagram catalog, integrity and project links | Filter diagrams; open owning project editor | Diagram metadata only; private; author in project editor | No duplicate orphan editor; broken association state | 10 |
| `/admin/activity` | Public changelog/activity entries | Review generated events, edit approved manual entries | Public activity plus admin metadata; private | Empty history; generated publish events not re-authored here | 12 |
| `/admin/profile` | Profile tabs: biography, experience, education, skills, achievements | Edit and preview public identity | Approved profile records; private | Per-tab save/errors; no separate route for each small module | 7 |
| `/admin/media` | Static asset catalog and references | View usage, add metadata/link assets through approved workflow | Repository/asset inventory; private; no unapproved dynamic upload service | Empty asset notice; missing file flagged | 6 / 7 |
| `/admin/inbox` | Contact submissions | View, mark status, delete only under retention policy | Sensitive contact records; role-gated, audited | Empty inbox; errors do not expose message payloads | 6 |
| `/admin/guestbook` | Moderation queue and published entries | Approve, reject, redact, delete with audit record | Guestbook rows; role-gated, audited | Empty queue; sanitized preview; mutation errors | 6 |
| `/admin/analytics` | Privacy-minimized aggregate analytics if configured | Choose date range; inspect aggregate views | Existing analytics only; no user-level tracking | Disabled/empty state if not configured; no fabricated metrics | 13 |
| `/admin/seo` | Per-content metadata review and sitemap eligibility | Edit validated title/description/share image/index policy | Content metadata; strict fields, no arbitrary script/JSON-LD injection | Validation messages; preview generated output | 13 |
| `/admin/appearance` | Public default theme and appearance presentation settings | Set allowed default and preview five modes | Site configuration; no personal browser preference rewrite | Default config if missing; no WebGL; audit global change | 5 |
| `/admin/settings` | Admin account/app preferences and settings tabs including audit history | Configure approved settings, inspect audit tab | Private config and audit records; Access + app role | Empty audit state, paginated; confirm unsaved settings | 6 |

## Tab and route policy

Profile identity fields and general settings are tabs because the modules are small and share save/preview context. Audit history is `/admin/settings?tab=audit` within the protected settings route; it is not public `/changelog`. Architecture diagrams are authored in the owning project editor so diagram content cannot drift from the project that explains it. `/admin/architecture` remains a useful catalog/health index for references and orphan detection.

Draft preview links must be signed or otherwise authenticated and short-lived; do not treat `noindex` as protection. Do not add `/admin/audit` or one route per profile tab unless later workflows show a distinct user need.
