# Functional Requirements — Living Portfolio

> **Status:** Approved Baseline  
> **Target Scope:** Core Platform, Creative Engine & Private CMS  
> **Related Architecture:** [System Architecture](../architecture/SYSTEM_ARCHITECTURE.md)

---

## 1. Domain Breakdown

The Living Portfolio platform comprises 8 primary user-facing subsystems and 1 administrative subsystem:

```mermaid
graph TD
    Client["Visitor / Reader"] --> Identity["1. Digital Identity"]
    Client --> Intro["2. 'From Thought to Creation' Experience"]
    Client --> Themes["3. 5 Experience Themes"]
    Client --> Projects["4. Project Explorer"]
    Client --> Journal["5. Digital Journal"]
    Client --> Lab["6. Developer Lab"]
    Client --> Cmd["7. Universal Command Palette"]
    Client --> Activity["8. Living Activity Timeline"]
    
    Admin["Authenticated Owner"] --> CMS["9. Private Edge CMS"]
    CMS -.->|Publishes Content| Projects
    CMS -.->|Publishes Posts| Journal
    CMS -.->|Registers Demos| Lab
    CMS -.->|Triggers Events| Activity
```

---

## 2. Subsystem Specifications

### 2.1. Digital Identity
- **Interactive Overview:** High-impact, accessible representation of professional identity, core engineering values, and current pursuits.
- **Career & Education Journey:** Chronological visualization of professional engineering milestones, technical leadership roles, and academic foundation.
- **Technical Capabilities Matrix:** Categorized taxonomy of competencies (Systems, Frontend, Backend, Creative Dev, Cloud/Edge, Tooling) with verified practical application contexts rather than arbitrary percentage bars.
- **Verified Achievements:** Accreditations, open-source contributions, awards, and notable technical milestones.
- **Curated Résumé:** On-demand digital résumé view and downloadable optimized PDF format.
- **Verified Professional Links:** Direct, verifiable endpoints to GitHub, LinkedIn, technical blogs, and cryptographic public keys.

### 2.2. "From Thought to Creation" Introduction Experience
- **Conceptual Narrative:** Multi-phase sequence illustrating the creative and engineering progression:
  1. *Imagine* (Atmospheric seed, abstract concept)
  2. *Explore* (Deconstruction, architectural schematics)
  3. *Build* (Assembly of geometry, shader code, and logic)
  4. *Evolve* (Refinement, optimization, and polish)
  5. *Always Building* (Signature crystallization into the portfolio interface)
- **First-Visit Detection:** Automatically triggered only on initial visit using lightweight local storage persistence.
- **Controls & Overrides:**
  - Dedicated **Skip** button visible at all stages.
  - Dedicated **Replay** trigger accessible via footer and Command Palette.
  - Automatic bypass when visitors land directly on specific deep links (e.g. `/blog/[slug]`, `/work/[slug]`, `/resume`).
- **Resilience & Fallbacks:**
  - Automatic bypass when `prefers-reduced-motion` is detected in media queries.
  - Graceful static CSS/SVG fallback on devices lacking WebGL2 support.

### 2.3. Five Shared Experience Themes
The platform provides five alternative visual representations driven by a shared data layer:
1. **Obsidian:** Cinematic digital identity featuring deep dark values, atmospheric WebGL depth, and subtle light refraction.
2. **Canvas:** Editorial digital journal focused on long-form typography, high contrast, structured layout grids, and print-like aesthetics.
3. **Terminal:** Monospaced, command-driven developer environment with interactive ASCII accents and raw technical aesthetics.
4. **Blueprint:** Precision engineering CAD interface utilizing schematic borders, technical metadata callouts, and isometric diagrams.
5. **Focus:** Ultra-minimalist, high-density professional presentation stripped of non-essential decorative elements for rapid scanning.
- **Shared Data & Logic:** All five themes share identical database records, URL routes, SEO metadata, and business logic.
- **Theme Persistence:** Theme selection persists across client sessions using local cookies/storage.

### 2.4. Interactive Project Explorer
- **Listing & Categorization:** Filterable, searchable portfolio of production applications, libraries, and architectural prototypes.
- **Deep Case Studies:** Structured narratives covering:
  - Problem domain, objectives, and constraints
  - Architecture breakdown with interactive [React Flow](../architecture/FRONTEND_ARCHITECTURE.md) diagrams
  - Technical trade-offs, roadblocks, and solutions
  - Performance benchmarks and deployment metrics
- **Interactive Demonstrations & Media:** Embedded live sandbox widgets, interactive component previews, and video walkthroughs.
- **Changelog & Version History:** Visual evolution of each project across versions.

### 2.5. Digital Journal
- **Article Categorization & Discovery:** Searchable and filterable by tags, technical categories, reading duration, and publication date.
- **Structured Content Format:** Rich technical articles rendered from validated structured Tiptap JSON.
- **Interactive Code Blocks:** Shiki-powered server-side syntax highlighting with line numbering, copy-to-clipboard, and line highlight callouts.
- **Component Embeds:** Interactive client-side React widgets and architecture schematics embedded directly in articles.
- **Revisions & Status:** Strict separation of `Draft`, `Scheduled`, and `Published` states with revision history.

### 2.6. Developer Lab
- **Interactive Experiment Showcase:** Dedicated sandbox for shaders, mathematical simulations, creative algorithms, and experimental UI patterns.
- **Approved Executable Component Registry:** Safe client-side registry mapping verified interactive widgets to sandbox pages without executing arbitrary unsanitized database scripts.
- **Technical Context:** In-depth documentation accompanying each experiment detailing algorithms, GLSL techniques, and performance considerations.

### 2.7. Universal Command Palette (`Cmd + K` / `Ctrl + K`)
- **Global Navigation:** Instant keyboard-driven routing to any section, project, post, or experiment.
- **Search & Filtering:** Real-time client-side search across indexed projects, blogs, and experiments.
- **Action Triggers:** Switch experience themes, replay introduction experience, toggle sound effects, and copy contact details.
- **Accessibility target:** WCAG 2.2 AA keyboard navigation (Arrow keys, Enter, Escape) and screen-reader support; verify against implemented UI before claiming conformance.

### 2.8. Living Activity Timeline
- **Chronological Feed:** Aggregated stream of recent technical endeavors, including:
  - Published articles and case study revisions
  - Lab experiments released
  - Current reading and technology exploration ("Now" page)
  - Open-source updates and project milestones
- **Automated Logging:** The private CMS automatically emits activity timeline events upon publishing content.

### 2.9. Private Content Management System (CMS)
- **Zero-Trust Administrative Gateway:** Authenticated access secured via Cloudflare Access and hardened server-side authorization.
- **Administrative Modules:**
  - **Overview Dashboard:** Metrics, recent activity, system health, and quick actions.
  - **Project Manager:** Authoring, metadata, architecture diagram editor, and media association.
  - **Journal Manager:** Rich block-based article editor (Tiptap), revision history, and taxonomy.
  - **Lab Manager:** Experiment metadata, parameter configurations, and registry mapping.
  - **Activity & Timeline Manager:** Manual status entries and automated event feeds.
  - **Profile & Identity Manager:** Bio updates, capability matrices, and resume synchronization.
  - **Contact Inbox & Guestbook Moderation:** Reviewing inbound messages and approving guestbook comments.
  - **SEO & Settings:** Global metadata, theme defaults, and cache purge triggers.
  - **Audit Logs:** Immutable audit log tracking administrative modifications.

---

## 3. Related Documentation

- [Project Vision](./PROJECT_VISION.md)
- [Non-Functional Requirements](./NON_FUNCTIONAL_REQUIREMENTS.md)
- [Feature Matrix & Priorities](./FEATURE_MATRIX.md)
- [CMS Publishing Workflow](../workflows/CONTENT_PUBLISHING_WORKFLOW.md)
