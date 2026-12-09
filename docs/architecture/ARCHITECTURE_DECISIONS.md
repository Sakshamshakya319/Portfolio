# Architecture Decision Records (ADRs) — Living Portfolio

> **Status:** Approved Baseline  
> **Standard:** Michael Nygard ADR Format  
> **Related Document:** [System Architecture](./SYSTEM_ARCHITECTURE.md)

---

## ADR-001: Next.js App Router on Cloudflare Workers via OpenNext

### Status
**Accepted**

### Context
The project requires a modern, production-grade React framework capable of server-side rendering, streaming, static optimization, and modular routing. The target deployment platform is Cloudflare Workers free tier. We evaluated pure static generation, pure client-side SPA, and Next.js App Router deployed via the official `@opennextjs/cloudflare` adapter.

### Decision
Deploy Next.js 16 with App Router to Cloudflare Workers using `@opennextjs/cloudflare`.

### Consequences
- **Positive:** Full access to React Server Components (RSC), streamlined metadata generation, nested route groups (`(public)` and `(admin)`), and edge-native serverless execution.
- **Negative:** Requires verification of the selected OpenNext adapter, its supported Node.js APIs, and dependencies in a Workers runtime.
- **Mitigation:** CI type checking plus an actual OpenNext/Wrangler preview; a normal Next build is not Worker runtime evidence.

---

## ADR-002: Cloudflare D1 with Drizzle ORM for Edge Relational Storage

### Status
**Accepted**

### Context
The portfolio includes a private CMS managing rich relational data (projects, versions, blog posts, revisions, activities, guestbook). We evaluated external third-party serverless databases (PlanetScale, Supabase, Neon) versus native Cloudflare D1.

### Decision
Adopt Cloudflare D1 as the primary relational database, operated through Drizzle ORM.

### Consequences
- **Positive:** Direct edge-native binding (`env.DB`) with near-zero latency connection to Workers; generous free tier (5,000,000 rows read/day, 100,000 rows written/day, 500 MB storage); zero external connection pooling overhead; Drizzle provides full TypeScript type inference and automated migration tooling.
- **Negative:** D1 enforces single-writer SQLite transaction semantics; queries must remain concise and well-indexed.
- **Mitigation:** Compound indexes, pagination, and edge caching on public read endpoints.

---

## ADR-003: Five Shared Experience Themes with Unified Data Model

### Status
**Accepted**

### Context
To exhibit creative versatility, the portfolio supports 5 distinct visual representations: Obsidian (cinematic), Canvas (editorial), Terminal (developer), Blueprint (engineering CAD), and Focus (minimalist). We evaluated building separate sub-sites versus a unified dynamic theme engine.

### Decision
Build a single unified codebase where all 5 themes share identical database records, routes, SEO metadata, and business logic, differing only in design tokens, typography, layout rules, and WebGL shader parameters.

### Consequences
- **Positive:** Content is published once and instantly available across all 5 themes; zero duplicated CMS workload or split analytics.
- **Negative:** Requires strict decoupling of visual tokens from content markup; CSS architecture must support rapid dynamic property switching without layout shift.
- **Mitigation:** Centralized CSS custom properties declared under `[data-theme="..."]` and managed via a lightweight Zustand store.

---

## ADR-004: AST-Based Structured JSON (Tiptap) over Raw HTML / MDX

### Status
**Accepted**

### Context
The digital journal and case studies require rich content authoring (formatting, code blocks, embeds, architecture diagrams). We evaluated storing raw markdown/MDX files compiled at build time versus storing structured JSON in the database.

### Decision
Author and store content as validated Tiptap ProseMirror AST JSON in Cloudflare D1, rendered on the frontend using dedicated React Server Components.

### Consequences
- **Positive:** Content can be updated and published through a future private CMS without application redeployments; structured content avoids treating arbitrary HTML as the authoring format.
- **Negative:** Requires custom AST-to-React renderer components for unique block types.
- **Mitigation:** Validate nodes, attributes, links and embeds against an allowlist and render through safe components; adversarial payload tests are required. JSON AST shape alone does not prevent XSS.

---

## ADR-005: Client-Side WebGL Rendering with Dynamic Splitting

### Status
**Accepted**

### Context
Creative experiences (intro sequence, ambient shaders, 3D models) require Three.js and WebGL. WebGL cannot execute on server isolates and heavy 3D libraries inflate initial page load times if bundled naively.

### Decision
Isolate all Three.js, React Three Fiber, and custom GLSL code into client-only modules loaded dynamically via Next.js `dynamic(() => import(...), { ssr: false })` based on device capability detection.

### Consequences
- **Positive:** Server bundle size remains tiny; initial HTML payload renders instantly (FCP < 1.5s); devices with low hardware capabilities or `prefers-reduced-motion` can cleanly bypass loading 3D assets.
- **Negative:** Potential visual flash if 3D assets load slowly.
- **Mitigation:** Smooth CSS placeholder cross-fades and progressive asset loading.

---

## ADR-006: Cloudflare Access (Zero Trust) for CMS Protection

### Status
**Accepted**

### Context
The private CMS dashboard requires ironclad security. Rolling custom authentication on edge isolates introduces session management complexity, token storage risks, and brute-force vulnerabilities.

### Decision
Protect all `/admin/*` and administrative API routes at the network boundary using Cloudflare Access (Zero Trust) with GitHub/Google SSO, complemented by Worker-side cryptographic JWT signature validation.

### Consequences
- **Positive:** Identity-provider MFA and an edge access policy can block unauthorized requests before Worker compute; exact plan, account seat limits and onboarding requirements must be verified for the selected account.
- **Negative:** Requires Cloudflare Zero Trust account configuration during deployment phase.
- **Mitigation:** Documented setup procedures in deployment guides. No local authentication bypass is permitted; until Access and application authorization exist, `/admin` returns only a neutral unavailable state.

---

## ADR-007: Public Route Groups, URL-Backed Discovery, and Search Boundary

### Status
**Proposed — Task 1.7 documentation; implementation and approval pending**

### Context
The portfolio needs stable public content routes, an administrative CMS boundary, shareable discovery state, and a lightweight search experience. Next.js route groups organize file structure but do not alter URLs or provide authorization. The project also targets Cloudflare Workers and D1 and avoids unnecessary client state and paid search services.

### Decision
- Organize future App Router files under `(public)` and `(admin)` groups while keeping one root layout and unique concrete URL paths.
- Keep public content routes canonical; represent project/journal facets and submitted search state in validated query parameters rather than creating category/tag/technology routes without a distinct editorial requirement.
- Use local allowlisted commands for route/theme actions and a bounded published-content search backed by D1 full-text search if the implementation phase confirms its operational fit.
- Treat `/admin/*` as private only when Cloudflare Access and server-side authorization protect every page, action, and API. Route groups, `robots.txt`, and `noindex` are not security controls.
- Preserve Task 1.6 behavior: direct deep links bypass the intro, internal navigation never replays it, and route changes preserve theme preference.

### Consequences
- **Positive:** URLs stay shareable and browser history remains authoritative; route organization is clear; content search and admin data have explicit trust boundaries.
- **Negative:** Search indexing and query parsing require validation, bounded results, and publication lifecycle synchronization; route groups alone can be mistaken for security if implemented carelessly.
- **Mitigation:** Keep this ADR proposed until implementation review; validate query parameters, include only published records, and enforce authorization independently at every server boundary.

### References
- [Task 1.7 navigation architecture](../design/navigation/NEXTJS_ROUTE_ARCHITECTURE.md)
- [Search architecture](../design/navigation/SEARCH_ARCHITECTURE.md)
- [Admin route inventory](../design/navigation/ADMIN_ROUTE_INVENTORY.md)

---

## ADR-008: Responsive Layout and Capability Policy

### Status
**Proposed — Task 1.8 specification; implementation and approval pending**

### Context
The site must serve varied viewport sizes, input devices, user preferences, graphics capability, and networks while preserving the five themes, content routes, and Cloudflare Workers architecture. Existing design tokens already define five mobile-first breakpoints and five maximum container widths.

### Decision
- Retain the existing Tailwind CSS v4 breakpoints and container tokens; treat the Task 1.8 widths as review points, not additional global breakpoints.
- Treat viewport, input, accessibility preferences, graphics, and network as separate responsive inputs. Width does not select a graphics tier or theme.
- Keep native scrolling and server-rendered content as the baseline; defer expensive graphics and provide static alternatives.
- Target WCAG 2.2 AA for future implementation evidence; keep the project 44px important-control policy distinct from WCAG AA 2.5.8's 24px minimum and exceptions.
- Do not introduce viewport-based server/device variants, paid media services, or device fingerprinting.

### Consequences
- **Positive:** Existing token system remains the source of truth; content, themes, and routes do not fork by device; unavailable capabilities do not block reading.
- **Negative:** Token math, computed theme contrast, visual behavior, and real devices still require implementation-phase validation.
- **Mitigation:** Task 1.8 documents formula/contrast discrepancies and candidate corrections; validate computed styles, browsers, assistive technologies, and physical devices before claiming conformance.

### References
- [Responsive architecture](../design/responsive/RESPONSIVE_ARCHITECTURE.md)
- [Breakpoint strategy](../design/responsive/BREAKPOINT_STRATEGY.md)
- [Accessibility architecture](../design/accessibility/ACCESSIBILITY_ARCHITECTURE.md)
- [Color and contrast review](../design/accessibility/COLOR_AND_CONTRAST_REVIEW.md)

---

## ADR-009: Route-Scoped Rendering and Animation Ownership

### Status
**Proposed — Task 1.9 specification; implementation and approval pending**

### Context
The planned portfolio combines first-visit motion, five visual themes, procedural WebGL, editorial content, and optional Lab/Journal graphics. A permanent canvas and overlapping animation drivers would add client work to routes that do not need graphics, complicate cleanup, and risk making GPU support or motion a requirement for navigation. Existing Task 1.5 material tables include candidate counts and a persistent animated-theme policy that have not been measured or implemented.

### Decision
- Keep the default route and content server-rendered; isolate browser/GPU code in small client boundaries and load it by route/feature need.
- Use a single shared homepage/intro canvas owner, with scene-state handoff; no ambient canvas on other routes. Lab/Journal graphics are explicit, allowlisted, and independently owned. Focus does not initialize decorative WebGL.
- Assign one active authority to each animated property: CSS for simple UI, optional Motion for richer UI, GSAP for selected cinematic DOM sequences, and R3F/Three for scene properties. Keep native document scrolling as baseline; Lenis remains optional.
- Use typed scene, theme, quality, uniform, and resource lifecycle contracts. Prefer demand/suspended rendering; continuous rendering is bounded to visible purposeful motion.
- Treat prior particle counts, quality labels, device thresholds, and frame budgets as uncalibrated candidates until measured on target devices.

### Consequences
- **Positive:** Content remains usable without WebGL; route bundles and graphics ownership are easier to audit; theme transitions can reuse scene structure; cleanup responsibilities are explicit.
- **Negative:** A shared intro/home scene and explicit scene policy require careful route/theme lifecycle integration; exact quality thresholds require implementation profiling.
- **Mitigation:** Keep this ADR proposed; implement a minimal verified scene first, validate Next/OpenNext compatibility and package peer ranges, then measure bundle/frame/memory behavior before expanding effects.

### References
- [Creative rendering architecture](../design/rendering/CREATIVE_RENDERING_ARCHITECTURE.md)
- [Canvas and route architecture](../design/rendering/WEBGL_CANVAS_ARCHITECTURE.md)
- [Animation engine architecture](../design/rendering/ANIMATION_ENGINE_ARCHITECTURE.md)
- [Adaptive quality policy](../design/rendering/INTERACTION_AND_ADAPTIVE_QUALITY.md)
- [Task 1.5 WebGL theme integration](../design/experiences/WEBGL_THEME_INTEGRATION.md)

---

## ADR-010: Fail-Closed Portfolio Studio Until Authorization Exists

### Status
**Implemented for the Task 2.3 layout foundation; authentication and authorization remain pending**

### Context
The repository has no Cloudflare Access integration, application session, or administrative authorization guard. A route group and `noindex` metadata do not protect administrative functionality.

### Decision
- Keep `/admin` in its own route group and render a neutral unavailable message until access control is implemented.
- Do not render private records, management actions, credentials, or a development authentication bypass.
- Keep the Portfolio Studio shell structurally separate from the public shell. Its presence does not claim that the route is authenticated.
- Apply `noindex` metadata as an indexing policy only; it is not an access control.
- Require the future authorization phase to protect every administrative page, data read, mutation, and API independently before replacing the unavailable response with workspace functionality.

### Consequences
- **Positive:** The route can be structurally prepared without exposing an unsecured CMS or implying that security exists.
- **Negative:** Portfolio Studio remains unavailable until network and application authorization are verified.
- **Mitigation:** Keep the unavailable response static and data-free; verify the actual access boundary before enabling administrative functionality.

---

## ADR-011: Dynamic Résumé Versions on Existing Neon and S3 Infrastructure

### Status
**Accepted — local implementation; development integration verification pending**

### Context
The public résumé needs an independently managed PDF and structured professional information without introducing a new data, authentication, or storage provider. The live application uses Neon Postgres, `cms_site_profile`, `cms_media`, Neon Auth, and presigned S3-compatible object uploads. The existing CMS schema is initialized idempotently by `ensureCmsSchema`.

### Decision
- Keep name, headline, summary, contact, and current-interest fields in the shared site profile. Store ordered résumé-only education, experience, skill categories, achievements, links, and project selections in a JSONB field on that same profile.
- Store PDF version metadata in `cms_resume_versions`, referencing `cms_media`; allocate monotonically increasing version numbers from a Postgres sequence, keep résumé keys under a private `resume/` prefix, and block them from generic public media delivery.
- Use the existing authenticated presign and server-side `HeadObject`/PDF-signature commit flow. Draft uploads do not change the active public document.
- Publish or restore through a single database update statement, backed by a partial unique index that permits at most one published version.
- Resolve public download and preview from the published record at request time, verify object metadata, and redirect to a short-lived signed URL with `no-store` response headers.

### Consequences
- **Positive:** Updates require no source change or redeployment; previous versions remain available to the authenticated administrator; existing infrastructure and profile source remain authoritative.
- **Limitations:** The repository does not currently have a dedicated PostgreSQL migration runner; the additive table/column/index use the existing idempotent schema initializer. Validate that initializer and full upload/publish workflow against a non-production Neon/S3 environment before production rollout.

## Related Documentation

- [System Architecture](./SYSTEM_ARCHITECTURE.md)
- [Security Architecture](./SECURITY_ARCHITECTURE.md)
- [Cloudflare Strategy](../deployment/CLOUDFLARE_STRATEGY.md)
