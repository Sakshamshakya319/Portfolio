# Living Portfolio

> **Brand Identity:** Always Building  
> **Current Phase:** Phase 1 — Project Foundation  
> **Task Status:** Task 1.1 Complete (Project Initialization and Architectural Scaffolding)

---

## 1. Project Vision

**Living Portfolio** is a premium, interactive, production-ready personal portfolio platform and private Content Management System (CMS). Built with an original visual identity ("Always Building"), it bridges high-performance web engineering with creative development, featuring immersive WebGL experiences, editorial journals, interactive developer labs, and seamless edge deployment.

---

## 2. Technology Stack

### Initial Core Stack (Implemented in Task 1.1)
- **Framework:** [Next.js](https://nextjs.org/) (App Router, Server Components by default)
- **Library:** [React](https://react.dev/) 19
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict mode enabled)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) v4
- **Linting:** [ESLint](https://eslint.org/) 9
- **Package Manager:** `npm`
- **Version Control:** `Git`

### Planned Future Stack (To be integrated in subsequent phases)
- **UI & State:** `shadcn/ui`, `Zustand`, `Lucide React`, `cmdk`, `Zod`
- **Creative Development:** `Three.js`, `React Three Fiber`, `Drei`, `GSAP`, `Motion`, `GLSL Shaders`, `Lenis`
- **Content Management:** `Tiptap`, `Shiki`, `React Flow`
- **Backend & Edge Infrastructure:** `Drizzle ORM`, `Cloudflare D1`, `Cloudflare Workers`, `OpenNext` (`@opennextjs/cloudflare`), `Wrangler`, `Cloudflare Access`, `Cloudflare Turnstile`, `Cloudflare Web Analytics`

---

## 3. Architectural Principles

1. **Feature-Based Modular Architecture:** Code is organized by business feature (`features/identity`, `features/projects`, `features/journal`, etc.) rather than technical role alone.
2. **Separation of Concerns:** Clear boundary between frontend presentation, business features, server services, and database queries.
3. **Server Components by Default:** Minimize client-side bundle size; client components are designated explicitly only when interactivity requires them.
4. **Reusable & Centralized Tokens:** Reusable UI components and unified design tokens across multiple themes.
5. **Shared Content Across Themes:** Five interactive experience themes (Obsidian, Canvas, Terminal, Blueprint, Focus) share unified routes, database models, and CMS content.
6. **Lazy Loading for Heavy Assets:** WebGL scenes, 3D models, and heavy animation libraries are isolated and dynamically loaded on demand.
7. **Strict Public vs. Admin Separation:** Public visitor routes and administrative CMS routes are cleanly segregated into route groups `(public)` and `(admin)`.
8. **Cloudflare Workers Compatibility:** Every runtime dependency is evaluated for edge compatibility without reliance on unsupported Node.js native APIs.
9. **Accessibility & Responsive Design:** Mobile-first architecture and semantic HTML ensuring high WCAG compliance.
10. **Security & Performance by Design:** Secrets never leak to client bundles; automated security gates and static analysis.

---

## 4. Planned Experience Themes

The platform will support five interactive themes sharing the same underlying data:
1. **Obsidian** — Cinematic digital identity.
2. **Canvas** — Editorial digital journal.
3. **Terminal** — Developer-inspired interactive console experience.
4. **Blueprint** — Technical, engineering-focused architectural layout.
5. **Focus** — Ultra-minimalist, distraction-free professional view.

---

## 5. Folder Structure Overview

```text
living-portfolio/
│
├── docs/                      # Architectural, design, and deployment documentation
│   ├── architecture/
│   ├── design/
│   ├── requirements/
│   ├── workflows/
│   └── deployment/
│
├── public/                    # Static public assets
│   ├── fonts/
│   ├── images/
│   ├── icons/
│   ├── models/                # 3D models (GLTF/GLB)
│   ├── textures/              # WebGL textures
│   └── assets/
│
├── src/
│   ├── app/                   # Next.js App Router root
│   │   ├── (public)/          # Visitor-facing public routes (initial homepage)
│   │   ├── (admin)/           # Private CMS routes
│   │   ├── api/               # Edge API route handlers
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Tailwind styles & design tokens
│   │
│   ├── components/            # Reusable UI components
│   │   ├── ui/                # Core primitives (buttons, inputs, dialogs)
│   │   ├── layout/            # Layout wrappers (headers, footers, containers)
│   │   ├── shared/            # Cross-feature shared components
│   │   └── navigation/        # Menus, breadcrumbs, navigation bars
│   │
│   ├── features/              # Domain-driven feature modules
│   │   ├── identity/          # Bio, digital identity, hero
│   │   ├── projects/          # Interactive project explorer
│   │   ├── journal/           # Technical blog & articles
│   │   ├── lab/               # Developer experiments & interactive widgets
│   │   ├── activity/          # Living activity timeline
│   │   ├── command-palette/   # Universal Cmd+K search & navigation
│   │   ├── contact/           # Contact form & communication
│   │   └── admin/             # CMS management interface
│   │
│   ├── experience/            # Interactive storytelling & user preferences
│   │   ├── intro/             # Thought to Creation opening experience
│   │   ├── transitions/       # Page & theme transition orchestration
│   │   └── preferences/       # Experience toggles (sound, reduced motion, theme)
│   │
│   ├── webgl/                 # Creative 3D / WebGL systems
│   │   ├── scenes/            # Three.js scene definitions
│   │   ├── shaders/           # Custom GLSL shaders
│   │   ├── materials/         # Custom shader materials
│   │   ├── geometries/        # Procedural geometries
│   │   ├── effects/           # Post-processing pipelines
│   │   └── utils/             # WebGL helpers & math utilities
│   │
│   ├── animations/            # Motion systems & scroll drivers
│   │   ├── gsap/              # GSAP timelines & scroll triggers
│   │   ├── motion/            # Motion (Framer Motion) definitions
│   │   └── scroll/            # Smooth scrolling (Lenis) orchestration
│   │
│   ├── themes/                # Theme engine
│   │   ├── tokens/            # Design tokens for all 5 themes
│   │   ├── configurations/    # Theme definitions (Obsidian, Canvas, etc.)
│   │   └── providers/         # Theme context providers
│   │
│   ├── editor/                # CMS rich text & block editor
│   │   ├── extensions/        # Tiptap custom extensions
│   │   ├── blocks/            # Custom block nodes
│   │   └── renderers/         # Block rendering components
│   │
│   ├── stores/                # Global client state (Zustand)
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # Shared TypeScript interfaces & types
│   ├── constants/             # Application constants
│   ├── config/                # Environment & runtime configuration
│   ├── providers/             # Root and feature React context providers
│   │
│   ├── server/                # Server-side business logic
│   │   ├── services/          # Core domain services
│   │   ├── repositories/      # Data access layer
│   │   ├── authentication/    # Auth verification logic
│   │   └── authorization/     # Access policies & role checking
│   │
│   ├── db/                    # Database layer (D1 / Drizzle)
│   │   ├── schema/            # Drizzle table schemas
│   │   └── queries/           # Type-safe SQL queries
│   │
│   └── lib/                   # Utility libraries & security helpers
│       ├── utils/             # Shared helpers
│       └── security/          # Sanitization, hashing, cryptographic helpers
│
├── drizzle/                   # Drizzle migration files
├── scripts/                   # Build and development automation scripts
│
├── tests/                     # Test suites
│   ├── unit/                  # Unit tests
│   ├── integration/           # Integration tests
│   └── e2e/                   # Playwright end-to-end tests
│
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore specifications
├── README.md                  # Project documentation
├── package.json               # Package definitions & scripts
├── tsconfig.json              # TypeScript strict configuration
├── next.config.ts             # Next.js configuration
└── eslint.config.mjs          # Flat ESLint configuration
```

---

## 6. Local Development

### Prerequisites
- Node.js `20.x` or higher (verified on Node `v24.19.0`)
- `npm` `10.x` or higher (verified on `12.0.2`)

### Getting Started

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Setup environment variables:**
   ```bash
   cp .env.example .env.local
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the development placeholder.

4. **Run TypeScript type checking:**
   ```bash
   npx tsc --noEmit
   ```

5. **Run ESLint:**
   ```bash
   npm run lint
   ```

6. **Create a production build:**
   ```bash
   npm run build
   ```

---

## 7. Cloudflare Deployment Objective

The platform is designed to be deployed to **Cloudflare Workers** using `@opennextjs/cloudflare` via Wrangler, operating entirely within Cloudflare's free-tier limits:
- **Compute:** Cloudflare Workers (SSR, API routes)
- **Database:** Cloudflare D1 (Serverless SQLite)
- **Security:** Cloudflare Access (Zero Trust CMS protection) & Turnstile (Bot defense)
- **Analytics:** Cloudflare Web Analytics (Privacy-focused tracking)
- **Static Assets:** Cloudflare Edge Caching
