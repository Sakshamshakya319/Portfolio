# Living Portfolio Documentation Index

> **Brand Identity:** Always Building
> **Architecture Target:** Next.js 16 on Cloudflare Workers via OpenNext (not yet verified)
> **Master Documentation Directory:** `docs/`

---

## 1. Documentation Map & Navigation

Welcome to the comprehensive technical and design documentation for **Living Portfolio**. Use the directory below to navigate across system specifications, architectural decisions, creative design research, and operational workflows:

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
    Des --> Exp["experiences/ (Task 1.5 Experience Modes)"]
    Des --> Sys["system/ (Task 1.4 Design System)"]
    Des --> Res["research/ (Task 1.3 Library)"]

    Exp --> E_Arch["EXPERIENCE_ARCHITECTURE.md"]
    Exp --> E_Eng["THEME_ENGINE_SPECIFICATION.md"]
    Exp --> E_Cfg["THEME_CONFIGURATION_CONTRACT.md"]
    Exp --> E_Prs["THEME_PERSISTENCE_STRATEGY.md"]
    Exp --> E_Sel["THEME_SELECTOR_UX.md"]
    Exp --> E_Trn["THEME_TRANSITION_SYSTEM.md"]
    Exp --> E_Cmp["THEME_COMPONENT_VARIANTS.md"]
    Exp --> E_Lay["THEME_LAYOUT_VARIATIONS.md"]
    Exp --> E_Rte["ROUTE_THEME_MATRIX.md"]
    Exp --> E_Hme["HOMEPAGE_THEME_MATRIX.md"]
    Exp --> E_Wgl["WEBGL_THEME_INTEGRATION.md"]
    Exp --> E_A11y["THEME_ACCESSIBILITY.md"]
    Exp --> E_Prf["THEME_PERFORMANCE_STRATEGY.md"]
    Exp --> E_Cms["CMS_APPEARANCE_STRATEGY.md"]
    Exp --> E_Tst["THEME_TESTING_STRATEGY.md"]
    Exp --> E_Acc["THEME_ACCEPTANCE_CRITERIA.md"]

    Sys --> S_DS["DESIGN_SYSTEM.md"]
    Sys --> S_Tok["TOKEN_ARCHITECTURE.md"]
    Sys --> S_Typ["TYPOGRAPHY_SYSTEM.md"]
    Sys --> S_Edt["EDITORIAL_TYPOGRAPHY.md"]
    Sys --> S_Fnt["FONT_LICENSES_AND_LOADING.md"]
    Sys --> S_Clr["COLOR_SYSTEM.md"]
    Sys --> S_Pal["THEME_COLOR_PALETTES.md"]
    Sys --> S_Cnt["COLOR_CONTRAST_MATRIX.md"]
    Sys --> S_Spc["SPACING_AND_LAYOUT.md"]
    Sys --> S_Brd["SHAPE_AND_BORDER_SYSTEM.md"]
    Sys --> S_Elv["ELEVATION_AND_SURFACES.md"]
    Sys --> S_Ico["ICONOGRAPHY.md"]
    Sys --> S_Mot["MOTION_TOKENS.md"]
    Sys --> S_Wgl["WEBGL_DESIGN_TOKENS.md"]
    Sys --> S_Cmp["COMPONENT_DESIGN_CONTRACTS.md"]
    Sys --> S_Tw4["TAILWIND_V4_INTEGRATION.md"]
    Sys --> S_Acc["DESIGN_SYSTEM_ACCEPTANCE.md"]

    Res --> R_Prop["CREATIVE_DIRECTION_PROPOSAL.md"]
    Res --> R_Dirs["CREATIVE_DIRECTIONS.md"]
    Res --> R_Motif["SIGNATURE_VISUAL_MOTIF.md"]
    Res --> R_Mood["THEME_MOODBOARDS.md"]
    Res --> R_Home["HOMEPAGE_COMPOSITION.md"]
    Res --> R_Type["TYPOGRAPHY_EXPLORATION.md"]
    Res --> R_Lib["REFERENCE_LIBRARY.md"]
    Res --> R_Int["INTERACTION_REFERENCE_LIBRARY.md"]
    Res --> R_Feas["TECHNICAL_FEASIBILITY.md"]
    Res --> R_Eval["DESIGN_EVALUATION_MATRIX.md"]
    Res --> R_Apple["APPLE_WELCOME_RESEARCH.md"]
    Res --> R_Brand["BRAND_IDENTITY_EXPLORATION.md"]
    Res --> R_Res["DESIGN_RESEARCH.md"]

    Work --> Dev_R["DEVELOPMENT_ROADMAP.md"]
    Work --> Dev_W["DEVELOPMENT_WORKFLOW.md"]
    Work --> Pub_W["CONTENT_PUBLISHING_WORKFLOW.md"]
    Work --> Tst_S["TESTING_STRATEGY.md"]
    Work --> Skl_G["SKILLS_AND_MCP_GUIDE.md"]
    Work --> P_Prg["PROJECT_PROGRESS.md"]
    Work --> P_Audit["audits/phase-1/PHASE_1_AUDIT.md"]
    Work --> P_Backlog["IMPLEMENTATION_BACKLOG.md"]

    Dep --> CF_St["CLOUDFLARE_STRATEGY.md"]
    Dep --> FT_Cn["FREE_TIER_CONSTRAINTS.md"]
```

---

## 2. Directory Breakdown

### Phase 1 Audit and Handoff
- [**Phase 1 Audit**](./audits/phase-1/PHASE_1_AUDIT.md) — Actual repository state, Tasks 1.1–1.10 disposition, verification evidence, open gates, and conditional readiness.
- [**Requirements Traceability**](./audits/phase-1/REQUIREMENTS_TRACEABILITY.md) — Feature IDs mapped to source/spec evidence, status, risks, and acceptance proof.
- [**Architecture Consistency**](./audits/phase-1/ARCHITECTURE_CONSISTENCY.md) — Canonical runtime, route, security, and ADR distinctions.
- [**Design System Audit**](./audits/phase-1/DESIGN_SYSTEM_AUDIT.md) and [**Accessibility/Performance Review**](./audits/phase-1/ACCESSIBILITY_AND_PERFORMANCE_REVIEW.md) — Token calculations and unverified runtime requirements.
- [**Technology Compatibility**](./audits/phase-1/TECHNOLOGY_COMPATIBILITY.md) and [**Cloudflare Readiness**](./audits/phase-1/CLOUDFLARE_READINESS.md) — Installed baseline and adapter/Workers verification gate.
- [**Security/Dependency Review**](./audits/phase-1/SECURITY_AND_DEPENDENCY_REVIEW.md) and [**Risk Register**](./audits/phase-1/RISK_REGISTER.md).
- [**Acceptance Report**](./audits/phase-1/PHASE_1_ACCEPTANCE_REPORT.md) — Conditional Phase 2 readiness decision.
- [**Implementation Backlog**](./workflows/IMPLEMENTATION_BACKLOG.md), [**Dependency Graph**](./workflows/IMPLEMENTATION_DEPENDENCIES.md), [**Phase 2 Tasks**](./workflows/PHASE_2_TASKS.md), and [**Codex Handoff**](./workflows/CODEX_IMPLEMENTATION_HANDOFF.md).

### 2.1. Requirements (`docs/requirements/`)
- [**Project Vision**](./requirements/PROJECT_VISION.md) — The "Always Building" ethos, core pillars, high-level user experiences, and project boundaries.
- [**Functional Requirements**](./requirements/FUNCTIONAL_REQUIREMENTS.md) — Detailed functional specifications for all 9 platform subsystems.
- [**Non-Functional Requirements**](./requirements/NON_FUNCTIONAL_REQUIREMENTS.md) — Core Web Vitals budgets, WCAG 2.2 AA target, device tiering, and security requirements.
- [**Feature Matrix & Priorities**](./requirements/FEATURE_MATRIX.md) — Prioritized feature matrix (P0/P1/P2) with target implementation phases and acceptance criteria.

### 2.2. Architecture (`docs/architecture/`)
- [**System Architecture**](./architecture/SYSTEM_ARCHITECTURE.md) — End-to-end topology, client-server processing boundaries, and route group isolation.
- [**Technology Stack Specification**](./architecture/TECH_STACK.md) — Verified foundation packages vs planned dependencies, edge compatibility assessment.
- [**Environment and Dependency Configuration**](./architecture/ENVIRONMENT_CONFIGURATION.md) — Current Node/npm policy, validated public URL, server-only config boundary, and future Cloudflare binding rules.
- [**Frontend Architecture**](./architecture/FRONTEND_ARCHITECTURE.md) — RSC vs Client island boundaries, creative animation driver coordination, and Zustand state management.
- [**Backend Architecture**](./architecture/BACKEND_ARCHITECTURE.md) — Edge server execution model, service/repository pattern, and error boundary protocols.
- [**Database Overview**](./architecture/DATABASE_OVERVIEW.md) — Relational schema entities, Tiptap AST/React Flow JSON columns, and indexing strategies.
- [**Security Architecture & Threat Model**](./architecture/SECURITY_ARCHITECTURE.md) — Zero-Trust Cloudflare Access model, CSP directives, XSS/SQLi mitigations, and audit logging.
  - [**Architecture Decision Records (ADRs)**](./architecture/ARCHITECTURE_DECISIONS.md) — Formal records (ADR-001 through ADR-009) capturing pivotal architectural choices.

### 2.3. Design & Creative Research (`docs/design/` & `docs/design/research/`)
- [**Design Vision**](./design/DESIGN_VISION.md) — Human-crafted visual philosophy, anti-patterns to avoid, and aesthetic foundations for all 5 themes.
- [**Experience Overview**](./design/EXPERIENCE_OVERVIEW.md) — Storyboard mechanics for the "From Thought to Creation" intro experience, theme engine synchronization, and hardware fallbacks.
- **Task 1.8 Responsive Architecture (`docs/design/responsive/`):** [Responsive Architecture](./design/responsive/RESPONSIVE_ARCHITECTURE.md), [Breakpoints](./design/responsive/BREAKPOINT_STRATEGY.md), [Grid and Containers](./design/responsive/GRID_AND_CONTAINER_SYSTEM.md), [Device Policy](./design/responsive/DEVICE_CAPABILITY_POLICY.md), [Typography Audit](./design/responsive/RESPONSIVE_TYPOGRAPHY.md), [Homepage Layouts](./design/responsive/HOMEPAGE_RESPONSIVE_LAYOUTS.md), [Five-Theme Matrix](./design/responsive/THEME_RESPONSIVE_MATRIX.md), [Intro Adaptation](./design/responsive/INTRO_RESPONSIVE_STRATEGY.md), [Mobile Navigation](./design/responsive/MOBILE_NAVIGATION_UX.md), [Touch/Pointer](./design/responsive/TOUCH_AND_POINTER_INTERACTIONS.md), [Project Explorer](./design/responsive/PROJECT_RESPONSIVE_ARCHITECTURE.md), [Digital Journal](./design/responsive/JOURNAL_RESPONSIVE_ARCHITECTURE.md), [React Flow](./design/responsive/REACT_FLOW_RESPONSIVE_STRATEGY.md), [Developer Lab](./design/responsive/LAB_RESPONSIVE_ARCHITECTURE.md), [WebGL Policy](./design/responsive/WEBGL_RESPONSIVE_POLICY.md), [Scroll/Viewport](./design/responsive/SCROLL_AND_VIEWPORT_STRATEGY.md), [Studio CMS](./design/responsive/CMS_RESPONSIVE_ARCHITECTURE.md), [Editor](./design/responsive/EDITOR_RESPONSIVE_STRATEGY.md), [Media](./design/responsive/RESPONSIVE_MEDIA_STRATEGY.md), [Component Contracts](./design/responsive/RESPONSIVE_COMPONENT_CONTRACTS.md), [Performance Budgets](./design/responsive/PERFORMANCE_BUDGETS.md), [Progressive Enhancement](./design/responsive/PROGRESSIVE_ENHANCEMENT.md), [Future Testing Matrix](./design/responsive/RESPONSIVE_TESTING_MATRIX.md), and [Acceptance Criteria](./design/responsive/RESPONSIVE_ACCEPTANCE_CRITERIA.md). Four JSON models are in `design/responsive/specifications/`; fourteen conceptual SVGs are in `design/responsive/concepts/`.
- **Task 1.8 Accessibility (`docs/design/accessibility/`):** [Accessibility Architecture](./design/accessibility/ACCESSIBILITY_ARCHITECTURE.md), [WCAG Requirements Matrix](./design/accessibility/WCAG_REQUIREMENTS_MATRIX.md), [Semantic HTML](./design/accessibility/SEMANTIC_HTML_STRATEGY.md), [Keyboard](./design/accessibility/KEYBOARD_ACCESSIBILITY.md), [Screen Readers](./design/accessibility/SCREEN_READER_STRATEGY.md), [Color Review](./design/accessibility/COLOR_AND_CONTRAST_REVIEW.md), [Reduced Motion](./design/accessibility/REDUCED_MOTION_POLICY.md), [Zoom and Reflow](./design/accessibility/ZOOM_AND_REFLOW.md), [Touch Targets](./design/accessibility/TOUCH_TARGET_POLICY.md), [Forms](./design/accessibility/FORM_ACCESSIBILITY.md), [Interactive Content](./design/accessibility/INTERACTIVE_CONTENT_ACCESSIBILITY.md), [Future Testing Strategy](./design/accessibility/ACCESSIBILITY_TESTING_STRATEGY.md), and [Acceptance Criteria](./design/accessibility/ACCESSIBILITY_ACCEPTANCE_CRITERIA.md). Two JSON models are in `design/accessibility/specifications/`.
- **Task 1.7 Sitemap & Navigation (`docs/design/navigation/`):** [Information Architecture](./design/navigation/INFORMATION_ARCHITECTURE.md), [Website Sitemap](./design/navigation/WEBSITE_SITEMAP.md), [Public Route Inventory](./design/navigation/PUBLIC_ROUTE_INVENTORY.md), [Admin Route Inventory](./design/navigation/ADMIN_ROUTE_INVENTORY.md), [Next.js Route Architecture](./design/navigation/NEXTJS_ROUTE_ARCHITECTURE.md), [Primary Navigation](./design/navigation/PRIMARY_NAVIGATION.md), [Mobile Navigation](./design/navigation/MOBILE_NAVIGATION.md), [Five Theme Variants](./design/navigation/THEME_NAVIGATION_VARIANTS.md), [Six Homepage Chapters](./design/navigation/HOMEPAGE_CHAPTER_NAVIGATION.md), [CMS Navigation](./design/navigation/CMS_NAVIGATION.md), [Visitor Personas](./design/navigation/VISITOR_PERSONAS.md), [Visitor Journeys](./design/navigation/VISITOR_JOURNEYS.md), [Project Discovery](./design/navigation/PROJECT_DISCOVERY.md), [Journal Discovery](./design/navigation/JOURNAL_DISCOVERY.md), [Lab Discovery](./design/navigation/LAB_DISCOVERY.md), [Command Palette](./design/navigation/COMMAND_PALETTE_ARCHITECTURE.md), [Search Architecture](./design/navigation/SEARCH_ARCHITECTURE.md), [Content Relationships](./design/navigation/CONTENT_RELATIONSHIPS.md), [Navigation State](./design/navigation/NAVIGATION_STATE_MANAGEMENT.md), [Breadcrumbs](./design/navigation/BREADCRUMB_STRATEGY.md), [Footer](./design/navigation/FOOTER_ARCHITECTURE.md), [Route Transitions](./design/navigation/ROUTE_TRANSITIONS.md), [Loading/Empty/Error States](./design/navigation/LOADING_EMPTY_ERROR_STATES.md), [SEO and Indexing](./design/navigation/SEO_AND_INDEXING.md), [Accessibility](./design/navigation/NAVIGATION_ACCESSIBILITY.md), [Performance](./design/navigation/NAVIGATION_PERFORMANCE.md), [Future Testing Strategy](./design/navigation/NAVIGATION_TESTING_STRATEGY.md), and [Acceptance Criteria](./design/navigation/NAVIGATION_ACCEPTANCE_CRITERIA.md). Six JSON registries are in `design/navigation/specifications/`; twelve static SVG concepts are in `design/navigation/concepts/`.
- **Task 1.6 First-Visit Introduction (`docs/design/intro/`):** [Introduction Vision](./design/intro/INTRODUCTION_VISION.md), [Apple Experience Research](./design/intro/APPLE_EXPERIENCE_RESEARCH.md), [Narrative and Copy](./design/intro/NARRATIVE_AND_COPY.md), [Cinematic Storyboard](./design/intro/CINEMATIC_STORYBOARD.md), [Master Timeline](./design/intro/MASTER_ANIMATION_TIMELINE.md), [State Machine](./design/intro/INTRO_STATE_MACHINE.md), [Theme Variations](./design/intro/THEME_INTRO_VARIATIONS.md), [Accessibility Strategy](./design/intro/ACCESSIBILITY_STRATEGY.md), [Performance Budget](./design/intro/PERFORMANCE_BUDGET.md), [Technical Architecture](./design/intro/TECHNICAL_ARCHITECTURE.md), [Acceptance Criteria](./design/intro/INTRO_ACCEPTANCE_CRITERIA.md), and related specifications, future test plan, five JSON models, and conceptual storyboard SVGs.
- **Task 1.9 Creative Rendering Architecture (`docs/design/rendering/`):** [Master architecture](./design/rendering/CREATIVE_RENDERING_ARCHITECTURE.md) links technology compatibility, animation ownership/lifecycle, canvas and Next.js boundaries, lattice geometry/states, particles, GLSL/uniforms, color/theme materials, camera/lighting, intro/home handoff, interaction/quality, resources/render loops/recovery, accessibility, Lab/Journal graphics, assets/performance/Cloudflare, and future debugging/testing/acceptance. Seven JSON reference models are in `design/rendering/specifications/`. Mermaid diagrams are embedded in the relevant specifications. All decisions are proposals; no production rendering code was added.
- **Task 1.5 Experience Themes & Architecture (`docs/design/experiences/`):**
  - [**Experience Architecture**](./design/experiences/EXPERIENCE_ARCHITECTURE.md) — Core multi-theme philosophy, shared identity invariants, and 3-layer preference separation.
  - [**Theme Engine Specification**](./design/experiences/THEME_ENGINE_SPECIFICATION.md) — Zero-FOUC, zero-rerender client/server architecture.
  - [**Theme Configuration Contract**](./design/experiences/THEME_CONFIGURATION_CONTRACT.md) — Typed TypeScript configuration schema for all 5 themes.
  - [**Theme Persistence Strategy**](./design/experiences/THEME_PERSISTENCE_STRATEGY.md) — Synchronous `<head>` script pattern, cacheability, and fallback matrix.
  - [**Theme Selector UX**](./design/experiences/THEME_SELECTOR_UX.md) — Tri-point architecture: Experience Dock, Gallery Modal, and Command Palette.
  - [**Theme Transition System**](./design/experiences/THEME_TRANSITION_SYSTEM.md) — Animation authority, CSS interpolation, and WebGL lerp choreography.
  - [**Theme Component Variants**](./design/experiences/THEME_COMPONENT_VARIANTS.md) — Token, presentation, and composition variation levels across 23 components.
  - [**Theme Layout Variations**](./design/experiences/THEME_LAYOUT_VARIATIONS.md) — Asymmetric editorial grids, dense monospace tables, CAD modular blocks.
  - [**Route-by-Theme Matrix**](./design/experiences/ROUTE_THEME_MATRIX.md) — Complete adaptation matrix across 15 public routes.
  - [**Six-Chapter Homepage Matrix**](./design/experiences/HOMEPAGE_THEME_MATRIX.md) — Chapter 01 to Chapter 06 narrative variations across all 5 themes.
  - [**WebGL Theme Integration**](./design/experiences/WEBGL_THEME_INTEGRATION.md) — Rendering policy, shader uniform lerp, and Focus mode unmounting.
  - [**Theme Accessibility (WCAG 2.2 AA)**](./design/experiences/THEME_ACCESSIBILITY.md) — Recalculated contrast audit, multi-modal status, and 44px touch targets.
  - [**Theme Performance Strategy**](./design/experiences/THEME_PERFORMANCE_STRATEGY.md) — Cloudflare free-tier optimization, client budgets, lazy loading.
  - [**CMS Appearance Strategy**](./design/experiences/CMS_APPEARANCE_STRATEGY.md) — Studio theme isolation and future Appearance module.
  - [**Theme Testing Strategy**](./design/experiences/THEME_TESTING_STRATEGY.md) — 5 test suites covering 22 test cases for future verification.
  - [**Theme Acceptance Criteria**](./design/experiences/THEME_ACCEPTANCE_CRITERIA.md) — 22-point acceptance checklist and consistency rubric.
  - **Individual Theme Specifications (`docs/design/experiences/themes/`):**
    - [**Obsidian Theme**](./design/experiences/themes/OBSIDIAN.md) — Flagship cinematic dark void with illuminated 3D lattice.
    - [**Canvas Theme**](./design/experiences/themes/CANVAS.md) — Tactile warm linen paper with literary ink typography and terracotta.
    - [**Terminal Theme**](./design/experiences/themes/TERMINAL.md) — Developer workspace with amber/green phosphor glow and monospace telemetry.
    - [**Blueprint Theme**](./design/experiences/themes/BLUEPRINT.md) — CAD technical drafting with cyan gridlines and architecture flowcharts.
    - [**Focus Theme**](./design/experiences/themes/FOCUS.md) — Distraction-free high-contrast monochrome with 0% WebGL overhead.
  - **Experience Machine-Readable JSON Models (`docs/design/experiences/specifications/`):**
    - [`experience-registry.json`](./design/experiences/specifications/experience-registry.json)
    - [`theme-rendering-policies.json`](./design/experiences/specifications/theme-rendering-policies.json)
    - [`theme-layout-profiles.json`](./design/experiences/specifications/theme-layout-profiles.json)
- **Task 1.4 Design System & Token Specifications (`docs/design/system/`):**
  - [**Design System Overview**](./design/system/DESIGN_SYSTEM.md) — Architecture, principles, 3-layer token model, and governance.
  - [**Token Architecture & Governance**](./design/system/TOKEN_ARCHITECTURE.md) — 3-layer token model, naming conventions, OKLCH/HEX/RGB formats, fallback chains.
  - [**Typography System**](./design/system/TYPOGRAPHY_SYSTEM.md) — 4 font families, fluid scale (`clamp()`), semantic tokens, 390px to 1920px viewports.
  - [**Editorial Typography**](./design/system/EDITORIAL_TYPOGRAPHY.md) — Digital Journal layout, 65ch reading measure, drop caps, code blocks, footnotes.
  - [**Font Licenses & Loading**](./design/system/FONT_LICENSES_AND_LOADING.md) — OFL/Apache licenses, WOFF2 self-hosting, CSS `@font-face`, size-adjust, zero CLS.
  - [**Color System**](./design/system/COLOR_SYSTEM.md) — OKLCH color primitives, semantic tokens, dark-mode native rules, alpha surfaces.
  - [**Theme Color Palettes**](./design/system/THEME_COLOR_PALETTES.md) — Complete palettes for Obsidian, Canvas, Terminal, Blueprint, and Focus.
  - [**Color Contrast Matrix**](./design/system/COLOR_CONTRAST_MATRIX.md) — WCAG 2.2 AA calculations for all 5 themes with mathematical ratios.
  - [**Spacing & Layout System**](./design/system/SPACING_AND_LAYOUT.md) — 4px baseline grid, spacing tokens, container widths, responsive margins/gutters.
  - [**Shape & Border System**](./design/system/SHAPE_AND_BORDER_SYSTEM.md) — 1px precision hairlines, corner radius scale, theme-specific border expressions.
  - [**Elevation & Surfaces**](./design/system/ELEVATION_AND_SURFACES.md) — 4 semantic surface levels, ambient shadows, glassmorphism constraints, backdrop blur.
  - [**Iconography System**](./design/system/ICONOGRAPHY.md) — Lucide React scale (12px to 32px), stroke weights, 44x44px touch targets.
  - [**Motion Tokens**](./design/system/MOTION_TOKENS.md) — Duration scale, easing curves, spring physics, strict reduced-motion overrides.
  - [**WebGL Design Tokens**](./design/system/WEBGL_DESIGN_TOKENS.md) — Canvas backgrounds, lattice wireframe, particle colors, lighting, theme bridge.
  - [**Component Design Contracts**](./design/system/COMPONENT_DESIGN_CONTRACTS.md) — Full specifications for 23 core UI components across all interactive states.
  - [**Tailwind v4 Integration**](./design/system/TAILWIND_V4_INTEGRATION.md) — `@theme` blocks, CSS variables mapping, shadcn/ui bridge, Zustand state sync.
  - [**Design System Acceptance**](./design/system/DESIGN_SYSTEM_ACCEPTANCE.md) — Complete acceptance checklist, consistency matrix, sign-off criteria.
  - **Machine-Readable Token Models (`docs/design/system/specifications/`):**
    - [`primitive-tokens.json`](./design/system/specifications/primitive-tokens.json)
    - [`semantic-tokens.json`](./design/system/specifications/semantic-tokens.json)
    - [`typography-tokens.json`](./design/system/specifications/typography-tokens.json)
    - [`layout-tokens.json`](./design/system/specifications/layout-tokens.json)
    - [`motion-tokens.json`](./design/system/specifications/motion-tokens.json)
    - [`webgl-tokens.json`](./design/system/specifications/webgl-tokens.json)
    - [`theme-palettes.json`](./design/system/specifications/theme-palettes.json)
- **Task 1.3 Creative Research Library (`docs/design/research/`):**
  - [**Creative Direction Proposal**](./design/research/CREATIVE_DIRECTION_PROPOSAL.md) — Master proposal: brand personality, hybrid direction, motif, typography, and decisions for approval.
  - [**Creative Directions**](./design/research/CREATIVE_DIRECTIONS.md) — In-depth analysis of Direction A (Evolving Identity), B (Living Archive), C (Systems Interface), and the Hybrid.
  - [**Signature Visual Motif**](./design/research/SIGNATURE_VISUAL_MOTIF.md) — 5 original procedural motif proposals and weighted evaluation (Polyhedral Lattice recommended).
  - [**Theme Moodboards**](./design/research/THEME_MOODBOARDS.md) — Moodboards and specs for Obsidian, Canvas, Terminal, Blueprint, and Focus.
  - [**Homepage Composition**](./design/research/HOMEPAGE_COMPOSITION.md) — 6-chapter editorial narrative layout with asymmetrical scale shifts.
  - [**Typography Exploration**](./design/research/TYPOGRAPHY_EXPLORATION.md) — Tripartite typography system (Sans, Serif, Mono) with self-hostable open font shortlists.
  - [**Benchmark Reference Library**](./design/research/REFERENCE_LIBRARY.md) — 15 field benchmarks (Bruno Simon, Maxime Heckel, Rauno Freiberg, Maggie Appleton, Stripe, etc.).
  - [**Interaction Reference Library**](./design/research/INTERACTION_REFERENCE_LIBRARY.md) — Curated 21st component patterns (text reveal, command palette, 3D cards, toggles).
  - [**Technical Feasibility**](./design/research/TECHNICAL_FEASIBILITY.md) — Creative tech mapping to Three.js, R3F, GLSL, GSAP, Motion, Lenis, and React Flow.
  - [**Design Evaluation Matrix**](./design/research/DESIGN_EVALUATION_MATRIX.md) — 9-criteria weighted comparative matrix scoring the creative directions.
  - [**Apple Welcome Research**](./design/research/APPLE_WELCOME_RESEARCH.md) — Deconstructing Apple's onboarding principles vs our original "From Thought to Creation" narrative.
  - [**Brand Identity Exploration**](./design/research/BRAND_IDENTITY_EXPLORATION.md) — The "Always Building" ethos and the Thought → Exploration → Creation → Evolution arc.
  - [**Design Research Synthesis**](./design/research/DESIGN_RESEARCH.md) — Executive summary of creative research and methodology.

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
2. Review [**Creative Direction Proposal**](./design/research/CREATIVE_DIRECTION_PROPOSAL.md) and [**Creative Directions**](./design/research/CREATIVE_DIRECTIONS.md) for the visual identity proposal.
3. Review [**System Architecture**](./architecture/SYSTEM_ARCHITECTURE.md) and [**Architecture Decision Records**](./architecture/ARCHITECTURE_DECISIONS.md) to grasp the edge-native technical foundation.
4. Consult [**Cloudflare Free-Tier Constraints**](./deployment/FREE_TIER_CONSTRAINTS.md) to understand operating boundaries and zero-cost guarantees.
5. Track current status in [**Project Progress Tracker**](./workflows/PROJECT_PROGRESS.md).
