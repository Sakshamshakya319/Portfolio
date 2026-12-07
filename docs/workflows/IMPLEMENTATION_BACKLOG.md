# Implementation Backlog — Post Phase 1 Audit

This backlog is an ordering proposal; it does not authorize implementation of future phases. Keep one approved task active at a time.

| Order | Work item | Priority | Depends on | Exit evidence |
|---:|---|---|---|---|
| 0 | Review Task 1.3 creative direction and confirm/adjust identity | Gate | User review | Approved decision recorded; ADRs updated. |
| 1 | Phase 2 root scaffold audit: routes, layout, metadata, font plan, error/loading boundaries | P0 | User approval and current Next docs | Actual routes and deterministic checks documented. |
| 2 | Early OpenNext/Wrangler compatibility spike | P0 | Phase 2 baseline | Local Worker preview and runtime/asset/cache/bundle results; no production deployment. |
| 3 | D1/Drizzle feasibility and data model | P0 | Spike passes | Local D1 migration/seed/query proof and quota-aware design. |
| 4 | Resolve token sources, font assets/licenses, shared root shell and theme contract | P0 | Creative approval, Phase 2 | Real CSS tokens, font notices, rendered contrast and responsive evidence. |
| 5 | Security foundation: Access JWT, private route/mutation guards, CSP, validation, rate limits | P0 | Worker/D1 decisions | Deny-by-default and failure tests; security review. |
| 6 | Core content/CMS model and publishing boundary | P0 | D1 and security gates | Draft/publish/authorization/audit tests. |
| 7 | Public identity/home and contact intake | P0/P1 | Approved content model/security | Responsive public route, protected inbox, abuse controls. |
| 8 | Shared WebGL engine/fallback | P1 | Worker budget and runtime/library compatibility | Shader compile, route ownership, static fallback, device profiles. |
| 9 | Intro, project explorer and journal | P1 | Theme/runtime/content foundations | Journey, route and accessibility acceptance tests. |
| 10 | Lab, activity feed, search, edge caching | P1/P2 | Security/content model | Threat-reviewed demos, data provenance, cache invalidation and keyboard tests. |
| 11 | Guestbook | P2 | Moderation/security/privacy review | Opt-in public display, moderation, deletion and abuse checks. |
| 12 | Production readiness and release | Gate | All acceptance suites | Explicit user approval, deployment plan and post-deploy smoke checks. |

Contact intake is split from guestbook because private inquiry handling and public user-generated content have different security, moderation and privacy requirements.
