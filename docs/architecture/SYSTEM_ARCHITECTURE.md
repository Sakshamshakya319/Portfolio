# System Architecture — Living Portfolio

> **Status:** Target architecture specification; not implemented or deployed
> **Platform Model:** Edge-Native Serverless Hybrid (Next.js App Router on Cloudflare Workers)
> **Infrastructure Layer:** Cloudflare Free-Tier Edge Services
> **Related Document:** [Tech Stack](./TECH_STACK.md)

> **Current implementation:** The app has a placeholder `/` route and `/_not-found`. No admin/API routes, Worker adapter, D1 binding, auth, CMS, or WebGL runtime is present. A passing `next build` is local Next.js evidence only.

---

## 1. High-Level System Topology

```mermaid
flowchart TB
    subgraph ClientLayer["Client Layer (Browser Runtime)"]
        Browser["User Browser"]
        ClientEngine["React 19 Client Components"]
        ThemeEngine["5-Theme CSS Var System"]
        WebGLStage["Three.js / R3F Canvas Stage"]
        MotionStage["GSAP / Motion Animation Driver"]
        CmdPalette["cmdk Universal Palette"]
    end

    subgraph EdgeGate["Cloudflare Edge Network"]
        CDN["Cloudflare Global CDN & Cache"]
        StaticAssets["Static Asset Storage (Fonts, Models, Images)"]
        Access["Cloudflare Access (Zero Trust Admin Gateway)"]
        Turnstile["Cloudflare Turnstile (Bot Defense)"]
    end

    subgraph WorkerRuntime["Application Edge Compute (Cloudflare Workers via OpenNext)"]
        NextServer["Next.js Server Runtime (V8 Isolate)"]
        subgraph RouteHandling["Route Groups"]
            PublicGroup["(public) Route Group Layout"]
            AdminGroup["(admin) Route Group Layout (Guarded)"]
            APIRoutes["Edge API Routes (/api/*)"]
        end
        subgraph ServerCore["Core Server Services"]
            AuthGuard["Access JWT Verification Service"]
            DomainServices["Domain Services (Projects, Journal, Profile)"]
            DrizzleORM["Drizzle ORM Engine"]
        end
    end

    subgraph DataStorage["Edge Persistent Storage"]
        D1["Cloudflare D1 Serverless SQLite Database"]
    end

    Browser -->|Public HTTP Request| CDN
    Browser -->|Static Asset Request| StaticAssets
    Browser -->|Protected /admin Request| Access
    Access -->|Verified Identity JWT| NextServer
    CDN -->|Cache Miss / SSR| NextServer

    NextServer --> RouteHandling
    PublicGroup --> ServerCore
    AdminGroup --> ServerCore
    APIRoutes --> ServerCore

    DomainServices --> DrizzleORM
    DrizzleORM -->|Binding: env.DB| D1

    ClientEngine -.-> WebGLStage
    ClientEngine -.-> MotionStage
    ClientEngine -.-> ThemeEngine
    ClientEngine -.-> CmdPalette
```

---

## 2. Architectural Boundaries & Processing Separation

### 2.1. Client-Side Graphics Processing (Browser GPU/CPU)
- **Scope:** 3D rendering (Three.js), shader computations (GLSL), UI transitions (Motion), camera choreography (GSAP), and interactive graphs (React Flow).
- **Isolation:** Operates strictly on the client browser. Never invoked or imported within Server Components.
- **Resource Management:** Lazily loaded using Next.js `dynamic()` imports with `ssr: false` to ensure server bundles remain lean and fast.

### 2.2. Server-Side Application Processing (Cloudflare Worker V8 Isolate)
- **Scope:** Server Component rendering, SEO metadata synthesis, route protection, API request handling, and parameterized database queries.
- **Constraints:** Strict execution within 10ms CPU time allocation per invocation. Stateless operation with zero persistent local filesystem access.
- **Data Protection:** Database bindings (`env.DB`) and server credentials remain strictly locked within the Worker runtime; zero leakage to client JavaScript bundles.

### 2.3. Edge Persistent Storage (Cloudflare D1)
- **Scope:** Relational SQLite tables for metadata, posts, project case studies, activity logs, and administrative audit trails.
- **Access Model:** Mediated exclusively via Drizzle ORM through native Worker bindings. No direct internet-accessible database connection strings.

### 2.4. Static Asset Delivery (Cloudflare Edge Network)
- **Scope:** Static 3D models (`.glb`), high-resolution textures, custom typography files, and compiled client JavaScript chunks.
- **Routing Advantage:** Served directly from Cloudflare global edge storage without consuming the 100,000/day Worker invocation quota.

---

## 3. Public vs. Admin Route Group Isolation

Next.js App Router route groups organize application concerns without introducing URL segment pollution:

```text
src/app/
├── (public)/          --> Maps directly to: / (Home), /work, /blog, /about, etc.
│   ├── layout.tsx     --> Public shell: Navigation, Command Palette, Theme Provider
│   └── page.tsx       --> Minimal public homepage
│
└── (admin)/           --> Maps to: /admin, /admin/projects, /admin/journal, etc.
    ├── layout.tsx     --> Admin shell: Zero-Trust verification, Admin Sidebar
    └── admin/
        └── page.tsx   --> Private CMS Dashboard Overview
```

- **Physical Separation:** Public routes load lightweight client runtime scripts; administrative modules (Tiptap rich text editor, diagram builders, admin forms) are isolated to `(admin)` chunks.
- **Security Invariant:** Route group structure does not grant security. The administrative layout and all underlying API handlers strictly enforce cryptographic JWT verification on every server-side request.

---

## 4. Related Documentation

- [Tech Stack](./TECH_STACK.md)
- [Frontend Architecture](./FRONTEND_ARCHITECTURE.md)
- [Backend Architecture](./BACKEND_ARCHITECTURE.md)
- [Database Overview](./DATABASE_OVERVIEW.md)
- [Security Architecture](./SECURITY_ARCHITECTURE.md)
- [Architecture Decisions (ADRs)](./ARCHITECTURE_DECISIONS.md)
