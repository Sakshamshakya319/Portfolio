# Living Portfolio

> **Brand Identity:** Always Building  
> **Current Phase:** Phase 1 — Project Foundation & Design Planning  
> **Task Status:** Task 1.2 Complete (Project Documentation, Architecture & Agent Rules)  
> **Progress Tracker:** [docs/workflows/PROJECT_PROGRESS.md](docs/workflows/PROJECT_PROGRESS.md)  
> **Master Documentation:** [docs/INDEX.md](docs/INDEX.md)  

---

## 1. Project Overview & Vision

**Living Portfolio** is a premium, interactive personal portfolio platform and private Content Management System (CMS). Built with an authentic, human-engineered visual identity ("Always Building"), it bridges high-performance edge web engineering with creative development.

The platform combines 10 core subsystems:
1. **Digital Identity:** Interactive career overview, capability matrix, and verified milestones.
2. **"From Thought to Creation" Experience:** Signature multi-stage opening interactive journey.
3. **Five Shared Experience Themes:** Obsidian, Canvas, Terminal, Blueprint, and Focus.
4. **Interactive Project Explorer:** In-depth case studies with interactive architecture diagrams.
5. **Digital Journal:** Technical blog with Shiki syntax highlighting and interactive embeds.
6. **Developer Lab:** Creative coding sandbox for GLSL shaders, simulations, and experimental UI.
7. **Universal Command Palette (`Cmd+K`):** Global navigation, theme switching, and instant search.
8. **Living Activity Timeline:** Automated chronological stream of deployments and releases.
9. **Private Edge CMS:** Zero-trust secured studio for real-time portfolio management.
10. **Zero-Cost Edge Infrastructure:** 100% operation within Cloudflare free-tier boundaries.

For complete vision and requirements, see [docs/requirements/PROJECT_VISION.md](docs/requirements/PROJECT_VISION.md).

---

## 2. Technology Stack

### Current Core Foundation (Implemented & Verified)
- **Framework:** [Next.js](https://nextjs.org/) 16.4.6 (App Router, Server Components by default)
- **UI Library:** [React](https://react.dev/) 19.3.0
- **Language:** [TypeScript](https://www.typescriptlang.org/) 5.x (Strict mode enabled)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) 4.3.3 (Turbopack native loader)
- **Linter:** [ESLint](https://eslint.org/) 9.x (Core Web Vitals & TypeScript flat config)
- **Package Manager:** `npm` (Node.js v24.19 / npm 12.0)
- **Version Control:** `Git`

### Planned Technologies (Phased Integration)
- **UI & State:** `shadcn/ui`, `Zustand`, `Lucide React`, `cmdk`, `Zod`
- **Creative Development:** `Three.js`, `React Three Fiber`, `Drei`, `GSAP`, `Motion`, `GLSL Shaders`, `Lenis`
- **Content & Visualizers:** `Tiptap`, `Shiki`, `React Flow`
- **Edge Backend & Data:** `Drizzle ORM`, `Cloudflare D1`, `Cloudflare Workers` (via `@opennextjs/cloudflare`), `Wrangler`, `Cloudflare Access`, `Cloudflare Turnstile`, `Cloudflare Web Analytics`

For complete technology specifications and compatibility analysis, see [docs/architecture/TECH_STACK.md](docs/architecture/TECH_STACK.md).

---

## 3. Architecture Summary

Living Portfolio follows an **edge-native serverless hybrid architecture**:
- **Stateless Edge Compute:** Hosted on Cloudflare Workers using OpenNext.
- **Relational Storage:** Cloudflare D1 serverless SQLite managed with Drizzle ORM.
- **Client/Server Boundary:** Server Components handle data fetching and HTML streaming; client islands handle interactive WebGL and UI micro-interactions.
- **Zero-Cost Media:** Bundled via Cloudflare Workers Static Assets (`run_worker_first: false`), saving Worker invocation quotas.
- **Zero-Trust CMS:** Secured via Cloudflare Access identity validation and server-side JWT verification.

For architectural diagrams and decisions, see:
- [System Architecture](docs/architecture/SYSTEM_ARCHITECTURE.md)
- [Frontend Architecture](docs/architecture/FRONTEND_ARCHITECTURE.md)
- [Backend Architecture](docs/architecture/BACKEND_ARCHITECTURE.md)
- [Database Overview](docs/architecture/DATABASE_OVERVIEW.md)
- [Security Architecture](docs/architecture/SECURITY_ARCHITECTURE.md)
- [Architecture Decision Records (ADRs)](docs/architecture/ARCHITECTURE_DECISIONS.md)

---

## 4. Local Development

### Prerequisites
- Node.js `20.x` or higher (verified on `v24.19.0`)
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

# 6. Create production build
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the development placeholder.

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
