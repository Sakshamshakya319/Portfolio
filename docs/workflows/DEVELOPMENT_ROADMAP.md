# Development Roadmap — Living Portfolio

> **Brand Identity:** Always Building  
> **Lifecycle Model:** Phased Milestone Engineering with Strict Verification Gates  
> **Related Document:** [Project Progress](./PROJECT_PROGRESS.md)

---

## 1. High-Level Phase Progression

The project progresses through 14 structured phases. Each phase gates the next through verified acceptance criteria:

```mermaid
flowchart TD
    P1["Phase 1: Project Foundation & Design Planning"] --> P2["Phase 2: Application Foundation Verification"]
    P2 --> P3["Phase 3: Cloudflare Compatibility Verification"]
    P3 --> P4["Phase 4: Database Architecture & D1 Integration"]
    P4 --> P5["Phase 5: Design System & 5-Theme Engine"]
    P5 --> P6["Phase 6: Admin Security & Private CMS"]
    P6 --> P7["Phase 7: Digital Identity Homepage"]
    P7 --> P8["Phase 8: 'Thought to Creation' Intro Experience"]
    P8 --> P9["Phase 9: Modular WebGL Experience Engine"]
    P9 --> P10["Phase 10: Interactive Project Explorer"]
    P10 --> P11["Phase 11: Digital Journal & Blog Engine"]
    P11 --> P12["Phase 12: Developer Lab & Activity Timeline"]
    P12 --> P13["Phase 13: Search, Optimization & QA"]
    P13 --> P14["Phase 14: Production Edge Release"]
```

---

## 2. Phase 1 Breakdown: Project Foundation & Design Planning

Phase 1 establishes the structural, design, and governance groundwork before feature implementation:

### Task 1.1: Project Initialization & Modular Directory Structure
- **Status:** **Completed**
- **Dependencies:** None
- **Scope:** Clean Next.js 16 App Router initialization in repository root, TypeScript strict mode, Tailwind CSS v4, ESLint 9, 64-directory modular architecture with `.gitkeep` files, placeholder homepage in `(public)` route group, zero route collisions.
- **Acceptance Criteria:** `tsc --noEmit` pass, `eslint` pass, `next build` pass, dev server starts and responds with HTTP 200.

### Task 1.2: Project Documentation, Architecture & AI Agent Rules
- **Status:** **In Progress**
- **Dependencies:** Task 1.1
- **Scope:** Comprehensive specifications across `docs/` (Requirements, Architecture, Design, Deployment, Workflows), verified Cloudflare free-tier analysis, SKILLS_AND_MCP_GUIDE.md, PROJECT_PROGRESS.md, persistent workspace rules (`.agents/rules/` and `AGENTS.md`).
- **Acceptance Criteria:** All 22 markdown docs created and cross-linked; zero credentials; workspace rules established without conflicts; clean build & lint verification.

### Task 1.3: Visual Identity Research & Creative Direction
- **Status:** Pending
- **Dependencies:** Task 1.2
- **Scope:** Deep-dive research into human-crafted web aesthetics, typography pairings, grid structures, and anti-template design choices representing the "Always Building" ethos.
- **Acceptance Criteria:** Creative direction document approved; moodboards, visual hierarchy rules, and layout philosophy defined.

### Task 1.4: Typography & Design Tokens Specification
- **Status:** Pending
- **Dependencies:** Task 1.3
- **Scope:** Define font families, fluid scale typography curves, color palettes, spacing variables, border radii, and elevation tokens across light/dark contrast standards.
- **Acceptance Criteria:** Complete token specification ready for Tailwind CSS v4 variable integration.

### Task 1.5: Experience Theme Specifications
- **Status:** Pending
- **Dependencies:** Task 1.4
- **Scope:** Detailed design and token specifications for all five themes: Obsidian (cinematic), Canvas (editorial), Terminal (developer), Blueprint (engineering CAD), Focus (minimalist).
- **Acceptance Criteria:** Full attribute and style definitions for each theme sharing identical semantic data keys.

### Task 1.6: First-Visit Introduction Storyboard
- **Status:** **Completed (Specification Only)**
- **Dependencies:** Task 1.5
- **Scope:** Turn-by-turn storyboard, camera positioning, particle counts, and lighting transitions for the 5-stage "From Thought to Creation" sequence (Imagine, Explore, Build, Evolve, Always Building).
- **Acceptance Criteria:** Research, narrative, five-scene storyboard, state transitions, skip/replay mechanics, persistence, five-theme behavior, responsive and reduced-motion fallbacks, performance limits, JSON models, and conceptual SVG boards documented in `docs/design/intro/`. No production introduction implemented.

### Task 1.7: Sitemap & Navigation Architecture
- **Status:** **Completed (Specification Only)**
- **Dependencies:** Task 1.2
- **Scope:** Public/admin sitemap and route inventory, primary/mobile/theme/CMS navigation, six visitor personas and ten journeys, discovery/search/command palette, relationships, URL state, breadcrumbs, loading/error, SEO, accessibility, and performance contracts.
- **Acceptance Criteria:** 28 Markdown specifications, six JSON registries, twelve SVG concepts, tracker/index updates, and documentation consistency checks in `docs/design/navigation/`. No production routes, UI, packages, or services implemented.

### Task 1.8: Responsive Design & Accessibility Standards
- **Status:** **Completed (Specification Only)**
- **Dependencies:** Task 1.4
- **Scope:** Responsive/adaptive architecture using existing Tailwind breakpoints and layout tokens, five-axis capability policy, fluid type audit, desktop/tablet/mobile layouts, WCAG 2.2 AA strategy, contrast review, performance and progressive enhancement, CMS/editor contracts.
- **Acceptance Criteria:** 24 responsive specs, 4 responsive JSON models, 13 accessibility specs, 2 accessibility JSON models, and 14 static SVG concepts in `docs/design/responsive/` and `docs/design/accessibility/`; index/progress updated; no production UI or runtime conformance claim.

### Task 1.9: Animation & WebGL Technical Architecture
- **Status:** **Completed (Specification Only)**
- **Dependencies:** Task 1.6
- **Scope:** Proposed rendering stack compatibility, property ownership/lifecycle/scheduling, route-scoped canvas and Next.js boundaries, lattice and particle model, GLSL/uniform/color/theme contracts, motion and scroll integration, intro/home handoff, adaptive quality, resource lifecycle, failure fallback, accessibility, Lab/Journal graphics, performance, bundling, and Cloudflare boundaries.
- **Acceptance Criteria:** Consolidated architecture library and seven documentation-only JSON models under `docs/design/rendering/`; fourteen conceptual diagrams embedded across Mermaid specs; ADR-009, index, progress, and Task 1.5 WebGL caveat updated; JSON and documentation links checked. No production rendering implementation, package/config/source mutation, or runtime graphics claim.

### Task 1.10: Phase 1 Final Audit & Verification Gate
- **Status:** Complete with limitations; see [Phase 1 audit](../audits/phase-1/PHASE_1_AUDIT.md).
- **Dependencies:** Tasks 1.1 through 1.9
- **Scope:** Comprehensive review of all Phase 1 deliverables, design tokens, architectural contracts, and documentation consistency before initiating Phase 2 application code.
- **Acceptance Criteria:** Audit and traceability complete. **Conditional readiness only:** Task 1.3 awaits user review and OpenNext/Workers compatibility is unverified; no formal full Phase 1 approval or production readiness is claimed.

---

## 3. Subsequent Phases Summary (Phases 2 – 14)

- **Phase 2: Application Foundation Verification** — Baseline routing, shared shell layout, error boundaries, and font loading.
- **Phase 3: Cloudflare Compatibility Verification** — Early local Wrangler/OpenNext compatibility spike before D1, CMS, or creative dependency investment; no deployment.
- **Phase 4: Database Architecture & D1 Integration** — Drizzle ORM schemas, D1 local emulation, migration scripts, and seed data.
- **Phase 5: Design System & 5-Theme Engine** — Tailwind v4 CSS variable mapping, theme switcher context, and contrast checks.
- **Phase 6: Admin Security & Private CMS** — Cloudflare Access guard, JWT verification, Tiptap editor studio, and audit logging.
- **Phase 7: Digital Identity Homepage** — Hero section, career timeline, capability matrix, and downloadable resume.
- **Phase 8: 'Thought to Creation' Intro Experience** — Canvas implementation, 5-stage timeline, skip/replay controls, and local storage state.
- **Phase 9: Modular WebGL Experience Engine** — Three.js background stages, custom GLSL shaders, and device tier fallbacks.
- **Phase 10: Interactive Project Explorer** — Case studies, filterable gallery, live demo embeds, and React Flow architecture diagrams.
- **Phase 11: Digital Journal & Blog Engine** — Shiki syntax highlighting, categories, tags, reading time, and RSS feed.
- **Phase 12: Developer Lab & Activity Timeline** — Safe interactive experiment runner, "Now" page, and automated activity streams.
- **Phase 13: Search, Optimization & QA** — Universal Command Palette (`Cmd+K`), edge caching headers, Lighthouse >= 90 audits.
- **Phase 14: Production Edge Release** — Cloudflare Workers deployment, custom domain binding, Turnstile activation, and live smoke tests.

---

## 4. Related Documentation

- [Project Progress](./PROJECT_PROGRESS.md)
- [Development Workflow](./DEVELOPMENT_WORKFLOW.md)
- [Testing Strategy](./TESTING_STRATEGY.md)
