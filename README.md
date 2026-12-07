# Living Portfolio

> **Brand Identity:** Always Building
> **Current Phase:** Production Deployment Recovery
> **Task Status:** Multi-page portfolio and automatic SVG/CSS introduction build locally; production build settings are corrected, but deployment is blocked because the configured GitHub repository is missing and local Wrangler has no least-privilege authorization.
> **Progress Tracker:** [docs/workflows/PROJECT_PROGRESS.md](docs/workflows/PROJECT_PROGRESS.md)
> **Master Documentation:** [docs/INDEX.md](docs/INDEX.md)

---

## 1. Project Overview & Vision

**Living Portfolio** is a Next.js portfolio with an editorial homepage, static project/article/experiment content, and a private CMS target. Public pages and the fresh-load “From Thought to Creation” SVG/CSS introduction are implemented. Production currently still serves a Cloudflare dashboard “Hello world” Worker; the existing deployment is being recovered.

The platform combines 10 core subsystems:
1. **Digital Identity:** Interactive career overview, capability matrix, and verified milestones.
2. **"From Thought to Creation" Experience:** Automatic eligible homepage introduction with skip and reduced-motion behavior; the current visual uses SVG/CSS, not WebGL.
3. **Five Shared Experience Themes:** Obsidian is implemented; Canvas, Terminal, Blueprint, and Focus remain planned.
4. **Project case studies:** Static project index and detail pages are implemented; interactive architecture diagrams are not.
5. **Digital Journal:** Static article index and detail pages are implemented; Shiki highlighting and interactive embeds are not.
6. **Developer Lab:** Static experiment index and detail pages are implemented; a WebGL shader experiment remains a concept.
7. **Universal Command Palette (`Cmd+K`):** Global navigation, theme switching, and instant search.
8. **Living Activity Timeline:** Automated chronological stream of deployments and releases.
9. **Private Edge CMS:** Not implemented; `/admin` remains unavailable and data-free.
10. **Cost-aware edge infrastructure:** Cloudflare free-tier use is a goal subject to current account limits and workload; zero cost is not guaranteed.

For complete vision and requirements, see [docs/requirements/PROJECT_VISION.md](docs/requirements/PROJECT_VISION.md).

---

## 2. Technology Stack

### Installed Foundation (locally verified 2026-11-29)
- **Framework:** [Next.js](https://nextjs.org/) 16.4.6 (App Router, Server Components by default)
- **UI Library:** [React](https://react.dev/) 19.3.0
- **Language:** [TypeScript](https://www.typescriptlang.org/) 5.x (Strict mode enabled)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) 4.3.3 (Turbopack native loader)
- **Linter:** [ESLint](https://eslint.org/) 9.x (Core Web Vitals & TypeScript flat config)
- **Testing & Coverage:** [Vitest](https://vitest.dev/) 4.1.12 with `@vitest/coverage-v8` 4.1.12 and local HTTP smoke verification
- **Package Manager:** `npm` (Node.js v24.19 / npm 12.0)
- **Version Control:** `Git`

### Planned Technologies (not installed or runtime-verified)
- **UI & State:** `shadcn/ui`, `Zustand`, `Lucide React`, `cmdk`, `Zod`
- **Creative Development:** `Three.js`, `React Three Fiber`, `Drei`, `GSAP`, `Motion`, `GLSL Shaders`, `Lenis`
- **Content & Visualizers:** `Tiptap`, `Shiki`, `React Flow`
- **Additional edge services:** Cloudflare Access, Cloudflare Turnstile, Cloudflare Web Analytics. Drizzle and D1 are installed and verified locally; no production D1 database is configured.

For complete technology specifications and compatibility analysis, see [docs/architecture/TECH_STACK.md](docs/architecture/TECH_STACK.md).

---

## 3. Architecture Summary

The application builds for OpenNext on Cloudflare Workers and passes local Worker preview checks. **Production deployment is not verified:** the named Worker currently serves a dashboard-generated “Hello world” script.
- **Stateless Edge Compute:** OpenNext Worker build and local Wrangler preview are verified. Cloudflare's existing Worker still needs the application deployed.
- **Relational Storage:** Drizzle schema/migration and D1 binding are local only; the Cloudflare account has no portfolio D1 database.
- **Client/Server Boundary:** Server Components render the static portfolio; a small client boundary controls the SVG/CSS introduction and mobile navigation.
- **Static assets:** OpenNext assets are emitted and served in the local Worker preview.
- **Zero-Trust CMS:** Not implemented; `/admin` remains fail-closed and unavailable.

For architectural diagrams and decisions, see:
- [System Architecture](docs/architecture/SYSTEM_ARCHITECTURE.md)
- [Frontend Architecture](docs/architecture/FRONTEND_ARCHITECTURE.md)
- [Backend Architecture](docs/architecture/BACKEND_ARCHITECTURE.md)
- [Database Overview](docs/architecture/DATABASE_OVERVIEW.md)
- [Security Architecture](docs/architecture/SECURITY_ARCHITECTURE.md)
- [Architecture Decision Records (ADRs)](docs/architecture/ARCHITECTURE_DECISIONS.md)
- [Environment and Dependency Configuration](docs/architecture/ENVIRONMENT_CONFIGURATION.md)

---

## 4. Local Development

### Prerequisites
- Node.js `20.9.0` or higher (verified on `v24.19.0`; enforced by `package.json`)
- `npm` `10.x` or higher (verified on `12.0.2`)

### Quick Start
```bash
# 1. Install dependencies
npm install

# 2. Configure local environment variables
cp .env.example .env.local

# 3. Start local development server
npm run dev

# 4. Type check TypeScript
npm run typecheck

# 5. Run linter
npm run lint

# 6. Run unit and integration tests (or with V8 coverage)
npm run test
npm run test:coverage

# 7. Create production build and run local HTTP smoke tests
npm run build
npm run test:smoke

# Or run the full verification sequence at once:
npm run verify
```

Open [http://localhost:3000](http://localhost:3000) to view the implemented multi-page portfolio.

For local Cloudflare Workers preview, run `npm run cf:build` followed by `npm run cf:preview`. The preview uses `wrangler.local.jsonc` and local D1 state. `wrangler.jsonc` targets the existing production Worker and intentionally has no D1 binding until a real production database is authorized and configured. `npm run deploy` builds and deploys to that Worker; it requires Wrangler authorization.

---

## 5. Master Documentation Index

All technical, architectural, and operational specifications are maintained in `docs/`:

| Directory | Key Documents |
| :--- | :--- |
| **Requirements** | [Vision](docs/requirements/PROJECT_VISION.md) • [Functional](docs/requirements/FUNCTIONAL_REQUIREMENTS.md) • [Non-Functional](docs/requirements/NON_FUNCTIONAL_REQUIREMENTS.md) • [Feature Matrix](docs/requirements/FEATURE_MATRIX.md) |
| **Architecture** | [System](docs/architecture/SYSTEM_ARCHITECTURE.md) • [Tech Stack](docs/architecture/TECH_STACK.md) • [Frontend](docs/architecture/FRONTEND_ARCHITECTURE.md) • [Backend](docs/architecture/BACKEND_ARCHITECTURE.md) • [Database](docs/architecture/DATABASE_OVERVIEW.md) • [Security](docs/architecture/SECURITY_ARCHITECTURE.md) • [ADRs](docs/architecture/ARCHITECTURE_DECISIONS.md) |
| **Design** | [Design Vision](docs/design/DESIGN_VISION.md) • [Experience Overview](docs/design/EXPERIENCE_OVERVIEW.md) |
| **Workflows** | [Roadmap](docs/workflows/DEVELOPMENT_ROADMAP.md) • [Workflow](docs/workflows/DEVELOPMENT_WORKFLOW.md) • [Publishing](docs/workflows/CONTENT_PUBLISHING_WORKFLOW.md) • [Testing](docs/workflows/TESTING_STRATEGY.md) • [Skills & MCPs](docs/workflows/SKILLS_AND_MCP_GUIDE.md) • [Progress Tracker](docs/workflows/PROJECT_PROGRESS.md) |
| **Deployment** | [Cloudflare Strategy](docs/deployment/CLOUDFLARE_STRATEGY.md) • [Free-Tier Constraints](docs/deployment/FREE_TIER_CONSTRAINTS.md) |

Master navigation map: [docs/INDEX.md](docs/INDEX.md).

---

## 6. Core Development Principles

1. **Feature-Based Modular Architecture:** Co-locate domain logic in `src/features/*`.
2. **Server Components by Default:** Minimize client-side bundle weight.
3. **Evidence-Backed Verification:** Verify every change with deterministic command output (`typecheck`, `lint`, `build`).
4. **Single-Task Focus:** Complete one approved roadmap task at a time. Never speculate or skip verification.
5. **Zero Secret Leakage:** Never commit credentials or expose server keys.
