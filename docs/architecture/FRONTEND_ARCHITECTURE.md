# Frontend Architecture — Living Portfolio

> **Status:** Approved Baseline  
> **Paradigm:** React Server Components + Selective Client Island Hydration  
> **Related Document:** [System Architecture](./SYSTEM_ARCHITECTURE.md)

---

## 1. Component Hierarchy and Directory Organization

The frontend codebase is organized using a feature-driven modular structure inside `src/`:

```text
src/
├── app/                       # Next.js App Router root
│   ├── (public)/              # Visitor-facing public route group
│   │   ├── layout.tsx         # Public shell: Header, Footer, Nav, CmdK, ThemeProvider
│   │   └── page.tsx           # Homepage
│   ├── (admin)/               # Private CMS route group
│   │   ├── layout.tsx         # Admin shell: Access Guard, Sidebar, Admin Nav
│   │   └── admin/page.tsx     # CMS Dashboard Overview
│   └── globals.css            # Tailwind CSS v4 & theme design token variables
│
├── components/                # Cross-cutting UI primitives
│   ├── ui/                    # Base design primitives (button, dialog, input, card, badge)
│   ├── layout/                # Page frames, containers, grids, section dividers
│   ├── shared/                # Breadcrumbs, code blocks, media wrappers, error fallbacks
│   └── navigation/            # Main navbar, mobile menu, footer, theme picker
│
├── features/                  # Domain-driven feature modules
│   ├── identity/              # Bio, career milestones, capability matrix, resume viewer
│   ├── projects/              # Project gallery, filter bar, case study reader, demo embeds
│   ├── journal/               # Article listings, tag pills, reading-time badges, post body
│   ├── lab/                   # Experiment grid, parameter controls, sandbox runner
│   ├── activity/              # Timeline feed, "Now" page cards, changelog badges
│   ├── command-palette/       # cmdk modal, search algorithms, keyboard listener
│   ├── contact/               # Contact form, Turnstile validator, status alerts
│   └── admin/                 # CMS form builders, revision tables, data charts
│
├── experience/                # Signature interactive storytelling
│   ├── intro/                 # "From Thought to Creation" 5-stage canvas & camera controls
│   ├── transitions/           # Page transition wrappers & shared layout morphs
│   └── preferences/           # User preference toggles (motion, sound, theme override)
│
├── webgl/                     # Three.js & GLSL creative rendering engine
│   ├── scenes/                # Scene definitions (IntroScene, AmbientScene, LabScene)
│   ├── shaders/               # Custom GLSL vertex & fragment shaders (.vert, .frag)
│   ├── materials/             # ShaderMaterial abstractions & uniform bridges
│   ├── geometries/            # Procedural meshes (particles, coordinate wireframes)
│   ├── effects/               # Post-processing pipelines (selective bloom, chromatic split)
│   └── utils/                 # Device detection, canvas resize observer, WebGL context loss
│
├── animations/                # Orchestrated motion drivers
│   ├── gsap/                  # Camera timelines, scrubbed scroll triggers, intro choreography
│   ├── motion/                # Framer/Motion micro-interactions, spring physics, modal reveals
│   └── scroll/                # Lenis smooth scroll provider and virtual scroll bridges
│
└── themes/                    # Visual presentation engine
    ├── tokens/                # CSS variable maps for Obsidian, Canvas, Terminal, Blueprint, Focus
    ├── configurations/        # Metadata, fonts, and theme-specific layout rules
    └── providers/             # ThemeContext, cookie synchronization, and DOM injection
```

---

## 2. Server vs. Client Component Boundaries

```mermaid
flowchart TD
    subgraph ServerSide["Server-Side Execution (V8 Isolate)"]
        ServerPage["Server Component (Page / Layout)"]
        DataFetch["Direct Service Fetch (Drizzle/D1)"]
        ShikiParser["Shiki Code Syntax Rendering"]
        SEOGen["generateMetadata() for Social Previews"]
    end

    subgraph ClientBoundary["'use client' Boundary"]
        InteractiveIsland["Interactive UI Island (Button, Input, Form)"]
        ThemeContext["Theme & Experience Context Providers"]
        CmdkDialog["cmdk Command Palette Modal"]
        LazyWebGL["dynamic(() => import('./Canvas'), { ssr: false })"]
    end

    ServerPage --> DataFetch
    ServerPage --> ShikiParser
    ServerPage --> SEOGen
    ServerPage -->|Serializes Clean Props| ClientBoundary
```

### 2.1. Server Components (Default)
- **Role:** All pages, article content renderers, case study layouts, and static UI wrappers.
- **Benefits:** Zero client bundle overhead for static markup, direct parameterized database access, and immediate search engine indexing.

### 2.2. Client Components (`'use client'`)
- **Role:** Form inputs, modal dialogues, interactive filters, command palette, audio toggles, and WebGL stages.
- **Rule of Isolation:** Client components are pushed as far down the component tree as possible (leaf nodes) to maximize static HTML streaming.

---

## 3. Creative Technology Coordination

To prevent visual conflicts, frame drops, and competing transform engines:

```mermaid
flowchart LR
    ScrollEvent["User Scroll / Input"]
    
    subgraph Drivers["Distinct Animation Drivers"]
        Lenis["Lenis (Smooth Scroll Bridge)"]
        GSAP["GSAP (Camera & Scene Choreography)"]
        Motion["Motion (DOM UI Reveals & Modals)"]
        R3F["Three.js / R3F (WebGL Render Loop)"]
    end

    ScrollEvent --> Lenis
    Lenis -->|Normalized Scroll Delta| GSAP
    Lenis -->|Scroll Progress| R3F
    
    Motion -.->|Independent DOM Layout| UIControls["Modals, Dropdowns, Cards"]
```

| Technology | Strict Responsibility | Prohibited Usages |
| :--- | :--- | :--- |
| **Three.js / R3F** | 3D models, particle systems, custom GLSL shaders | Do not render standard DOM text or UI buttons in 3D canvas. |
| **GSAP** | Multi-step intro timeline, camera movements, scrubbed scroll | Do not use for basic micro-interactions (hover, tooltips, modals). |
| **Motion** | Component mount/unmount animations, dialog popups, spring tabs | Do not animate Three.js camera or mutate 3D object transforms. |
| **Lenis** | Viewport scroll normalization and smooth inertia | Do not hijack native scroll on devices with touch gestures or reduced motion. |
| **React Flow** | Interactive system architecture and pipeline diagrams | Do not use for static image illustrations. |

---

## 4. State Management Architecture

- **Global Experience State (Zustand):**
  - Active theme selection (`themeStore`)
  - Experience preferences (`soundEnabled`, `reducedMotion`, `introCompleted`)
  - Command palette open/closed state (`commandStore`)
- **Server Data State:**
  - Handled via React Server Components and Next.js server actions/cache revalidation. No global client cache (like Redux or TanStack Query) is needed for public read-only content, saving ~50 KB of bundle weight.

---

## 5. Related Documentation

- [System Architecture](./SYSTEM_ARCHITECTURE.md)
- [Design Vision](../design/DESIGN_VISION.md)
- [Experience Overview](../design/EXPERIENCE_OVERVIEW.md)
