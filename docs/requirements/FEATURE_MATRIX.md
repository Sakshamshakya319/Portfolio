# Feature Matrix & Implementation Priorities — Living Portfolio

> **Status:** Approved Baseline  
> **Classification:** Priority & Phase Roadmap Matrix  
> **Related Document:** [Development Roadmap](../workflows/DEVELOPMENT_ROADMAP.md)

---

## 1. Priority Definitions

- **P0 (Critical Foundation):** Core architectural requirement; blocks subsequent phases. Must be implemented and verified first.
- **P1 (Core Feature):** Essential user-facing capability defining the core Living Portfolio experience.
- **P2 (Enhanced Capability):** Advanced interactive refinement, creative flourish, or operational convenience.

---

## 2. Feature Matrix

| ID | Feature Name | Domain | Priority | Target Phase | Key Acceptance Criteria | Storage / Compute Dependencies |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| **FEAT-01** | Multi-Route App Router Architecture | Infrastructure | **P0** | Phase 1 & 2 | Public `(public)` and admin `(admin)` route groups functional with zero collision. | Next.js App Router |
| **FEAT-02** | Cloudflare Workers & D1 Integration | Infrastructure | **P0** | Phase 3 & 4 | OpenNext/Wrangler preview succeeds; required APIs and bindings work in the selected Workers runtime; Drizzle/D1 local migrations and queries pass. | D1, Drizzle, OpenNext |
| **FEAT-03** | Zero Trust Admin Authentication | Security | **P0** | Phase 6 | `/admin` routes inaccessible without valid Cloudflare Access JWT; server-side signature verified. | Cloudflare Access |
| **FEAT-04** | Unified Theme Engine | Themes | **P0** | Phase 5 | 5 themes (Obsidian, Canvas, Terminal, Blueprint, Focus) switchable via CSS variables with zero DOM duplication. | Client Context / Cookies |
| **FEAT-05** | Digital Identity & Career Journey | Identity | **P1** | Phase 7 | Responsive hero, verified capabilities matrix, career timeline, and downloadable resume. | D1 (Profile, Experience) |
| **FEAT-06** | "Thought to Creation" Intro Experience | Creative | **P1** | Phase 8 | 5-stage storytelling sequence; first-visit detection; skip/replay; reduced-motion fallback. | Client Three.js / LocalStorage |
| **FEAT-07** | Modular WebGL Scene Engine | Creative | **P1** | Phase 9 | Three.js canvas lazy-loaded on demand; device capability tiering; 60 FPS target on capable GPUs. | Client WebGL2 / R3F |
| **FEAT-08** | Interactive Project Explorer | Projects | **P1** | Phase 10 | Case study views, technology filters, live demo links, and version changelogs. | D1 (Projects, Versions) |
| **FEAT-09** | Interactive Architecture Diagrams | Projects | **P1** | Phase 10 | Dynamic React Flow diagrams showing data flow and architectural trade-offs in case studies. | React Flow / D1 JSON |
| **FEAT-10** | Digital Journal & Blog Engine | Journal | **P1** | Phase 11 | Shiki syntax highlighting, category/tag filtering, reading time calculation, SEO metadata. | D1 (Posts, Tags) |
| **FEAT-11** | Developer Lab & Creative Sandbox | Lab | **P1** | Phase 12 | Safe executable registry of interactive creative demos, shaders, and micro-tools. | Client Registry / D1 (Lab) |
| **FEAT-12** | Universal Command Palette (`Cmd+K`) | Navigation | **P1** | Phase 13 | Global navigation, instantaneous search, theme switching, action triggers, full a11y. | cmdk / In-Memory Index |
| **FEAT-13** | Living Activity Timeline | Activity | **P1** | Phase 12 | Automated activity aggregation upon publishing; manual status updates ("Now" page). | D1 (Activity Log) |
| **FEAT-14** | Edge CMS Studio | CMS | **P1** | Phase 6 | WYSIWYG block editor (Tiptap), draft/publish states, metadata authoring, audit logging. | D1 / Cloudflare Workers |
| **FEAT-15** | Private Inbound Contact | Interaction | **P0** | Phase 7 | Validated contact form, server-verified Turnstile, rate limits, private inbox authorization, retention/deletion and moderation workflow. | D1 (Inbox), Turnstile, Access |
| **FEAT-16** | Edge Caching & Cache Invalidation | Performance | **P1** | Phase 13 | Edge cache headers on public routes; automated purge on CMS publish; sub-400ms TTFB. | Cloudflare Edge Cache |
| **FEAT-17** | Performance & Accessibility Audits | QA | **P0** | Phase 13 | Measured performance budgets; WCAG 2.2 AA audit and manual keyboard/screen-reader review; no unresolved high-severity security findings. | Automated CI / Playwright |
| **FEAT-18** | Public Guestbook | Interaction | **P2** | Phase 12 | Opt-in public display, moderation queue, abuse controls, deletion lifecycle, privacy notice and server-side submission validation. | D1 (Guestbook), Turnstile, Access |

---

## 3. Related Documentation

- [Functional Requirements](./FUNCTIONAL_REQUIREMENTS.md)
- [System Architecture](../architecture/SYSTEM_ARCHITECTURE.md)
- [Development Roadmap](../workflows/DEVELOPMENT_ROADMAP.md)
- [Project Progress](../workflows/PROJECT_PROGRESS.md)
