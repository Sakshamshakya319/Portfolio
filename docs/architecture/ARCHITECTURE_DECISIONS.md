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
- **Negative:** Requires rigorous verification to ensure zero Node.js native API dependencies (`fs`, `child_process`, `net`) exist in runtime code paths.
- **Mitigation:** Strict CI type checking and automated build verification targeting the V8 edge runtime.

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
- **Positive:** Content can be updated and published through the private CMS in real time without triggering application redeployments; eliminating MDX compilation on the edge eliminates CPU limit bottlenecks; AST structure is completely immune to arbitrary `<script>` XSS injection.
- **Negative:** Requires custom AST-to-React renderer components for unique block types.
- **Mitigation:** Modular renderer registry in `src/editor/renderers/`.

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
- **Positive:** Free for up to 50 users; multi-factor authentication (MFA) handled by trusted identity providers; unauthorized traffic is blocked at the Cloudflare edge before reaching Worker compute or consuming invocation quotas.
- **Negative:** Requires Cloudflare Zero Trust account configuration during deployment phase.
- **Mitigation:** Documented setup procedures in deployment guides; clear mock bypass during local development.

---

## Related Documentation

- [System Architecture](./SYSTEM_ARCHITECTURE.md)
- [Security Architecture](./SECURITY_ARCHITECTURE.md)
- [Cloudflare Strategy](../deployment/CLOUDFLARE_STRATEGY.md)
