# Project Progress Tracker — Living Portfolio

> **Brand Identity:** Always Building
> **Last Updated:** December 10, 2026
> **Current Development Phase:** Portfolio Studio Features
> **Current Task:** Dynamic résumé management implemented locally; database and object-storage workflow awaits a development environment for end-to-end verification.
> **Next Task:** Verify résumé upload, preview, publication, restore and download against a non-production Neon database and storage bucket.
> **Master Index:** [docs/INDEX.md](../INDEX.md)

---

## 1. Project Health & Milestone Summary

```mermaid
pie title Phase 1 Task Completion Status
    "Documentation delivered (Tasks 1.1, 1.2, 1.4–1.10)" : 90
    "Creative direction awaiting review (Task 1.3)" : 10
```

- **Overall Project Status:** The multi-page static portfolio, automatic SVG/CSS introduction, shared utilities, tests, and local OpenNext/Workers preview are implemented. Cloudflare's existing production Worker still serves `Hello world`; its build settings now point at OpenNext. No production D1 database exists, `/admin` is unavailable, and dependency advisories remain.
- **Active Working Directory:** `d:\Projects\Portfolio` (Root main folder used directly).
- **Core Technology Versions:** Node `24.19.0`, npm `12.0.2`, Next.js `16.4.6`, React `19.3.0`, TypeScript `5.9.3`, Tailwind CSS `4.3.3`, OpenNext Cloudflare `1.20.19`, Wrangler `4.170.0`, Drizzle ORM `0.45.4`, Vitest `4.1.12`.
- **Git State at audit start (2026-12-07):** Branch `master`, HEAD `41354dd`; only three commits exist through Task 1.3; no remote configured. There were 26 modified tracked files and 291 untracked non-ignored paths; all pre-existing changes were preserved. No commit or remote action was performed.
- **Phase 2 Status:** Tasks 2.1–2.6B and subsequent public pages/intro implementation are in the working tree. Local verification passes. Task 1.3 creative direction remains pending user approval. Remote CI has not run; production deployment is blocked.
- **Task 2.2 Status:** Typed site/public/server configuration boundaries are in place. No dependency versions changed; public URL configuration is optional; Cloudflare bindings remain unconnected.
- **Task 2.3 Status:** Root metadata, separate Public and Portfolio Studio shells, fail-closed `/admin` unavailable state (ADR-010), loading states, error boundaries, and not-found handling verified in repository.
- **Task 2.4 Status (Antigravity Resumption):** Development resumed in Antigravity after recovering Codex Tasks 2.1–2.3. Implemented runtime-neutral `Result`, `AppError`, error normalization, pure input validation helpers, route constants/safe path builders, and `server-only` structured logging, Next.js `unstable_rethrow` error handling, and JSON API response helpers.
- **Task 2.5 Status (current verification):** 12 test files, 60 passing tests, 0 failed/skipped; V8 coverage 86.15% lines, 77.95% branches, 86.31% functions. `npm run verify` passed, including typecheck, lint, Next build, and 15 HTTP smoke checks. CI workflow exists but has not run remotely.
- **Task 2.6 / 2.6B Status (current verification):** OpenNext build succeeds and generates `.open-next/worker.js` (Windows support warning recommends WSL). Local Worker preview using both local-D1 and production-shaped configurations returned public pages/assets successfully; `/admin` remains unavailable and unknown paths return 404. Local D1 reports no pending migrations. The live Worker has not yet been replaced.
- **Security audit (2026-12-07):** `npm audit` reports 12 total advisories (1 low, 8 moderate, 3 high, 0 critical); `npm audit --omit=dev` reports 7 in that dependency graph (4 moderate, 3 high). Direct affected packages include `@opennextjs/cloudflare` (moderate) and `wrangler` (high); transitive findings include `miniflare`, `ws`, `terser`, and related packages. No automatic fixes were applied. Treat this as a pre-release remediation gate; validate any proposed upgrade against Worker preview.

---

## 2. Phase 1 Task Breakdown

| Task ID | Task Title | Status | Completion Evidence / Deliverable |
| :---: | :--- | :---: | :--- |
| **Task 1.1** | Project Initialization & Modular Directory Structure | **Completed** | Clean Next.js 16 bootstrap in root, 64-directory modular structure created with `.gitkeep` files, placeholder homepage in `(public)` route group, typecheck & build passing, dev server verified at port 3005 (HTTP 200). Root commit `084ec4f`. |
| **Task 1.2** | Project Documentation, Architecture & AI Agent Rules | **Completed** | 22 comprehensive documentation files in `docs/` created and cross-linked; Cloudflare free-tier verified against official docs; SKILLS_AND_MCP_GUIDE.md authored; persistent workspace rules established in `.agents/rules/` and `AGENTS.md`. Commit `bd1eb3a`. |
| **Task 1.3** | Visual Identity Research & Creative Direction | **Delivered (Pending Approval)** | 13 comprehensive research documents in `docs/design/research/`; 15 competitive benchmarks researched; 21st component patterns audited; 3 creative directions explored; Recommended Hybrid Direction ("The Architectural Living Archive") formulated; 5 motif proposals evaluated (The Polyhedral Lattice recommended); 5 theme moodboards specified; Apple welcome experience deconstructed; technical feasibility mapped; master CREATIVE_DIRECTION_PROPOSAL.md delivered. |
| **Task 1.4** | Typography & Design Tokens Specification | **Completed (Specification Only)** | Tokens and contracts exist in `docs/design/system/`; no app CSS consumes them. Selected OKLCH pairs were recalculated, but the legacy HEX matrix has discrepancies and muted text is below 4.5:1 on base surfaces. Actual rendered contrast remains unverified. |
| **Task 1.5** | Multiple Experience Theme Architecture & Visual Specifications | **Completed** | Delivered complete experience architecture in `docs/design/experiences/` (16 core markdown specs, 5 theme deep dives, 3 JSON models, and 12 static SVG design boards). Formulated shared identity invariants, three-layer preference separation (appearance, motion, hardware tiering), zero-FOUC synchronous `<head>` script persistence, tri-point theme selector (Experience Dock, Gallery Modal, CmdK), animation authority boundaries, three-level component variation model, 15-route adaptation matrix, 6-chapter homepage variations, WebGL rendering policies with dynamic uniform lerping and Focus mode unmounting, WCAG 2.2 AA contrast recalculations, and private CMS studio isolation. Zero application code mutated. |
| **Task 1.6** | First-Visit Introduction Storyboard | **Completed (Specification Only)** | Created 20 focused specifications, 5 documentation-only JSON models, and 11 original conceptual SVG storyboard assets under `docs/design/intro/`. Defined evidence-limited Apple research, the Imagine → Explore → Build → Evolve → Always Building narrative, 4.5 s target / 5 s cap, 350 ms graphics deadline, lifecycle state machine, route bypasses, versioned local preferences, five-theme treatments, topology-safe lattice evolution, homepage handoff, accessibility, performance, future module boundaries, and future tests. No production UI or runtime animation implemented. |
| **Task 1.7** | Sitemap & Navigation Architecture | **Completed (Specification Only)** | 28 Markdown specs, six JSON registries, and twelve SVG concepts in `docs/design/navigation/`; defines public/admin route inventories, search/palette/discovery, journeys, breadcrumbs, SEO, a11y, and future verification. No production code or services implemented. |
| **Task 1.8** | Responsive Design & Accessibility Standards | **Completed (Specification Only)** | 24 responsive specs, 4 JSON models, 14 SVG concepts, and 13 accessibility specs with 2 JSON models under `docs/design/responsive/` and `docs/design/accessibility/`. Adds responsive contracts, WCAG 2.2 AA target matrix, contrast recalculation, and formula discrepancy notes. No production code or runtime conformance claim. |
| **Task 1.9** | Animation & WebGL Technical Architecture | **Completed (Specification Only)** | Consolidated architecture library and seven JSON reference models in `docs/design/rendering/`; documents candidate stack compatibility, property ownership, shared intro/home canvas, route loading, lattice/particles/GLSL/theme pipeline, motion, adaptive quality, resources, fallback, accessibility, Lab/Journal, performance, and Cloudflare constraints. ADR-009 proposed; no packages, source, CSS, or config changed. |
| **Task 1.10**| Phase 1 Final Audit & Verification Gate | **Complete with limitations** | Audit report and traceability under `docs/audits/phase-1/`; local typecheck/lint/build, package tree, npm audit, JSON and Markdown link checks recorded. Conditional Phase 2 readiness; Task 1.3 approval and Workers spike remain gates. |

---

## 3. Subsequent Phases Roadmap Summary

- [x] **Phase 2:** Foundation and shared shell implemented; only `/`, `/admin`, and framework error routes exist. Local verification passed; remaining planned public routes are not implemented.
- [x] **Phase 3:** OpenNext build and local Wrangler Worker preview verified; Windows support warning remains, and remote Cloudflare setup/deployment is absent.
- [~] **Phase 4:** Local D1 settings schema, migration, client, and read/upsert path exist; broader content models and CRUD are not implemented.
- [~] **Phase 5:** Obsidian tokens and homepage are implemented; Canvas, Terminal, Blueprint, Focus, selector, and persistence remain unimplemented.
- [ ] **Phase 6:** Admin authentication, authorization, and Portfolio Studio CMS are not implemented; `/admin` remains unavailable.
- [~] **Phase 7:** A static six-chapter homepage exists; dynamic portfolio content and planned route pages are missing.
- [ ] **Phase 8:** "From Thought to Creation" remains a specification; no production intro experience is implemented.
- [ ] **Phase 9:** Modular WebGL Experience Engine (Background Canvas, Custom Shaders)
- [ ] **Phase 10:** Interactive Project Explorer (Case Studies, Demos, React Flow Diagrams)
- [ ] **Phase 11:** Digital Journal & Blog Engine (Shiki Highlighting, Tags, Search)
- [ ] **Phase 12:** Developer Lab & Activity Timeline (Experiment Sandbox, Living Feed)
- [ ] **Phase 13:** Search, Optimization & Quality Assurance (CmdK, Lighthouse >= 90)
- [ ] **Phase 14:** Production Edge Release (Custom Domain, Turnstile, Smoke Tests)

---

## 4. Key Creative Direction Decisions for Review

1. **Recommended Creative Direction:** The Hybrid Direction ("The Architectural Living Archive") synthesizing Direction A's cinematic presence, Direction B's editorial publishing warmth, and Direction C's engineering schematics.
2. **Signature Visual Motif:** The Evolving Polyhedral Lattice (dual icosahedron-dodecahedron wireframe with illuminated particle core) selected with highest evaluation score (9.15/10).
3. **Tripartite Typography Engine:** Space Grotesk (Display) + Inter (Body/UI) + Newsreader (Editorial Serif) + JetBrains Mono (Code/Telemetry), all verified 100% open-source and self-hostable.
4. **6-Chapter Homepage Rhythm:** Asymmetrical editorial layout replacing conventional bento grids.

---

## 5. Tools & MCP Server Utilization Summary

- **StitchMCP:** Inspected available projects and schema (`create_project`, `generate_screen_from_text`). In compliance with user instructions ("If Stitch requires creating a remote project, report the requirement before proceeding"), written concept specifications were preserved in `CREATIVE_DIRECTION_PROPOSAL.md` and remote project creation deferred for explicit user authorization.
- **21st MCP:** Queried for real-world interaction components; cataloged kinetic typography reveals (ID: 45143, 23571, 18595), Raycast-style command palettes (ID: 2075, 33510), morphing theme switches (ID: 37503), and 3D portfolio project cards (ID: 7517).
- **Context7 MCP:** Noted requirement for user API key (`ctx7sk...`); verified technical assumptions via official framework documentation.
- **Task 1.6 tool and migration record:** Continued in the existing repository and preserved the pre-existing uncommitted Task 1.4/1.5 documentation; no repository initialization, dependency changes, commit, or remote action. Discovered the `gravitas`, `3d-web-experience`, `motion-graphics`, and `accessibility-compliance-accessibility-audit` skills. Applied Gravitas scoped planning/evidence guidance and 3D fallback/performance guidance. The motion-graphics skill targets rendered video and was not applied; the accessibility audit skill was not run because Task 1.6 defines specifications and has no implemented UI to audit. Stitch, 21st, and Context7 MCP tools were unavailable in this session. Used web research for public Apple documentation and version-specific reporting; sources and limitations are recorded in `docs/design/intro/APPLE_EXPERIENCE_RESEARCH.md`. |
- **Task 1.8 tool record:** Read the `gravitas` skill and `accessibility-compliance-accessibility-audit` skill with its implementation playbook. Applied Gravitas planning/scope/evidence guidance and the accessibility skill's separation of automated/manual evidence and no-conformance-without-UI limitation. Used `web__run` to research official W3C, WAI-ARIA APG, MDN, Tailwind, and OpenNext documentation. Context7, Stitch, 21st, Tailwind MCP, and browser automation tools were not available in the connected tool inventory; no remote project or UI/browser audit was attempted. |
- **Task 1.9 tool record:** Read Gravitas, 3D Web Experience, GLSL Shader Programming, and the Three.js Animation guide. Consulted official R3F, Three.js, GSAP, Motion, Lenis, Zustand, and OpenNext documentation using web research, plus the installed Next.js 16.4.6 local lazy-loading and Server/Client component guides. No Context7, Stitch, 21st, Tailwind, or browser automation tool was used; these tools were unavailable in the connected inventory. No MCP service was used to mutate external state. |

---

## 6. Verification Records

- **Task 1.1 Verification:**
  - `npm run typecheck` (`tsc --noEmit`): **Pass (0 errors)**
  - `npm run lint` (`eslint`): **Pass (0 errors)**
  - `npm run build` (`next build`): **Pass (Prerendered static content)**
  - Dev server startup probe: **Pass (HTTP 200 OK, 'Living Portfolio' verified)**
- **Task 1.2 Verification:**
  - Documentation audit: **Pass (All 29 docs/rules exist)**
  - Link resolution: **Pass (156 internal markdown links checked and 100% resolved)**
- **Task 1.3 Verification:**
  - Research documentation audit: **Pass (All 13 research files and 3 asset directories exist)**
  - Codebase non-mutation check: **Pass (Zero application source code modified; zero dependencies installed)**
  - Typecheck, lint, build: **Pass (0 errors)**
- **Task 1.4 Verification:**
  - Design system documentation audit: **Pass (All 17 markdown specs in `docs/design/system/` exist)**
  - Machine-readable token models: **Pass (All 7 JSON files in `docs/design/system/specifications/` validate against JSON.parse)**
  - Contrast validation: **Design calculations recorded; not a rendered WCAG conformance result. Later Task 1.8 review identified muted text below 4.5:1 on base surfaces.**
  - Codebase non-mutation check: **Pass (Zero application source code modified; zero dependencies installed)**
  - Typecheck, lint, build: **Pass (0 errors)**
- **Task 1.5 Verification:**
  - Experience architecture audit: **Pass (All 16 core markdown specs and 5 theme deep dives in `docs/design/experiences/` exist)**
  - Machine-readable experience models: **Pass (All 3 JSON files in `docs/design/experiences/specifications/` validate against JSON.parse)**
  - Visual concept boards: **Pass (All 12 static SVG design boards in `docs/design/experiences/concepts/` exist)**
  - Contrast recalculation: **Selected OKLCH text/accent/focus pairs recalculated; muted text is below 4.5:1 on base surfaces. No rendered UI conformance test.**
  - Codebase non-mutation check: **Pass (Zero application source code modified; zero dependencies installed)**
  - Typecheck, lint, build: **Pass (0 errors)**
- **Task 1.6 Verification:**
  - Required documentation inventory: **Pass (20 Markdown specs, 5 JSON models, 11 SVG concept assets)**
  - JSON parsing: **Pass (5/5)**
  - Local Markdown links: **Pass (0 broken links in checked Task 1.6 and updated index/progress/roadmap docs)**
  - SVG XML parsing: **Pass (11/11)**
  - State/timeline/theme/rendering consistency: **Pass (0 invalid transitions; contiguous 0–4,500 ms timeline; all 5 themes and 3 tiers represented)**
  - Application source/dependency mutation check: **Pass (Task 1.6 changes are documentation-only; no package/config/source files changed; no dependencies installed)**
  - `git diff --check`: **Pass**
  - Browser, animation rendering, WCAG conformance, and performance tests: **Not run; no production UI or runtime animation is in scope**

### Task 1.6 Decisions and Limitations

- **Creative direction:** Preserve Imagine → Explore → Build → Evolve → Always Building; use the Evolving Polyhedral Lattice as the through-line.
- **Multilingual recommendation:** Use language-independent visual storytelling with the English narrative; do not add an unverified word carousel.
- **Timeline:** 4.5-second target, 5-second hard maximum, 350 ms graphics readiness deadline, with static fallback and immediate Skip.
- **Lifecycle/preferences:** Deep links, admin pages, returning visitors, reduced-motion visitors, and Focus theme bypass auto-play. Intro preference is local, versioned, and separate from theme preference.
- **Known research limit:** Public sources do not establish one universal Apple welcome animation, timing, or implementation across devices/OS versions. Findings and interpretations are separated in the research spec.
- **Approval needed:** No external action or implementation approval is needed for this documentation task. The creative direction and storyboard are ready for user review.
- **Next-task readiness:** Task 1.6 documents no blocker for Task 1.7 sitemap and navigation architecture.

### Task 1.7 Verification

- **Documentation inventory:** 28 Markdown specifications, 6 JSON registries, and 12 static SVG concepts under `docs/design/navigation/`.
- **Architecture decisions:** Proposed route grouping, public/admin boundary, URL-state policy, and hybrid search documented; ADR-007 is proposed, not accepted as implemented architecture.
- **Route safety:** Public and private route inventories are distinct; admin authorization remains independent of route groups, `robots.txt`, and `noindex`.
- **Content discovery:** Published-only search/relationships, URL-backed facets, and static-first Lab previews specified.
- **Compatibility:** Five themes and Task 1.6 intro bypass behavior are carried through navigation contracts.
- **Implementation boundary:** No application source, route files, packages, infrastructure, or external services changed; no production UI exists to browser-test.
- **Documentation checks:** JSON/XML parsing, inventory/registry cross-checks, local Markdown link checks, and `git diff --check` recorded after validation.

### Task 1.8 Verification

- **Deliverable inventory:** 24 responsive Markdown specs, 4 responsive JSON files, 14 SVG concepts, 13 accessibility Markdown specs, and 2 accessibility JSON files.
- **Source consistency:** Responsive tokens align with Task 1.4's 640/768/1024/1280/1536 breakpoints and five existing containers; the requested viewport widths remain review points.
- **Typography calculation:** Hero, Display 1, and Display 2 values at 390px were evaluated; mismatches and candidate interpolation formulas are documented.
- **Contrast calculation:** Selected text/accent/focus pairs were recalculated from all five OKLCH palette token sets; legacy HEX ratio mismatch is recorded and superseded in the review document.
- **Research:** Official W3C WCAG 2.2, WAI-ARIA APG, MDN viewport-unit, Tailwind responsive, and OpenNext Cloudflare image guidance consulted on 2026-11-29.
- **Implementation boundary:** No application source, CSS, package, service, or Cloudflare resource changed; no browser/assistive-technology/runtime conformance testing was performed because the UI is not implemented.
- **Documentation checks:** JSON parsing, local links, SVG XML, contract/theme coverage, and `git diff --check` recorded after validation.

### Task 1.9 Verification

- **Repository baseline:** Next.js 16.4.6, React 19.3.0, Tailwind CSS 4.3.3; rendering libraries are absent from `package.json`. No dependency or lockfile change was made.
- **Compatibility research:** Official R3F docs pair v9 with React 19 and mark v10 alpha; Three.js WebGLRenderer docs specify WebGL2; local Next.js docs require `ssr: false` to be used within a Client Component. Detailed references are in `docs/design/rendering/TECHNOLOGY_COMPATIBILITY.md`.
- **Documentation inventory:** 16 focused Markdown documents and seven JSON reference models under `docs/design/rendering/`; 15 Mermaid architecture diagrams are embedded in the relevant documents; ADR-009 proposed.
- **Architecture consistency:** One shared homepage/intro scene owner; other routes have no ambient canvas; Lab/Journal graphics are explicit; Focus and reduced motion avoid decorative continuous WebGL; one property owner and one scene scheduler; resource/fallback lifecycle specified.
- **JSON validation:** 7/7 rendering reference models parsed successfully.
- **Link validation:** Local links in Task 1.9 docs and touched index/progress/roadmap/ADR/WebGL integration docs checked; no broken local links found.
- **Implementation boundary:** No application source, CSS, config, package manifest, or lockfile changed; no dependencies installed; no shader compile, browser, GPU, runtime performance, accessibility conformance, typecheck, lint, or build verification was performed because Task 1.9 is documentation-only.
- **Diff review:** `git diff --check` passed; prior uncommitted documentation was preserved.

### Task 1.9 Decisions and Limitations

- **Proposed canvas topology:** One shared intro/home canvas; no site-wide ambient canvas; explicitly opened, independently owned Lab/Journal scenes; static Focus mode.
- **Proposed animation authorities:** CSS for simple UI; Motion where UI sequencing needs it; GSAP for selected cinematic DOM choreography; R3F for scene object/uniform values; browser native scrolling by default with optional route-scoped Lenis.
- **Proposed graphics stack:** R3F v9 candidate for installed React 19, subject to fresh peer/version/build verification before package selection. WebGL2 is the Three.js baseline documented here; WebGL unavailable/failure always retains static content.
- **Provisional values:** A/B/C quality labels, particle profiles, thresholds, DPR, and graphics budgets are not calibrated and need real-device profiling. Earlier Task 1.5 exact values are explicitly marked proposals.
- **Approval state:** ADR-009 and all Task 1.9 architecture decisions are proposed, not user-approved implementation choices.
- **Next-task readiness:** Local OpenNext and Workers runtime checks are complete. Production redeployment is the immediate checkpoint; see Section 17.

---

## 7. Task 1.10 Audit Record

- **Readiness:** Conditionally ready for Phase 2; this is not formal user sign-off of Task 1.3 or production readiness.
- **Checks:** `npm run typecheck`, `npm run lint`, `npm run build`, `npm ls --depth=0`, and `npm audit --json` passed. All 34 JSON files parsed; 198 Markdown files and 579 local links had no broken links; nine ADR identifiers were unique.
- **Limitations:** No tests are configured; the local Next build is not an OpenNext/Workers build. Browser, GPU, accessibility conformance, deployment and D1 tests were not run.
- **Full report:** [Phase 1 audit](../audits/phase-1/PHASE_1_AUDIT.md), [acceptance report](../audits/phase-1/PHASE_1_ACCEPTANCE_REPORT.md), [implementation backlog](./IMPLEMENTATION_BACKLOG.md), and [Codex handoff](./CODEX_IMPLEMENTATION_HANDOFF.md).
- **Next:** Phase 2 Foundation Verification, pending user review. Stop at that task's boundary.

## 8. Task 2.1 Foundation Record

- **Status:** Complete with limitations. Existing foundation settings were retained after verification; Node engine metadata and the environment example were corrected.
- **Runtime:** Node.js `24.19.0`, npm `12.0.2`; Next.js `16.4.6`, React/React DOM `19.3.0`, Tailwind CSS `4.3.3`, TypeScript `5.9.3`, ESLint `9.39.5`.
- **Verification:** `npm run typecheck`, `npm run lint`, `npm run build`, `npm ls --depth=0`, and `git diff --check` passed after changes. Development server started and `GET /` returned HTTP 200 with the expected placeholder HTML; server was stopped after the request.
- **Limits:** No test runner is configured. No browser rendering or Cloudflare/OpenNext compatibility test was performed. The local build is not deployment evidence.
- **Changes:** `package.json` and lockfile record Next.js' Node `>=20.9.0` minimum; `.env.example` no longer sets `NODE_ENV`. No dependency versions changed.
- **Next:** Task 2.2 Runtime Configuration. Stop here; do not implement later roadmap features.

## 9. Task 2.2 Runtime Configuration Record

- **Status:** Complete with limitations. Added site metadata, optional public URL validation, and an explicit server-only configuration parser that accepts values from a caller rather than assuming a Node process environment.
- **Dependency review:** Installed direct package tree is consistent; Node.js `>=20.9.0`, npm lockfile and npm scripts remain the baseline. No dependencies or versions changed. `npm audit --json` reported zero advisories across 432 entries on 2026-11-29.
- **Verification:** Public URL parser checks covered absent, valid development/production, invalid protocol/URL, credentials, query/fragment/path, localhost production, and redacted error behavior. Typecheck, lint, build, source/bundle secret scan, `npm ls --depth=0`, and `git diff --check` recorded for this task.
- **Limits:** No test runner is configured; no legal license compliance review was performed. Server environment parsing is uncalled until a server feature supplies runtime values. No Cloudflare binding or secret integration was implemented or verified.
- **Next:** Task 2.3 — Application Shell and Route Layouts.

## 10. Task 2.3 Application Layout Foundation Record

- **Status:** Implemented with limitations. Tasks 2.1 and 2.2 were reviewed; existing configuration and user changes were preserved.
- **Architecture:** One root document and metadata defaults; a separate public shell and Portfolio Studio shell under route groups. Route groups do not add URL segments. The public shell owns the public header, navigation, main, footer, and skip link; the Studio shell owns its own header, compact overview navigation, responsive sidebar/content grid, and skip link.
- **Admin boundary:** `/admin` is a static, data-free unavailable state because authentication is not implemented. It exposes no editing controls or private records. `noindex` is configured as crawler guidance only. No development bypass or Cloudflare Access integration was added. ADR-010 records this boundary.
- **Metadata and states:** Root title template uses `siteConfig`; the admin route has an absolute Studio title and `noindex,nofollow`. Public and admin route groups have lightweight status loading states and client error boundaries using the installed Next.js `retry()` API. Root global error has its own HTML document and stylesheet. Root not-found includes homepage recovery.
- **Accessibility and layout:** Semantic landmarks, keyboard skip-to-main, 44px minimum navigation/action targets, visible focus outlines, fluid containers, mobile-first reflow, and no motion effects. These are foundational implementations, not a WCAG conformance claim.
- **Verification:** `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. Build prerendered `/`, `/admin`, and `/_not-found`. HTTP route smoke requests timed out from the terminal and desktop browser environments; rendered route responses and viewport behavior therefore remain unverified.
- **Dependencies:** No packages or versions changed. No authentication, database, deployment configuration, or external service was added.
- **Next:** Task 2.4 remains pending. Task 1.3 creative-direction approval and the OpenNext/Wrangler compatibility gate remain separate project constraints.

## 11. Task 2.4 Codex Recovery & Shared Engineering Architecture Record

- **Migration & Recovery:** Development returned from OpenAI Codex to Google Antigravity on 2026-12-02. Local Codex session files under `%USERPROFILE%\.codex\` were inaccessible due to sandbox permissions; recovery used authoritative repository evidence (`CODEX_IMPLEMENTATION_HANDOFF.md`, `PHASE_2_TASKS.md`, `PROJECT_PROGRESS.md`, `ARCHITECTURE_DECISIONS.md`, and live source inspection). Tasks 2.1, 2.2, and 2.3 were verified complete with their documented limitations.
- **Shared Modules Implemented:**
  - `src/types/result.ts` & `src/types/common.ts`: Discriminated `Result<T, E>` union, `ValidationIssue`, `ValidationFailure`, `ValidationResult<T>`, and `PaginationMeta`.
  - `src/lib/errors/error-codes.ts`, `src/lib/errors/app-error.ts`, `src/lib/errors/normalize-error.ts`: Centralized 9-code `ERROR_CODES` taxonomy, `AppError` (separating `publicMessage` from `internalMessage`), and `unknown` error normalization.
  - `src/lib/validation/primitives.ts`: Pure runtime-neutral validators (`validateRequiredString`, `validateOptionalString`, `parseBoundedInteger`, `validateEnumValue`, `validateBooleanInput`, `validateSlug`, `validateSafeHttpUrl`, `validatePaginationParams`, `isLoopbackHostname`).
  - `src/constants/routes.ts` & `src/lib/routes/paths.ts`: Explicit separation of `IMPLEMENTED_PUBLIC_ROUTES` / `IMPLEMENTED_ADMIN_ROUTES` vs. `PLANNED_PUBLIC_ROUTES` / `PLANNED_ADMIN_ROUTES`, slug-validated detail path builders, and open-redirect-safe internal path validation.
  - `src/server/logging/logger.ts`, `src/server/errors/handle-server-error.ts`, `src/server/http/api-response.ts`: `server-only`-guarded JSON structured logger (primitive allowlist + defense-in-depth key redaction), `unstable_rethrow`-preserving server error handler, and Web `Response` JSON helpers for future Route Handlers.
- **Integrations & Deferred Helpers:** Updated `site.ts`, `public-env.ts`, `server-env.ts`, `public-shell.tsx`, `studio-shell.tsx`, `not-found.tsx`, `global-error.tsx`, `(public)/error.tsx`, and `(admin)/admin/error.tsx` to use canonical route constants, `AppError(INVALID_CONFIGURATION)`, and shared URL validation. Deferred `cn` (`clsx`/`tailwind-merge`) and date formatting libraries per zero-speculative-dependency policy until a consumer exists in Phase 5+.
- **Cloudflare Runtime Assumptions (Pending Phase 3 Verification):** All Task 2.4 modules use standard Web APIs (`URL`, `Response`, `Headers`, `encodeURIComponent`, `console.*` JSON logging) and Next.js `server-only` / `unstable_rethrow` with zero Node-only APIs (`fs`, `child_process`, `net`) and zero process-level request state. Compatibility with OpenNext on Cloudflare Workers remains an assumption until verified in Phase 3.
- **Limits & Dependencies:** Zero dependencies added or changed. No dedicated test framework is installed yet (Task 2.5); deterministic TypeScript-compiled Node checks validated all modules and boundaries. Rendered HTTP/browser checks for `/`, `/admin`, and error boundaries remain subject to local smoke verification.
- **Next:** Task 2.5 — Testing Infrastructure & Verification Baseline. Stop here; do not implement later roadmap features.

## 12. Task 2.5 Testing Infrastructure & CI Foundation Record

- **Status:** Complete with limitations (2026-12-02).
- **Test Runner & Dependencies:** Added `vitest@4.1.12` and `@vitest/coverage-v8@4.1.12` as `devDependencies` (selected over Vitest 5.x to preserve the declared Node `>=20.9.0` engine contract and `@types/node@^20` peer compatibility). Zero production dependencies added.
- **Test Suite & Coverage:** Added `vitest.config.mts` (Node environment, `@/*` alias, V8 coverage) and 9 test suites under `tests/unit/` and `tests/integration/` covering `Result`, `AppError`/normalization, validation primitives, route constants/redirect safety, env configuration, structured logging, `handleServerError` (mocked `next/navigation`), API JSON responses, and server/client execution boundaries. Caught and fixed a non-integer/null-body status validation edge case in `src/server/http/api-response.ts`.
- **Verification Results:** `npm run verify` exited `0` (`typecheck`: 0 errors; `lint`: 0 errors; `vitest run --coverage`: 9 files / 44 tests passed, 0 failed, 0 skipped, 98.36% statements / 94.39% branches / 100% functions / 98.35% lines across covered shared engineering modules; `next build`: static `/`, `/_not-found`, `/admin`; `scripts/smoke-test.mjs`: `/` 200, `/admin` 200 fail-closed + `noindex`, unknown route 404).
- **Security & Dependency Audit:** `npm audit --json` reported 0 production vulnerabilities (`prod: 17`) and 1 critical advisory (`GHSA-ghv9-86vm-4v8m` in pre-existing devDependency `eslint@9.39.5 -> cross-spawn@7.0.6`, unrelated to Vitest and not present in production).
- **CI Foundation & Limitations:** Created `.github/workflows/ci.yml` (`master` push/PR, `contents: read`, `npm ci`, `next typegen`, `typecheck`, `lint`, `test:coverage`, `build`, `test:smoke`). Not yet executed remotely on GitHub (no remote configured/pushed). OpenNext, Wrangler, D1, and Playwright browser tests remain deferred to Phase 3+.
- **Next:** See the 2026-12-07 audit checkpoint below for verified gates and the recommended next implementation task.

## 13. Task 2.6 & Task 2.6B Cloudflare Workers, D1 & Obsidian Homepage Record

- **Status:** Complete with limitations (2026-12-03).
- **Cloudflare & Workers Runtime:** Installed `@opennextjs/cloudflare@^1.20.19`, `wrangler@^4.170.0`, `drizzle-orm@^0.45.4`, and `drizzle-kit@^0.31.11`. Created `open-next.config.ts` (dummy cache overrides, zero R2/KV billing), `wrangler.jsonc` (local D1 `DB` binding + `ASSETS`), and `cf:*` scripts in `package.json`. Resolved the initial Workers HTTP 500 request-hang error by removing `cacheComponents` and `partialPrefetching` from `next.config.ts` (matching the OpenNext Cache Components warning); local `wrangler dev` preview now serves `GET /` (200), `/_next/static/...css` (200), `/admin` (200 fail-closed), and unknown routes (404).
- **Local D1 + Drizzle Integration:** Added `drizzle.config.ts`, `src/db/schema/site-settings.ts`, `src/db/schema/index.ts`, `server-only`-guarded `src/db/client.ts` (`getD1Binding`, `getDb`, `createDrizzleClient`), and `src/db/queries/site-settings.ts`. Generated `drizzle/0000_mysterious_puppet_master.sql`, applied idempotently to local Wrangler D1 (`living-portfolio-local`), verified real insert/select/update via `getPlatformProxy`, and added unit + server-boundary coverage in `tests/unit/db/client.test.ts` and `tests/integration/security/boundaries.test.ts`.
- **Obsidian Homepage & Navigation Shell:** Implemented Obsidian semantic OKLCH CSS tokens and `@theme inline` mappings in `src/app/globals.css`, `data-theme="obsidian"` in `src/app/layout.tsx`, `src/app/icon.svg`, refined `PublicShell` (`src/components/layout/public-shell.tsx`) + accessible `MobileNavDrawer` (`src/components/navigation/mobile-nav-drawer.tsx`), static `PolyhedralLatticeSvg` (`src/features/identity/components/polyhedral-lattice-svg.tsx`), and 6-chapter `HomepageChapters` (`src/features/identity/components/homepage-chapters.tsx`) using honest architecture/milestone states without fabricated metrics or external font requests.
- **Browser & Responsive Audit:** Verified rendered pages in headless Chrome (`1440x900`, `768x1024`, `390x844`, `320x700`) with zero horizontal overflow, zero console/page errors, working keyboard skip link and mobile menu Escape handling, and preserved `/admin` fail-closed state.
- **Limitations:** Multi-experience theme switching (Canvas, Terminal, Blueprint, Focus), Three.js WebGL lattice, Cloudflare Access auth for `/admin`, and remote Cloudflare resource provisioning/deployment remain deferred to later milestones. Dev/tooling dependency `npm audit` reports moderate/high advisories inside upstream `drizzle-kit`/`@opennextjs/aws`/`wrangler` dev trees (`esbuild`, `terser`, `ws`/`miniflare`).

## 14. Critical Fix — Route Loading States & From Thought to Creation Intro Record

- **Status:** Complete with limitations (2026-12-07).
- **Root Cause:** `src/app/(public)/loading.tsx` and `src/app/(admin)/admin/loading.tsx` held unstyled Task 2.3 placeholders (`text-neutral-300` / `text-neutral-700`) never activated on static `/`, while the first-visit "From Thought to Creation" introductory experience (`src/features/identity/intro/`) was specified in `docs/design/intro/` without any runtime implementation.
- **Changes Implemented:**
  - Upgraded `src/app/(public)/loading.tsx` and `src/app/(admin)/admin/loading.tsx` using semantic design tokens (`bg-bg-base`, `bg-bg-surface`, `border-border-subtle`, `text-text-primary`) and Studio shell framing.
  - Implemented deterministic intro state machine & timeline (`src/features/identity/intro/state.ts`), safe versioned storage & eligibility logic (`src/features/identity/intro/preferences.ts`), single-owner lifecycle controller (`src/features/identity/intro/controller.ts`), DOM/SVG progressive lattice stage (`src/features/identity/intro/intro-stage.tsx`, `src/features/identity/components/intro-lattice-stage-svg.tsx`), and in-place replay controls (`intro-events.ts`, `intro-replay-button.tsx`).
  - Integrated `<IntroExperienceGate />` into `src/app/(public)/page.tsx` keeping SSR homepage content, `/admin` fail-closed isolation, React Strict Mode safety, 350ms readiness deadline fallback, 5s hard maximum safety cap, and zero extra dependencies.
- **Limitations:** The introductory experience currently renders a progressive SVG/CSS representation of the Evolving Polyhedral Lattice rather than Three.js/R3F WebGL scenes, and Obsidian remains the only active CSS theme palette in `src/app/globals.css`.

## 14. Codex Recovery Audit Record — 2026-12-07

- **Checkpoint:** Last Codex task in the handoff is 2.3; the repository records Antigravity Tasks 2.4–2.6B afterward. The Antigravity state directory exists, but a scoped search for this workspace path did not locate matching session text; this audit relies on repository records and live evidence.
- **Actual product scope:** Only `/` and `/admin` are implemented application pages. The homepage has six real static chapters and a vector lattice. Other public routes, API endpoints, authentication, CMS workflows, and content repositories are absent. Obsidian is the only implemented theme; the other four remain specifications. No Three.js, R3F, GSAP, Motion, Lenis, Zustand, Tiptap, Shiki, or React Flow dependencies are installed.
- **Database scope:** One local D1 `site_settings` table, Drizzle schema, migration and read/upsert module exist. Local Wrangler confirms the table, migration state, and one seeded settings row; no project/article CRUD or remote DB exists.
- **Current verification:** `npm run verify` exit 0 (48 tests/10 files; coverage above); `npm run cf:build` exit 0; local Worker route/CSS checks passed; responsive browser review completed at 320/390/768px and default desktop. `npm audit` current results and no-fix decision are recorded above. `git diff --check` reports trailing whitespace in the existing modified `docs/workflows/TESTING_STRATEGY.md` line 3. No source was edited during this audit.
- **MCP/skills:** Gravitas, dependency audit, security audit, code review checklist, systematic debugging, architecture, accessibility, and frontend review instructions were consulted/applied. Browser automation was used. Cloudflare documentation/API, GitHub, and REA tools were discoverable; no Cloudflare or GitHub remote resources were accessed. Context7 was unavailable.
- **Next checkpoint:** Remediate current dependency advisories and rerun `npm run verify`, `npm run cf:build`, and local Worker smoke checks before enabling any CMS/auth surface. Then implement server-verified administrative authorization before exposing data/actions. Task 1.3 approval and Cloudflare account-specific setup remain independent decisions.

## 16. Always-Play Welcome Upgrade & Replay Button Removal — 2026-12-07

- **Status:** Complete with limitations (2026-12-07).
- **Changes Implemented:**
  - Deleted `intro-replay-button.tsx` and `intro-events.ts`, removed `Replay introduction` from `src/features/identity/components/homepage-chapters.tsx` (preserving clean spacing between `Explore Selected Work` and `Inspect Developer Lab`), and removed replay state/events from `state.ts`, `controller.ts`, and `intro-stage.tsx`.
  - Refactored `preferences.ts` and `controller.ts` to play the Apple-Hello-inspired welcome animation automatically once per eligible `/` document load (fresh visit, normal refresh, hard refresh, returning visitor with legacy `lp_intro_preferences`, new tab), while bypassing internal same-document client navigation, `prefers-reduced-motion: reduce`, `focus` theme, and non-`/` routes (`/admin`, subroutes).
  - Added synchronous `<head>` pre-paint style guard (`#lp-intro-prepaint` with automatic `1.2s` CSS safety keyframe) in `src/app/(public)/page.tsx` cleared by `IntroExperienceGate` on mount so the homepage never flashes before the overlay without mutating `<html>` attributes or causing hydration warnings.
- **Verification:** Updated `tests/unit/intro/intro-lifecycle.test.ts` and intro workflow/design specs (`FIRST_VISIT_BEHAVIOR.md`, `INTRO_PERSISTENCE_STRATEGY.md`, `SKIP_AND_REPLAY_UX.md`, `CODEX_IMPLEMENTATION_HANDOFF.md`). Verified via Playwright across initial load, multiple consecutive refreshes, hard refresh, new tab, returning visitor storage, Skip + refresh, internal navigation, mobile/desktop viewports (`320px`, `390px`, `768px`, `1440px`), reduced motion, `npm run verify`, and `npm run cf:build` + local Worker probe.

## 17. Production Deployment Recovery — 2026-12-07

- **Status:** Local application build and Worker preview verified; production deployment remains blocked. The existing Cloudflare Worker `saksham-shakya-portfolio` is assigned to `sakshamshakya.in`, but a live HTTPS request returned HTTP 200 with body `Hello world`; Cloudflare reports its deployed script is a dashboard template with no application assets or bindings.
- **Build failure recovered:** The previous Cloudflare build cloned a Vite 5.4.21 seed project and failed at Wrangler's Vite auto-configuration prompt (Vite 6.0.0 minimum). The configured GitHub repository is absent from the authenticated owner account and its URL returns 404. No repository was created.
- **Build configuration:** Existing Cloudflare Workers Builds settings now invoke `npm run cf:build` and `npm run cf:deploy`, with `NEXT_PUBLIC_APP_URL=https://sakshamshakya.in`. `wrangler.jsonc` targets the existing Worker and has no production D1 binding; `wrangler.local.jsonc` isolates local preview/D1. Added `cf:deploy` and `deploy` scripts. These changes do not prove a remote build or deployment.
- **Verification:** `npm run verify` passed: 12 test files, 60 tests, no failures/skips; typecheck, lint, Next build, coverage, and 15 route smoke checks passed. `npm run cf:build` passed and produced `.open-next/worker.js`. `npm run cf:deploy -- --dry-run` passed for the named existing Worker (5,304.79 KiB uncompressed upload estimate; no upload). Local Wrangler preview with the production-shaped config returned 200 for `/`, CSS, JS, `/work`, `/about`, `/blog`, `/lab`, `/contact`, `/resume`, and `/admin`; unknown route returned 404.
- **Remaining blockers:** The configured GitHub repository is missing, so Cloudflare cannot clone it. Local Wrangler is unauthenticated. `wrangler login` requested broad account scopes and was canceled before authorization; no local deployment credential was created. The account has no portfolio D1 database. Production remains on `Hello world`; no deployment, D1 creation, migration, repository creation, or push occurred.
- **Security and limits:** `npm audit --omit=dev` reports 7 advisories (4 moderate, 3 high); no automatic fix was applied. OpenNext reports incomplete Windows support and recommends WSL. Local Worker checks do not establish remote production behavior.
- **Next action:** Restore the already configured GitHub repository under the expected owner (or provide the correct existing repository), then authorize deployment to the existing Worker with a least-privilege credential. After that, trigger one Cloudflare build/deploy and verify the live domain and static assets. Keep D1 unbound until a production database is explicitly provisioned.

## 18. Multi-Page Portfolio & Visual Redesign — 2026-12-07

- **Status:** Complete with honest-state boundaries.
- **Changes Implemented:**
  - Updated `src/config/site.ts` and `src/constants/routes.ts` to introduce Saksham Shakya (`Always Building`) and elevate `/`, `/about`, `/work`, `/work/[slug]`, `/blog`, `/blog/[slug]`, `/lab`, `/lab/[slug]`, `/now`, `/contact`, and `/resume` to `IMPLEMENTED_PUBLIC_ROUTES` while keeping unimplemented secondary routes (`/changelog`, `/uses`, `/guestbook`, `/settings`, `/search`) out of active navigation.
  - Authored typed local domain content modules (`src/features/identity/data/profile.ts`, `src/features/projects/data/projects.ts`, `src/features/journal/data/articles.ts`, `src/features/lab/data/experiments.ts`), dynamic `src/app/sitemap.ts` (excluding `/admin`), custom project SVG previews (`ProjectPreviewArtwork`), and honest contact/printable résumé views (`PrintResumeButton`).
  - Redesigned `PublicShell` (`src/components/layout/public-shell.tsx`), `PrimaryNavLinks` (`src/components/navigation/primary-nav-links.tsx`), `MobileNavDrawer` (`src/components/navigation/mobile-nav-drawer.tsx`), `RouteTransition` (`src/experience/transitions/route-transition.tsx`), unboxed `PolyhedralLatticeSvg`, and `HomepageChapters` (`src/features/identity/components/homepage-chapters.tsx`) — removing Phase telemetry chrome, decorative `Obsidian Mode` header pills, and infrastructure specs from the footer while preserving the automatic Apple-Hello-inspired welcome overlay on fresh `/` loads.
  - Built interactive client islands for `/work` (`WorkShowcaseGrid` category tabs) and `/lab/[slug]` (`LatticeExplorer` interactive 3D-to-SVG projection + `OklchSurfaceInspector`).
- **Verification:** `npm run verify` passed (`typecheck`, `eslint`, 12 Vitest test files / 60 tests, Next.js build of 23 static/SSG routes, 16 HTTP smoke checks), `npm run cf:build` built `.open-next/worker.js`, and Playwright verified settled desktop/mobile viewports (`320px`–`1920px`), opaque mobile drawer, interactive controls, client routing, Back/Forward, and zero console errors on valid routes.
- **Limitations:** Contact messages are not yet backed by Turnstile + D1 inbox endpoints (honest status explanation rendered instead of a fake form); external social URLs and static PDF downloads remain omitted until verified user-supplied links/assets exist; `procedural-vertex-field` remains documented as a planned WebGL concept.

## 19. Major UI/UX Refinement — Creative Direction, Fluid Typography & Project Visuals — 2026-12-07

- **Status:** Complete with verified browser evidence.
- **Root Causes Diagnosed (Before Audit):** Desktop `h1` was constrained to `60px` (`36px` mobile) inside a `1200px` wrapper (`heroHeight: 616px`, `pageHeight: 3953px` desktop / `7262px` mobile), while `ProjectPreviewArtwork` rendered generic geometric SVG icons inside oversized grid frames and sections repeated full-subpage content vertically.
- **Changes Implemented:**
  - Expanded semantic editorial container system (`--container-editorial: 85rem`, `editorial-container`) and fluid clamp-based type tokens (`text-hero-display` scaling up to `100px` desktop, `text-editorial-lead` up to `40px`, `text-section-heading` up to `46px`) in `src/app/globals.css`.
  - Upgraded `PolyhedralLatticeSvg` (`src/features/identity/components/polyhedral-lattice-svg.tsx`) to an unboxed, pointer-damped 3D-to-2D mathematical projection in pure TypeScript + SVG with static `prefers-reduced-motion` equilibrium and responsive mobile sizing.
  - Replaced generic SVG placeholder icons in `ProjectPreviewArtwork` (`src/features/projects/components/project-preview-artwork.tsx`) with verified `16:10` UI previews sourced from authorized Stitch projects (`statiq-nextgen-preview.jpg`, `apna-rooms-tenant.jpg`, `apna-rooms-preview.jpg`, `brainstorm-club-preview.jpg`, `brainstorm-emblem.png`) and the live application (`living-portfolio-preview.jpg`), configured with `images: { unoptimized: true }` in `next.config.ts`.
  - Streamlined `HomepageChapters` (`src/features/identity/components/homepage-chapters.tsx`) and refined all public pages (`/about`, `/work`, `/work/[slug]`, `/blog`, `/blog/[slug]`, `/lab`, `/lab/[slug]`, `/now`, `/contact`, `/resume`, `not-found.tsx`), plus ensured subroute entries mark `markDocumentIntroBypassedOnSubroute()` so internal `<Link href="/">` navigation does not replay the intro.

## 20. Fullscreen Introduction Isolation & Transition Fix — 2026-12-07

- **Status:** Complete and verified frame-by-frame.
- **Root Causes Diagnosed:**
  1. `.archive-grid-surface` in `src/app/globals.css` applied `mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.12))` directly to the fullscreen intro container in `src/features/identity/intro/intro-stage.tsx`, making the entire overlay translucent over the page behind it.
  2. `state.ts` (`homepage-reveal`) kept `Always Building.` + `IntroLatticeStageSvg` rendered while `intro-stage.tsx` faded the outer container (`opacity-0`), crossfading intro content directly across `Saksham Shakya` and the homepage lattice.
  3. The overlay mounted inside `<main>` rather than a top-level body portal, and `#public-app-shell` lacked `inert`/`aria-hidden` interaction isolation during active playback.
- **Changes Implemented:**
  - Added `.intro-overlay`, opaque `.intro-backdrop`, separate `.intro-grid-layer`, `.intro-foreground`, `--layer-intro: 9999`, and paused background lattice idle animation (`[data-intro-active="true"]`) in `src/app/globals.css`.
  - Updated `IntroExperienceGate` (`src/features/identity/intro/intro-stage.tsx`) to mount `.intro-overlay` onto `document.body` via React `createPortal`, manage `#public-app-shell` (`inert`, `aria-hidden`, `data-intro-active`) and `body` scroll locking cleanly, and remove `#lp-intro-prepaint` once the portal is mounted.
  - Added explicit `foreground-exit` (`4150ms–4450ms`) in `src/features/identity/intro/state.ts` so all intro text, SVG lattice, and Skip button exit cleanly while the opaque backdrop stays at `opacity: 1` before `homepage-reveal` (`4450ms–4800ms`) fades out the backdrop alone.
- **Verification:** Updated `tests/unit/intro/intro-lifecycle.test.ts`; `npm run verify` (`12` test files / `61` tests, `next build`, `16` HTTP smoke checks), `npm run cf:build`, `git diff --check`, and frame-by-frame Playwright sequence captures (`seq-1`–`seq-8`, `320px`–`1920px`, returning visitor, Skip + refresh, internal navigation) passed with `0` console errors.

## 21. Major Creative Redesign — Canvas Light Theme & Interactive 3D Motion — 2026-12-08

- **Status:** Complete with verified browser, accessibility contrast, and OpenNext Worker builds.
- **Changes Implemented:**
  - Switched `siteConfig.defaultExperience` and intro/prepaint defaults (`src/config/site.ts`, `src/features/identity/intro/preferences.ts`, `controller.ts`, `intro-stage.tsx`, `src/app/(public)/page.tsx`, `src/app/icon.svg`) from dark **Obsidian** to **Canvas — The Living Editorial** (`#F7F6F2` warm archival paper, `#FFFFFF` cards, `#EFECE4` sunken wash, `#191917` graphite ink, `#B93813`/`#972B0C` AA text vermilion + `#D94D24` graphic vermilion accents, `#E3E1D9` hairline borders), while preserving **Obsidian** via an interactive `ThemeExperienceToggle` (`src/features/identity/components/theme-experience-toggle.tsx`, `useSyncExternalStore` + `lp_theme` persistence, zero SSR hydration warnings).
  - Bundled self-hosted variable typography via `@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`, `@fontsource-variable/newsreader` (opsz + italic), and `@fontsource-variable/jetbrains-mono` in `src/app/layout.tsx`, plus crisp `lucide-react` UI icons (`0` external Google Fonts network requests).
  - Built an interactive WebGL2 Three.js **Evolving Polyhedral Lattice** hero sculpture (`src/features/identity/components/polyhedral-lattice-canvas.tsx`, dynamically loaded `ssr: false` inside `polyhedral-lattice-hero.tsx`) pairing an icosahedral wireframe, dual dodecahedral core, orbital drafting equator, adaptive particle constellation, pointer damping, live theme re-tinting, visibility/offscreen pause, resource disposal, and automatic fallback to `PolyhedralLatticeSvg` on `prefers-reduced-motion`, `focus` mode, or WebGL context loss.
  - Added scoped GSAP hero reveal (`EditorialHeroReveal`) and Motion surface lift (`EditorialMotionSurface`) in `src/features/identity/components/editorial-hero-reveal.tsx` respecting reduced motion and never trapping SSR elements invisible, and redesigned `HomepageChapters` & `WorkShowcaseGrid` into an asymmetric spotlight + 3-column curated editorial gallery (`living-portfolio-preview.jpg` updated to reflect the Canvas light interface).
  - Updated all public subpages and error boundaries (`/work`, `/work/[slug]`, `/about`, `/blog`, `/blog/[slug]`, `/lab`, `/lab/[slug]`, `/now`, `/contact`, `/resume`, `not-found.tsx`, `(public)/error.tsx`, `skip-to-content.tsx`, `print-resume-button.tsx`) to use semantic WCAG-AA tokens (`text-on-accent`, `status-success`, `text-accent-primary`).
- **Verification:** Updated `tests/unit/config/env-config.test.ts` and `tests/unit/intro/intro-lifecycle.test.ts`; Playwright verified Canvas intro frames, Canvas settled desktop (`1440px`) + mobile (`390px`), `0` console/page errors, `0` horizontal overflow across `320`–`1920px`, `prefers-reduced-motion` static fallback, Canvas ↔ Obsidian toggle without resetting the scene, and non-replaying internal navigation; followed by fresh `npm run verify`, `npm run cf:build`, and `git diff --check`.

## 22. Neon Auth Admin Provisioning, Object Storage & Mailer Foundations — 2026-12-08

- **Status:** Backend infrastructure foundations provisioned and tested; `/admin` login UI paused per user direction until Turnstile & email secrets are supplied in `.env`.
- **Changes Implemented:**
  - Installed `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`, `dotenv`, `@neondatabase/serverless`, `nodemailer`, and `@types/nodemailer`; normalized `.env.example` with non-secret templates (`JWKS_URL`, `AWS_S3_BUCKET`, `SMTP_*`, Turnstile).
  - Provisioned the `living-portfolio-media` bucket in Neon Object Storage (`ap-southeast-1`, path-style S3) and verified live presigned PUT/GET/DELETE round-trips.
  - Registered the verified `admin` account via Neon Auth (`Auth_URL`) and elevated `role = 'admin'`, `emailVerified = true` inside `neon_auth."user"` (`neon_db`).
  - Added strictly `"server-only"` server modules: `src/server/storage/s3-client.ts`, `src/server/storage/presign.ts`, `src/server/db/neon.ts`, and `src/server/email/mailer.ts` (`nodemailer` over ports `465`/`587`), plus unit tests in `tests/unit/server/storage-and-mailer.test.ts`.
- **Cloudflare Workers Email Constraints Verified:** Cloudflare Workers hard-blocks Port `25`; Ports `465`/`587` are reachable via `cloudflare:sockets`, while standard `nodemailer` Node TCP streams only execute in Node.js server runtimes (not Cloudflare Workers V8 isolates). Local TCP probes to `smtp.gmail.com` ports `465` and `587` succeeded (`102ms` / `15ms`).
- **Verification:** `npm run verify`, `npm run cf:build`, and `git diff --check` executed after final edits. `/admin` remains fail-closed unavailable until `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, and email credentials are provided.

## 23. Fail-Closed `/admin` Route with Neon Auth, Turnstile, Gmail OTP & Neon S3 Studio — 2026-12-08

- **Status:** Complete and verified (`npm run verify`, `npm run cf:build`, Playwright gate inspection).
- **Changes Implemented:**
  - Built Web Crypto + Turnstile + Neon Auth server authentication modules (`src/server/auth/turnstile.ts`, `src/server/auth/session.ts`, `src/server/auth/otp.ts`, `src/server/auth/neon-auth.ts`, `src/server/auth/request-origin.ts`) backed by `public.admin_otp_challenges` and `neon_auth."user"` in `neon_db`.
  - Implemented two-step admin auth API endpoints (`/api/admin/auth/request-otp`, `/api/admin/auth/verify-otp`, `/api/admin/auth/logout`) using Cloudflare Turnstile siteverify, Neon Auth password verification, rate-limited 6-digit salted SHA-256 OTP emailed via Nodemailer, and signed `HttpOnly` cookie sessions (`lp_admin_session`).
  - Implemented fail-closed S3 storage API routes (`/api/admin/storage/objects`, `/api/admin/storage/presign-upload`, `/api/admin/storage/presign-download`, `/api/admin/storage/object`) gated on `requireAdminSession()`.
  - Built `/admin` (`src/app/(admin)/admin/page.tsx` `force-dynamic`, `noindex`), `TurnstileWidget`, `AdminLoginGate`, `AdminStudioDashboard`, and `AdminStoragePanel` inside `src/features/admin/components/`.
- **Verification:** Added `tests/unit/server/admin-auth.test.ts`, updated `scripts/smoke-test.mjs` to assert unauthenticated `/admin` login gate and `401` on `/api/admin/storage/objects`, and ran `npm run verify`, `npm run cf:build`, `git diff --check`, plus Playwright inspection of `/admin`.

## 24. Portfolio Studio Auth Redesign & Login Error Resolution — 2026-12-08

- **Status:** Complete with documented live SMTP credential limitation.
- **Root Cause Resolved (`"An unexpected error occurred."`):**
  - Unhandled non-`AppError` throws (such as Nodemailer `535-5.7.8 Username and Password not accepted`, raw Turnstile JSON parse errors, or transient Neon HTTP/SQL failures) previously reached `apiErrorFromUnknown` as `INTERNAL_ERROR` (`500`).
  - Wrapped Neon SQL lookups (`src/server/db/neon.ts`), Neon Auth 5xx checks (`src/server/auth/neon-auth.ts`), Turnstile JSON parsing/action/expiry checks (`src/server/auth/turnstile.ts`), OTP storage queries (`src/server/auth/otp.ts`), and SMTP `535 EAUTH` failures (`src/server/email/mailer.ts`) with typed `AppError` messages.
  - **Live SMTP blocker remaining:** Direct `nodemailer` `transporter.verify()` against `smtp.gmail.com:465` confirms the current `.env` `SMTP_PASS` is rejected by Google (`535-5.7.8 BadCredentials`). Real OTP email delivery requires updating `.env` with an active Google App Password for `sakshamshakya231@gmail.com`.
- **Architecture & Security Separation:**
  - Removed `StudioShell` from `src/app/(admin)/admin/layout.tsx` (preserving `noindex,nofollow`) and moved `loading.tsx` inside `(workspace)/loading.tsx`.
  - Split `/admin` into dedicated route groups:
    - `src/app/(admin)/admin/(auth)/login/page.tsx` (`force-dynamic`, redirects authenticated sessions to `/admin`, isolated full-bleed Canvas auth layout free of workspace sidebar chrome).
    - `src/app/(admin)/admin/(workspace)/layout.tsx` & `page.tsx` (`force-dynamic`, enforces `getVerifiedAdminSession()` server-side and redirects unauthenticated requests via true HTTP `307` to `/admin/login`).
  - Added signed `HttpOnly` `lp_admin_pending` cookie helpers in `src/server/auth/session.ts` (strictly isolated from `lp_admin_session`), `src/lib/auth/mask-email.ts`, `verifyOtpChallengeDetailed` (distinguishing `invalid` / `expired` / `locked`), plus `/api/admin/auth/resend-otp` and `/api/admin/auth/cancel-otp`.
- **Canvas Split-Screen UI Implemented:**
  - Built `AuthLatticeArtwork`, `OtpDigitInput`, upgraded responsive `TurnstileWidget` (`compact` < 380px, `flexible` >= 380px, retry/expired states), and `AdminLoginExperience` in `src/features/admin/components/` (removing superseded `admin-login-gate.tsx`). Step 1 (`/admin/login` credentials) excludes Turnstile cleanly; Step 2 (`Verify your identity`) reveals Turnstile automatically upon entering the 6th OTP digit and auto-submits `/api/admin/auth/verify-otp` (which enforces `verifyTurnstileToken(..., expectedAction: "admin_verify_otp")`) as soon as verification completes.
- **Verification:** Expanded `tests/unit/server/admin-auth.test.ts` and `tests/unit/routes/routes.test.ts`, updated `scripts/smoke-test.mjs`, ran `npm run verify`, `npm run cf:build`, `git diff --check`, and audited rendered `/admin/login` (plus mocked Step 2 OTP screen & live `/` Canvas check) in Playwright across `320px–1920px` with zero overflow.

## 25. Major Portfolio Studio Upgrade — CMS Dashboard, Tiptap Blog Editor & Responsive Administration — 2026-12-09

- **Status:** Complete and verified (`npm run verify`, `npm run cf:build`, `git diff --check`, and full-stack Playwright E2E across `320px–2560px`).
- **Database, Security & Media Architecture:**
  - Provisioned idempotent Neon Postgres CMS schema (`public.cms_articles`, `cms_projects`, `cms_media`, `cms_activity`, `cms_site_profile`) with non-duplicate one-time seeding in `src/server/cms/schema.ts`, plus strict `"server-only"` modules (`src/server/cms/{articles,projects,media,profile,overview,activity,system-health,shiki}.ts`).
  - Preserved Neon Auth (`neon_auth."user"`), Turnstile + Email OTP authentication, and Neon Object Storage (`living-portfolio-media` S3); added server-side S3 `HeadObject` + `Range: bytes=0-15` magic-byte signature validation (`commitUploadedMedia`), reference checking before deletion, ephemeral presigned-URL rejection, and a safe public proxy at `/api/media/[...key]` with `X-Content-Type-Options: nosniff`.
  - Built strict Tiptap JSON validator & schema sanitizer (`src/lib/cms/{types,slug,document}.ts`) rejecting dangerous links (`javascript:`/`data:`), unknown nodes, and ephemeral S3 signatures, alongside fail-closed API endpoints under `/api/admin/{articles,projects,media,profile}`.
- **Portfolio Studio Workspace & Tiptap Blog Editor:**
  - Redesigned `StudioShell` (`src/components/layout/studio-shell.tsx`, collapsible desktop sidebar + tablet compact mode + mobile drawer, header breadcrumbs, account menu, toast provider) in the neutral editorial CMS palette (`#F7F8F6` base, `#FFFFFF` cards, `#25372D` primary action ink) and implemented all workspace routes (`/admin`, `/admin/blog`, `/admin/blog/new`, `/admin/blog/[id]/edit`, `/admin/blog/[id]/preview`, `/admin/projects`, `/admin/projects/new`, `/admin/projects/[id]/edit`, `/admin/media`, `/admin/experiments`, `/admin/activity`, `/admin/profile`, `/admin/seo`, `/admin/settings`, `/admin/settings/security`, `/admin/settings/system`).
  - Built `BlogRichEditor` (`immediatelyRender: false`, StarterKit + Underline + Link + Highlight + TextAlign + Image + TaskList/TaskItem + Table + Placeholder + CharacterCount + custom `CalloutExtension`, wrapped formatting toolbar, floating `BubbleMenu`, `/` slash commands, syntax-tagged code blocks, media picker) and `BlogArticleWorkspace` (debounced autosave with `revisionRef` + `expectedRevision` concurrency lock, focus mode, protected preview, publish/unpublish/archive/duplicate/delete workflow, and SEO preview drawer).
  - Connected public `/`, `/blog`, `/blog/[slug]`, `/work`, `/work/[slug]`, and `/sitemap.xml` directly to live Postgres CMS data with WASM-free Shiki JS regex highlighting (`@shikijs/langs/*` + `@shikijs/themes/github-dark-default`, pure React JSX tokens with zero `dangerouslySetInnerHTML`, copyable code blocks, and true HTTP `404` on drafts/missing slugs after removing `(public)/loading.tsx`).
- **Verification & Notes:** Added `tests/unit/cms/cms-security-and-schema.test.ts`; `npm run verify` (`15` test files / `75` tests, `typecheck`, `lint`, `next build`, `25` smoke checks), `npm run cf:build`, `git diff --check`, and Playwright E2E verified zero runtime errors, zero horizontal overflow across `320px–2560px`, full article draft -> preview -> publish -> public Shiki verify -> unpublish (`404`) -> delete cleanup, and live system probes (`Neon Postgres`, `Neon Auth`, `Object Storage S3`, `Email OTP Delivery` operational; authenticated browser E2E used a temporary signed `lp_admin_session` cookie bound to the verified admin record in Postgres with no app auth bypass).

## 26. Blog Editor UI Redesign, Scrollbar-Free Grouped Toolbar & Unified Writing Canvas — 2026-12-09

- **Status:** Complete and verified (`npm run verify`, `npm run cf:build`, `git diff --check`, and before/after Playwright browser measurements across `320px–2560px`).
- **Root Causes Diagnosed (Baseline Measurement):**
  - The prior editor stacked 3 separate bordered cards (`Cover`, `Title + Subtitle`, and `Tiptap Body`) alongside an `xl:` permanently open `352px` right settings rail and rendered 23 flat controls inside a single toolbar (`84px` multi-row on `1440px`, `156px` on `390px`, previously requiring horizontal overflow scrolling).
- **Changes Implemented:**
  - **Studio Focus Coordination (`src/features/admin/components/studio-focus-context.tsx`, `src/components/layout/studio-shell.tsx`):** Added shared `StudioFocusProvider` / `useStudioFocus()` so entering Focus Mode hides the Studio sidebar and top navigation cleanly while preserving mounted editor state, unsaved drafts, save status, formatting controls, and a top-bar `Exit focus` action.
  - **Grouped Scrollbar-Free Formatting Toolbar (`src/features/admin/components/blog-rich-editor.tsx`):** Eliminated horizontal scrolling (`overflow-x-auto` removed) and organized all 23 formatting commands into grouped controls with accessible popovers (`History`, `Text structure`, inline formatting, `Alignment`, `Lists & checklists`, `+ Insert`, and `More formatting`), roving ArrowLeft/ArrowRight/Home/End keyboard navigation inside `role="toolbar"`, `onMouseDown` selection preservation, contextual Code Language / Table / Image sub-bars, floating `BubbleMenu`, and `/` slash commands. Renders on a single `32px` row across `390px–2560px` (`66px` compact two-row wrap at `320px–360px`) with `0px` scroll overflow everywhere.
  - **Unified Editorial Canvas & Collapsible Publishing Drawer (`src/features/admin/components/blog-article-workspace.tsx`, `src/app/globals.css`):** Replaced separate bordered cards with a cohesive `max-w-[840px]` editorial writing sheet (`726px` ProseMirror measure), restrained `+ Add cover image` ghost trigger / proportionate `aspect-[21/9]` figure, auto-expanding borderless multiline title & Newsreader serif subtitle (`syncAutoHeight` synced on input + window resize), compact `3.25rem` single-row sticky editor action bar (`Ctrl+S` save, Preview, Publish/Update Live, Focus, Settings, More actions), and collapsible Publishing & SEO accordion panel (`settingsOpen` collapsed by default; docked `360px` on `xl+` and accessible slide-over dialog with `Escape`/backdrop close on `< xl`) preserving unsaved values across open/close and Focus Mode toggles.
- **Verification:** Added `tests/unit/cms/editor-ui-invariants.test.ts`; passed `npm run verify` (`15` test files / `77` tests), `npm run cf:build` (`.open-next\worker.js`), `git diff --check`, and live Playwright E2E verifying desktop/mobile/focus/settings screenshots, title auto-growth, settings/focus state retention, preview, publish, public `/blog/[slug]` 200 render, unpublish 404 privacy, UI delete cleanup, `0px` horizontal overflow (`320px–2560px`), and `0` console/page/HTTP errors.

## 27. Production Cloudflare Worker Credentials, Plaintext Bindings & Build Variables — 2026-12-09

- **Status:** Secrets & variables uploaded and live on `portfolio`; interactive real-admin OTP login + authenticated CMS check pending interactive Turnstile/OTP sign-in on `https://sakshamshakya.in/admin`.
- **Target & Git Hygiene Verification:**
  - Verified live Cloudflare account (`Sakshamshakya231@gmail.com's Account`, `78cf022d8c1caf5575a4cda5c4ab8be3`): `saksham-shakya-portfolio` does not exist (`404`), while **`portfolio`** serves `https://sakshamshakya.in` (`production`) and connects to `Sakshamshakya319/Portfolio` (`master`).
  - Added `.dev.vars*` and `!.dev.vars.example` to `.gitignore` and verified `.env`, `.env.secrets`, and `.dev.vars` are ignored and untracked.
- **Configuration & Secret Upload:**
  - Created validated `.env.secrets` JSON (keys only, zero secret values printed), uploaded all `8` runtime secrets via `npx wrangler secret bulk .env.secrets --name portfolio` (`neon_db`, `Auth_URL`, `AWS_ENDPOINT_URL_S3`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `SMTP_USER`, `SMTP_PASS`, `TURNSTILE_SECRET_KEY`), verified via `npx wrangler secret list --name portfolio`, and securely deleted `.env.secrets`.
  - Updated `wrangler.jsonc` (`name: "portfolio"`, `"keep_vars": true`, non-secret `"vars": { NEXT_PUBLIC_APP_URL, NEXT_PUBLIC_TURNSTILE_SITE_KEY, AWS_REGION, AWS_S3_BUCKET, SMTP_HOST, SMTP_PORT }`), applied those `6` `plain_text` bindings onto `portfolio` settings while inheriting `ASSETS` and all `8` `secret_text` entries, and configured `NEXT_PUBLIC_APP_URL` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` on Cloudflare Workers Builds trigger `85d9c229-aa1f-4445-ae3d-c375296988ef`.
- **Verification:** Live `https://sakshamshakya.in` returned `200` on `/`, `/blog`, `/blog/edge-first-nextjs-boundaries`, `/work/living-portfolio`, `/admin/login` (with live Turnstile site key injected cleanly via SSR), `404` on nonexistent blog slugs, `307` on `/admin`, `401` on unauthenticated `/api/admin/articles`, and `401 "Invalid email or password."` on a negative `POST /api/admin/auth/request-otp` probe (verifying live Worker access to `neon_db` & `Auth_URL`). Local `workerd` (`unstable_dev`, `2026-11-29`, `nodejs_compat`) established a TLS connection to `smtp.gmail.com:465` (`220 smtp.gmail.com ESMTP` banner); full production Gmail OTP email send and interactive Turnstile + OTP sign-in on `https://sakshamshakya.in/admin` require interactive browser completion.

## 28. Cloudflare Email Routing & OTP Email Recovery — 2026-12-09

- **Cloudflare Email Routing:** Confirmed `sakshamshakya.in` routing is enabled, with verified admin Gmail destination and active `security@` and `contact@` forwarding rules. Catch-all remains disabled. Existing MX, SPF, DKIM and DMARC records were already configured; no DNS records were changed. A real inbound delivery test from a separate sender is still pending.
- **Cloudflare Email Sending:** Confirmed the domain is enabled and DNS configured. Replaced Nodemailer/SMTP OTP delivery with the native Workers `EMAIL` binding, restricted to sender `security@sakshamshakya.in`; added matching local binding and generated `EMAIL` runtime types. Removed Nodemailer dependencies and SMTP configuration from the project. Deployed Worker `portfolio`, version `f912f285-0dca-413d-9823-018faa84413b`.
- **Production Binding Cleanup:** Removed `keep_vars` so the deployment removes stale dashboard variables. Cloudflare API verification confirms exactly four expected plain-text variables remain and no `SMTP_*` bindings remain; `EMAIL` is present with the expected sender restriction. Existing auth, storage and Turnstile secret bindings remain present.
- **Authentication Diagnostics & Safety:** Admin login forms submit credentials and OTP by POST; sensitive login query strings redirect to a clean URL; login/auth responses are non-cacheable and use `Referrer-Policy: no-referrer`. SQL diagnostics retain only validated PostgreSQL SQLSTATE codes. The exact production Neon error remains unverified until an interactive login produces a new diagnostic event.
- **Verification:** `npm run typecheck`, `npm run lint`, `npm run test:coverage` (2 files / 9 tests; 2.60% repository line coverage), `npm run build`, `npm run cf:build`, `npm run test:smoke`, `npm run cf:deploy`, live `/admin/login` (`200`, `no-store`, `no-referrer`) and `git diff --check` passed. OpenNext emitted its Windows compatibility warning during build/deploy.
- **Owner Actions Pending:** Rotate the previously exposed admin password and revoke sessions through Neon Auth. Revoke the previously used Cloudflare Email Sending API token in Cloudflare API Tokens; it is no longer present in local `.env` or Worker SMTP secrets, but the Cloudflare connector lacks token-management scope to revoke it. Complete one real login with Turnstile/OTP and verify inbound forwarding from a separate mailbox.

## 29. Portfolio Studio Blog Listing Responsive Overflow Fix — 2026-12-09

- **Status:** Implemented and verified locally. The production `/admin/blog` table previously measured 1,287px inside a 1,207px wrapper; six inline action buttons expanded the auto-layout Actions column by 80px. The page itself did not overflow.
- **Changes:** Replaced crowded row actions with Edit + a viewport-positioned, keyboard-accessible More Actions menu; constrained the table to available width, gave Article the flexible column, and moved category/reading/date into compact article metadata when space is limited. Added mobile article cards and kept status, search, category and sort filters responsive. Existing publish, unpublish, duplicate, archive, restore and confirmed delete operations remain connected.
- **Verification:** Playwright local fixture sweep passed at 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560px, with expanded/collapsed desktop navigation. `document.scrollWidth === document.clientWidth` at each viewport; visible table/content scroll widths matched client widths. Search by long slug, status/category filtering, sorting after resize, status-specific menu contents, Escape/focus restoration and mobile menu viewport bounds passed. Browser screenshots are saved under `artifacts/blog-layout/`. `npm run verify` passed (typecheck, lint, 12 tests across 3 files, Next build, smoke checks); repository line coverage was 2.60%. `npm run cf:build` generated `.open-next/worker.js`; OpenNext printed its Windows/WSL compatibility warning. `git diff --check` passed. No deployment was run.

## 30. GitHub Actions CI Recovery — 2026-12-09

- **Root cause:** Failed run #4 (`c4598bf`) checked out no files matching Vitest's `tests/**/*.test.ts` include pattern. Restoring tests exposed a second missing tracked file: the workflow called `npm run test:smoke`, but `scripts/smoke-test.mjs` was absent from the repository tree.
- **Security issue found by smoke verification:** The old `/admin/login` page reflected sensitive query parameters into its rendered HTML. The route now detects sensitive auth keys and redirects to `/admin/login` before rendering. Login and auth endpoints receive `no-store` and `no-referrer` headers; unit coverage was added.
- **GitHub commits:** `beec35d` added CI baseline tests; `fd7ba49` added the smoke script; `b4b607e` added sensitive-query protection and tests; `8efb507` restored the smoke script after it was omitted from an intermediate tree update.
- **Verification:** Local coverage tests passed (4 files / 20 tests), local HTTP smoke tests passed, and GitHub Actions CI run #9 (`8efb507`) passed typecheck, lint, tests, production build and smoke tests. One non-blocking warning remains: `actions/checkout@v4` and `actions/setup-node@v4` target Node.js 20 while the runner forces Node.js 24. The failure history remains visible in earlier runs.
- **Prompt:** Reusable repair prompt saved as `docs/workflows/GITHUB_ACTIONS_REPAIR_PROMPT.md`.

## 31. Dynamic Résumé Management — 2026-12-10

- **Implementation:** Added an editable résumé profile backed by the existing `cms_site_profile`, an idempotent additive schema update and version table in `src/server/cms/schema.ts`, and a partial unique index allowing only one published résumé. The existing authenticated presigned S3 upload and PDF signature verification are reused; résumé objects are denied by the generic public media proxy.
- **Public experience:** `/resume` now renders shared Profile & Bio content, managed education, experience, skills, achievements, links, selected published projects and the currently published PDF metadata. `/about` now uses the same saved profile and skill categories. Stable `/api/resume/download` and `/api/resume/preview` routes resolve the published record on every request and redirect to a short-lived signed file URL with `no-store` headers.
- **Portfolio Studio:** Added `/admin/resume` under Identity with profile-entry management, drag-and-drop PDF upload with progress/cancel, draft preview, explicit public confirmation, publish/restore, version history, and protected draft/archived deletion. Media Library deletion also protects résumé-referenced files.
- **Verification:** `npm run typecheck`, `npm run lint`, `npm test` (11 tests / 2 files), `npm run build`, `npm run test:smoke`, `npm run cf:build`, and `git diff --check` passed. Smoke coverage confirms the workspace page redirects and its API rejects unauthenticated requests. OpenNext emitted its existing Windows/WSL compatibility warning.
- **Not verified:** No résumé upload/publish was performed; no production database, object storage, deployment, or existing résumé was modified. Full workflow testing, responsive browser screenshots, and private-version access checks need a non-production Neon/S3 environment. The Cloudflare documentation MCP returned no matching material.
