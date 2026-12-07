# Phase 1 Requirements Traceability

Status describes repository evidence on 2026-11-29. “Specified” means documentation only; it is not a functioning feature.

| ID | Requirement | Evidence | Status | Next acceptance evidence / risk |
|---|---|---|---|---|
| FEAT-01 | Multi-route App Router | `src/app/(public)/page.tsx`; navigation route registries | Partial | Implement and verify actual routes; admin groups need auth boundary. |
| FEAT-02 | Workers and D1 | Architecture docs only; no adapter, Wrangler, schema, or binding | Planned | OpenNext/Wrangler spike, local D1 binding, migration proof; runtime API compatibility is a test, not a ban on all Node APIs. |
| FEAT-03 | Zero Trust admin auth | Security docs only | Planned | JWT validation, deny-by-default route/API tests, expiry/audience/issuer and failure cases. |
| FEAT-04 | Five themes | Palette and registry JSON | Specified | CSS implementation, hydration/FOUC behavior, persistence, contrast in rendered components. |
| FEAT-05 | Digital identity | Requirements/design docs | Planned | Accurate approved content, responsive route and resume asset review. |
| FEAT-06 | First-visit introduction | `docs/design/intro/` specs/models | Specified | Route/lifecycle/persistence implementation, skip/reduced-motion/browser tests. |
| FEAT-07 | WebGL engine | `docs/design/rendering/` and proposed ADR-009 | Specified | Install only after compatibility decision; shader, fallback, device, power, and frame-time evidence. |
| FEAT-08 | Project explorer | Navigation/content specs | Planned | Published-only queries, filters, case study and demo safety tests. |
| FEAT-09 | Architecture diagrams | Feature matrix/specs | Planned | Keyboard and text alternatives, large graph usability and data validation. |
| FEAT-10 | Journal | Architecture/specs | Planned | Safe content rendering, code fences, metadata, RSS/SEO and search checks. |
| FEAT-11 | Developer Lab | Architecture/specs | Planned | Sandbox/isolation threat model before executable demos; no arbitrary persisted code execution. |
| FEAT-12 | Command palette | Navigation docs | Planned | Keyboard, focus, screen reader, URL and search index behavior. |
| FEAT-13 | Activity timeline | Requirements/docs | Planned | Data provenance, publication workflow, stale/failed source behavior. |
| FEAT-14 | CMS | Architecture docs | Planned | Secure draft/publish, validated content schema, audit trail and authorization tests. |
| FEAT-15 | Contact intake | Feature matrix (currently grouped with guestbook) | Reprioritize P0 | Separate private contact inbox from public guestbook; Turnstile, rate limits, retention and moderation. |
| FEAT-16 | Edge caching | Architecture docs | Planned | Adapter-backed cache invalidation and stale content tests; do not infer from local build. |
| FEAT-17 | Accessibility/performance QA | Target criteria in docs | Specified | WCAG 2.2 AA target; rendered audit and measured CWV/frame-rate evidence. |
| FEAT-18 | Guestbook | Included in FEAT-15 today | Split to P2 | Separate opt-in public display, moderation, privacy, abuse controls and deletion lifecycle. |

## Acceptance policy

Feature completion requires runtime evidence tied to the acceptance criteria, not merely a document, route registry, successful static build, or passing lint. Track status as `specified`, `implemented`, and `verified` separately in future delivery records.
