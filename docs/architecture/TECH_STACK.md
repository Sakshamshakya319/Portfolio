# Technology Stack Specification — Living Portfolio

> **Status:** Target stack specification; installed baseline below is locally verified, future components are not
> **Classification:** Technical Compatibility & Dependency Matrix  
> **Related Document:** [System Architecture](./SYSTEM_ARCHITECTURE.md)

---

## 1. Stack Taxonomy and Implementation Status

The project categorizes all technologies into two rigorous tiers:
1. **Implemented & Verified (Task 1.1):** Installed, configured, compiled, and verified via automated build pipelines.
2. **Planned & Architecture-Ready (Future Phases):** Evaluated for compatibility and deliberately deferred to prevent bundle bloat during early foundation stages.

```mermaid
flowchart TD
    subgraph Implemented["Phase 1 Core (Verified in Task 1.1)"]
        Next["Next.js 16.4.6 (App Router)"]
        React["React 19.3.0"]
        TS["TypeScript 5.x (Strict)"]
        TW["Tailwind CSS 4.3.3"]
        ESLint["ESLint 9.x"]
        Git["Git / npm"]
    end

    subgraph Planned["Planned Technologies (Phased Integration)"]
        subgraph UIState["UI & State"]
            Shadcn["shadcn/ui"]
            Zustand["Zustand"]
            Lucide["Lucide React"]
            Cmdk["cmdk"]
            Zod["Zod"]
        end
        subgraph Creative["Creative Development"]
            Three["Three.js / R3F / Drei"]
            GSAP["GSAP"]
            Motion["Motion (Framer)"]
            Shaders["Custom GLSL"]
            Lenis["Lenis Scroll"]
        end
        subgraph Content["Content & Graphics"]
            Tiptap["Tiptap Editor"]
            Shiki["Shiki Syntax"]
            ReactFlow["React Flow"]
        end
        subgraph Infra["Edge & Cloudflare"]
            D1["Cloudflare D1"]
            Drizzle["Drizzle ORM"]
            OpenNext["@opennextjs/cloudflare"]
            Wrangler["Wrangler 4.x"]
            CFAccess["Cloudflare Access"]
            Turnstile["Cloudflare Turnstile"]
        end
    end

    Next --> Planned
```

---

## 2. Core Foundation (Implemented)

| Category | Package | Version | Status | Compatibility Rationale |
| :--- | :--- | :--- | :---: | :--- |
| **Framework** | `next` | `16.4.6` | **Local build verified** | App Router; no OpenNext adapter build was performed. Check the exact peer range for the adapter release selected. |
| **UI Library** | `react` | `19.3.0` | **Installed** | Paired with installed Next.js; app build and typecheck pass. |
| **DOM Renderer** | `react-dom` | `19.3.0` | **Verified** | Standard paired release with React 19. |
| **Styling** | `tailwindcss` | `4.3.3` | **Verified** | High-performance CSS engine using native `@tailwindcss/turbopack` loader. |
| **Turbopack Loader** | `@tailwindcss/turbopack` | `4.3.3` | **Verified** | Zero-PostCSS integration with Next.js Turbopack compiler. |
| **Language** | `typescript` | `^5` (`5.9.3`) | **Verified** | Strict mode checking (`tsc --noEmit` pass with zero errors). |
| **Linter** | `eslint` | `^9` (`9.39.5`) | **Verified** | Flat configuration (`eslint.config.mjs`) with Core Web Vitals and TypeScript rules. |

---

## 3. Planned Technologies & Compatibility Assessment

| Domain | Technology / Library | Intended Role | Verified vs. Assumption | Risk & Mitigation Strategy |
| :--- | :--- | :--- | :---: | :--- |
| **UI Primitives** | `shadcn/ui` + Radix | Accessible UI components | *High Confidence* | Copy-paste source components; zero runtime lock-in. Tailored for Tailwind CSS. |
| **State Management**| `Zustand` | Global client preferences & theme sync | *Verified Concept* | Zero boilerplate; pure client-side hook integration without SSR state hydration leaks. |
| **Validation** | `Zod` | Input and API schema validation | *High Confidence* | Isomorphic TypeScript-first validator with zero native Node.js dependencies. Works seamlessly on V8 edge. |
| **Icons & Palette** | `Lucide React` & `cmdk` | Iconography and universal search | *High Confidence* | Lightweight SVG wrappers and battle-tested unstyled command dialog. |
| **3D Rendering** | `Three.js` & `R3F` | WebGL 3D scenes & interactive models | *Requires Verification* | React 19 peer dependency compatibility will be validated during Phase 9 before installation. |
| **Shader Effects** | Custom GLSL | Procedural materials & light refraction | *Verified Concept* | Direct WebGL shader compilation; runs entirely on client GPU. |
| **Animation** | `GSAP` & `Motion` | Camera transitions and UI micro-motion | *High Confidence* | Pure browser JavaScript animation engines. Clean boundary: GSAP owns canvas/camera, Motion owns DOM. |
| **Smooth Scroll** | `Lenis` | Controlled page scrolling | *Assumption* | Will test on mobile safari/touch devices. Fallback to native CSS smooth scroll if performance drops. |
| **Content Editor** | `Tiptap` | Rich block-based CMS editor | *High Confidence* | Headless ProseMirror-based editor storing pure structured JSON AST. |
| **Code Highlighting**| `Shiki` | Server-rendered syntax highlighting | *Requires Verification* | Shiki supports WebAssembly and edge runtimes. Tested during Phase 11. |
| **Interactive Nodes**| `React Flow` | Architecture and pipeline diagrams | *High Confidence* | Client-side vector canvas; uses structured JSON node definitions. |
| **Database ORM** | `Drizzle ORM` | Type-safe SQL builder for D1 | *Verified Concept* | Officially supported Cloudflare D1 driver (`drizzle-orm/d1`) designed specifically for Workers. |
| **Edge Compute** | Cloudflare Workers | Edge serverless execution | *Planned; unverified* | Requires an OpenNext/Wrangler compatibility preview. |
| **Database** | Cloudflare D1 | Serverless SQLite relational storage | *Planned; limits documented* | Binding, migration, query, and failure behavior remain untested. |

---

## 4. Strict Dependency Addition Policy

To prevent dependency creep, bloat, and edge incompatibilities:
1. **No Speculative Installs:** Dependencies are installed strictly in the task that implements their feature.
2. **Edge Compatibility Gate:** Any package with native C/C++ bindings or unpolyfilled Node.js core modules (`fs`, `child_process`, `net`) is strictly prohibited.
3. **Bundle Size Audit:** Every added client library must be analyzed using bundle visualizer tooling to ensure client chunks do not compromise the 2.5s LCP budget.

---

## 5. Related Documentation

- [System Architecture](./SYSTEM_ARCHITECTURE.md)
- [Frontend Architecture](./FRONTEND_ARCHITECTURE.md)
- [Free-Tier Constraints](../deployment/FREE_TIER_CONSTRAINTS.md)
