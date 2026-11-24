# Living Portfolio Documentation Index

> **Brand Identity:** Always Building  
> **Architecture Model:** Edge-Native Next.js 16 on Cloudflare Workers  
> **Master Documentation Directory:** `docs/`  

---

## 1. Documentation Map & Navigation

Welcome to the comprehensive technical documentation for **Living Portfolio**. Use the directory below to navigate across system specifications, architectural decisions, and operational workflows:

```mermaid
graph TD
    Root["docs/INDEX.md"]
    Root --> Req["1. Requirements"]
    Root --> Arch["2. Architecture"]
    Root --> Des["3. Design & Experience"]
    Root --> Work["4. Workflows & Quality"]
    Root --> Dep["5. Deployment & Edge"]

    Req --> P_Vis["PROJECT_VISION.md"]
    Req --> F_Req["FUNCTIONAL_REQUIREMENTS.md"]
    Req --> NF_Req["NON_FUNCTIONAL_REQUIREMENTS.md"]
    Req --> F_Mat["FEATURE_MATRIX.md"]

    Arch --> S_Arch["SYSTEM_ARCHITECTURE.md"]
    Arch --> T_Stk["TECH_STACK.md"]
    Arch --> F_Arch["FRONTEND_ARCHITECTURE.md"]
    Arch --> B_Arch["BACKEND_ARCHITECTURE.md"]
    Arch --> D_Ovr["DATABASE_OVERVIEW.md"]
    Arch --> Sec_A["SECURITY_ARCHITECTURE.md"]
    Arch --> ADR["ARCHITECTURE_DECISIONS.md"]

    Des --> D_Vis["DESIGN_VISION.md"]
    Des --> E_Ovr["EXPERIENCE_OVERVIEW.md"]

    Work --> Dev_R["DEVELOPMENT_ROADMAP.md"]
    Work --> Dev_W["DEVELOPMENT_WORKFLOW.md"]
    Work --> Pub_W["CONTENT_PUBLISHING_WORKFLOW.md"]
    Work --> Tst_S["TESTING_STRATEGY.md"]
    Work --> Skl_G["SKILLS_AND_MCP_GUIDE.md"]
    Work --> P_Prg["PROJECT_PROGRESS.md"]

    Dep --> CF_St["CLOUDFLARE_STRATEGY.md"]
    Dep --> FT_Cn["FREE_TIER_CONSTRAINTS.md"]
```

---

## 2. Directory Breakdown

### 2.1. Requirements (`docs/requirements/`)
- [**Project Vision**](./requirements/PROJECT_VISION.md) — The "Always Building" ethos, core pillars, high-level user experiences, and project boundaries.
- [**Functional Requirements**](./requirements/FUNCTIONAL_REQUIREMENTS.md) — Detailed functional specifications for all 9 platform subsystems.
- [**Non-Functional Requirements**](./requirements/NON_FUNCTIONAL_REQUIREMENTS.md) — Core Web Vitals budgets, accessibility standards (WCAG 2.1 AA), device tiering, and security requirements.
- [**Feature Matrix & Priorities**](./requirements/FEATURE_MATRIX.md) — Prioritized feature matrix (P0/P1/P2) with target implementation phases and acceptance criteria.

### 2.2. Architecture (`docs/architecture/`)
- [**System Architecture**](./architecture/SYSTEM_ARCHITECTURE.md) — End-to-end topology, client-server processing boundaries, and route group isolation.
- [**Technology Stack Specification**](./architecture/TECH_STACK.md) — Verified foundation packages vs planned dependencies, edge compatibility assessment.
- [**Frontend Architecture**](./architecture/FRONTEND_ARCHITECTURE.md) — RSC vs Client island boundaries, creative animation driver coordination, and Zustand state management.
- [**Backend Architecture**](./architecture/BACKEND_ARCHITECTURE.md) — Edge server execution model, service/repository pattern, and error boundary protocols.
- [**Database Overview**](./architecture/DATABASE_OVERVIEW.md) — Relational schema entities, Tiptap AST/React Flow JSON columns, and indexing strategies.
- [**Security Architecture & Threat Model**](./architecture/SECURITY_ARCHITECTURE.md) — Zero-Trust Cloudflare Access model, CSP directives, XSS/SQLi mitigations, and audit logging.
- [**Architecture Decision Records (ADRs)**](./architecture/ARCHITECTURE_DECISIONS.md) — Formal records (ADR-001 through ADR-006) capturing pivotal architectural choices.

### 2.3. Design & Creative Development (`docs/design/`)
- [**Design Vision**](./design/DESIGN_VISION.md) — Human-crafted visual philosophy, anti-patterns to avoid, and aesthetic foundations for all 5 themes.
- [**Experience Overview**](./design/EXPERIENCE_OVERVIEW.md) — Storyboard mechanics for the "From Thought to Creation" intro experience, theme engine synchronization, and hardware fallbacks.

### 2.4. Workflows & Quality (`docs/workflows/`)
- [**Development Roadmap**](./workflows/DEVELOPMENT_ROADMAP.md) — 14-phase development progression and detailed Phase 1 task breakdown (Tasks 1.1 through 1.10).
- [**Development Workflow**](./workflows/DEVELOPMENT_WORKFLOW.md) — Reconnaissance, planning, mutation, verification, and Conventional Commit guidelines.
- [**Content Publishing Workflow**](./workflows/CONTENT_PUBLISHING_WORKFLOW.md) — Draft lifecycle, validation, edge cache purging, and automated activity logging.
- [**Testing & Quality Strategy**](./workflows/TESTING_STRATEGY.md) — Static analysis, unit testing, Playwright automation, Lighthouse targets, and WebGL profiling.
- [**Skills and MCP Guide**](./workflows/SKILLS_AND_MCP_GUIDE.md) — Intended roles, phase restrictions, and verified capabilities of installed agent skills and MCP servers.
- [**Project Progress Tracker**](./workflows/PROJECT_PROGRESS.md) — Active phase, completed tasks, open questions, verified build results, and next approved tasks.

### 2.5. Deployment & Cloudflare (`docs/deployment/`)
- [**Cloudflare Deployment Strategy**](./deployment/CLOUDFLARE_STRATEGY.md) — OpenNext compilation, Wrangler configuration, D1 remote migrations, and edge cache management.
- [**Free-Tier Constraints & Risk Analysis**](./deployment/FREE_TIER_CONSTRAINTS.md) — Verifiable official limits, source links, verification dates, and risk mitigations (including R2 credit card findings).

---

## 3. Recommended Reading Order

1. Start with [**Project Vision**](./requirements/PROJECT_VISION.md) to understand the project philosophy and goals.
2. Review [**System Architecture**](./architecture/SYSTEM_ARCHITECTURE.md) and [**Architecture Decision Records**](./architecture/ARCHITECTURE_DECISIONS.md) to grasp the edge-native technical foundation.
3. Consult [**Cloudflare Free-Tier Constraints**](./deployment/FREE_TIER_CONSTRAINTS.md) to understand the operating boundaries and zero-cost guarantees.
4. Reference [**Development Workflow**](./workflows/DEVELOPMENT_WORKFLOW.md) and [**Skills and MCP Guide**](./workflows/SKILLS_AND_MCP_GUIDE.md) before writing or reviewing code.
5. Track current status in [**Project Progress Tracker**](./workflows/PROJECT_PROGRESS.md).
