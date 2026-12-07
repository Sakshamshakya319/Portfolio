# Phase 2 — Application Foundation

## Task 2.1 — Production Application Foundation

**Status: Complete with limitations (2026-11-29).** The installed foundation was verified and kept. The package Node minimum is `>=20.9.0`; `.env.example` no longer overrides `NODE_ENV`. No dependency versions changed. Typecheck, lint, production build, dependency-tree and diff checks passed. The dev server started; a local request from the sandbox timed out, while the matching request outside the sandbox returned HTTP 200 and the expected placeholder HTML. The server was stopped afterward. No browser rendering or Cloudflare/OpenNext compatibility test was performed.

Full evidence is in [Project Progress](PROJECT_PROGRESS.md#8-task-21-foundation-record) and the [Codex implementation handoff](CODEX_IMPLEMENTATION_HANDOFF.md).

## Task 2.2 — Runtime Configuration

**Status: Complete with limitations (2026-11-29).** Added typed site config, optional public-origin validation, a server-only injected config boundary, and a concise [environment configuration guide](../architecture/ENVIRONMENT_CONFIGURATION.md). No new dependencies were installed. `npm audit` reported zero advisories for the current lockfile. The public validator was exercised; the server boundary remains unused until a feature supplies runtime values. Cloudflare bindings and credentials remain unconfigured.

Full verification and remaining limits are in [Project Progress](PROJECT_PROGRESS.md#9-task-22-runtime-configuration-record).

## Next: Task 2.3 — Application Shell and Route Layouts

**Status: Complete with limitations (2026-11-29).** Added a shared root metadata foundation, separate public and Studio shells, accessible skip links, route loading/error boundaries, global error handling, and not-found recovery. `/admin` remains a static unavailable state until authentication exists; it exposes no records or management actions. Typecheck, lint, and build passed; local HTTP/browser smoke requests timed out, so rendered-route and viewport checks remain unverified. No dependencies changed.

Full evidence and limitations are in [Project Progress](PROJECT_PROGRESS.md#10-task-23-application-layout-foundation-record) and [ADR-010](../architecture/ARCHITECTURE_DECISIONS.md#adr-010-fail-closed-portfolio-studio-until-authorization-exists).

## Task 2.4 — Shared Engineering Utilities, Type-Safe Architecture & Error Handling

**Status: Complete with limitations (2026-12-02, Antigravity Resumption).** Recovered Codex Tasks 2.1–2.3 from repository evidence and verified baseline builds. Implemented runtime-neutral shared contracts (`src/types/result.ts`, `src/types/common.ts`), error taxonomy/normalization (`src/lib/errors/*`), input validators (`src/lib/validation/primitives.ts`), canonical implemented vs. planned route constants and safe path utilities (`src/constants/routes.ts`, `src/lib/routes/paths.ts`), and `server-only` structured logging, `unstable_rethrow`-safe error handling, and Web `Response` API helpers (`src/server/*`). Integrated with existing env parsers, shells, and error boundaries without installing new dependencies.

Full evidence and runtime assumptions are in [Project Progress](PROJECT_PROGRESS.md#11-task-24-codex-recovery--shared-engineering-architecture-record).

## Task 2.5 — Testing Infrastructure, Code Quality & CI Foundation

**Status: Complete with limitations (2026-12-02).** Installed `vitest@4.1.12` and `@vitest/coverage-v8@4.1.12`, added `vitest.config.mts`, 9 unit/integration test suites (44 passing tests; 98.35% line coverage across shared modules), `scripts/smoke-test.mjs`, npm scripts (`test`, `test:watch`, `test:coverage`, `test:smoke`, `verify`), and local `.github/workflows/ci.yml`. Remote CI execution, Playwright browser E2E, and Phase 3 OpenNext/Workers tests remain pending.

Full verification evidence and dependency audit notes are in [Project Progress](PROJECT_PROGRESS.md#12-task-25-testing-infrastructure--ci-foundation-record).

## Task 2.6 & 2.6B — Cloudflare Workers Runtime, Local D1/Drizzle & Obsidian Homepage

**Status: Complete with limitations (2026-12-03).** Configured `@opennextjs/cloudflare`, `wrangler.jsonc`, and `drizzle-orm` / `drizzle-kit`; resolved the local Workers runtime hang by disabling unsupported `cacheComponents` and `partialPrefetching` in `next.config.ts`; generated and applied the initial `site_settings` D1 SQL migration locally; and shipped the responsive Obsidian-themed 6-chapter homepage (`Always Building` / SVG `Evolving Polyhedral Lattice`), verified in Playwright across desktop, tablet, and mobile viewports and in local `wrangler dev`.

Full evidence and limitations are in [Project Progress](PROJECT_PROGRESS.md#13-task-26--task-26b-cloudflare-workers-d1--obsidian-homepage-record).

## Next: Portfolio Studio Auth & Content Schemas

Pending user review. Remote Cloudflare deployment, Cloudflare Access integration for `/admin`, and multi-experience theme switching remain gated on explicit user approval.

## Phase 2 boundaries

Phase 2 remains foundation work. Do not pull in the CMS, D1 schema, theme UI, introduction, WebGL, or later product features. The OpenNext/Wrangler compatibility spike remains a separate early gate; a successful local `next build` does not establish Workers compatibility. Task 1.3 creative direction remains pending user review before visual choices are locked.
