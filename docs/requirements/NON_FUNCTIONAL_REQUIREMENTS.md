# Non-Functional Requirements — Living Portfolio

> **Status:** Approved Baseline  
> **Compliance Target:** Production-Grade Web Engineering & Cloudflare Edge Runtime  
> **Related Document:** [Free-Tier Constraints](../deployment/FREE_TIER_CONSTRAINTS.md)

---

## 1. Performance and Core Web Vitals Targets

All targets represent engineering budgets to be enforced through automated CI and performance auditing:

```mermaid
flowchart LR
    A["Performance Budget"] --> B["LCP <= 2.5s"]
    A --> C["INP <= 200ms"]
    A --> D["CLS <= 0.1"]
    A --> E["Lighthouse >= 90"]
    A --> F["WebGL >= 60 FPS"]
```

| Metric | Target | Evaluation Condition |
| :--- | :--- | :--- |
| **Lighthouse Performance** | `>= 90` | Mobile & Desktop audit on public pages |
| **Largest Contentful Paint (LCP)** | `<= 2.5s` | 75th percentile on standard 4G networks |
| **Interaction to Next Paint (INP)** | `<= 200ms` | All interactive UI elements, dialogs, inputs |
| **Cumulative Layout Shift (CLS)** | `<= 0.1` | Initial page load and theme switching |
| **First Contentful Paint (FCP)** | `<= 1.5s` | Edge-served SSR HTML response |
| **Time to First Byte (TTFB)** | `<= 400ms` | Global Cloudflare edge cache hit |
| **Creative Frame Rate** | `60 FPS` | Capable GPUs (gracefully degrading to 30 FPS / static on low-tier devices) |

---

## 2. Accessibility (a11y) Requirements

- **Target:** WCAG 2.2 Level AA. These are requirements, not a claim of current product conformance; validate implemented pages and flows.
- **Keyboard Navigation:** Every interactive element (menus, command palette, tabs, code copy buttons, theme switches) must be navigable and operable using `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`.
- **Focus Management:** Visible, high-contrast focus rings (`focus-visible`); focus traps inside modals and command palette with seamless restoration upon exit.
- **Screen Reader Support:** Semantic HTML5 landmarks (`header`, `main`, `nav`, `aside`, `footer`), explicit `aria-expanded`, `aria-haspopup`, and dynamic status updates via `aria-live`.
- **Motion Accessibility:** Strict compliance with CSS `@media (prefers-reduced-motion: reduce)`. When detected, all GSAP timelines, WebGL camera journeys, and fluid transitions must immediately complete or switch to instantaneous cuts.
- **Color Contrast:** Minimum contrast ratio of **4.5:1** for standard text and **3:1** for large text and UI components across all 5 themes.

---

## 3. Security and Zero Trust Requirements

- **Zero-Trust Administrative Gateway:** All `/admin/*` and administrative API routes must be protected at the network boundary using Cloudflare Access (Identity Provider verification via GitHub / Google) and validated on the Worker with cryptographic JWT signature verification.
- **Input Validation & Sanitization:** All incoming requests (contact form, guestbook submissions, CMS updates) must be strictly validated using **Zod** schemas. Unsanitized strings must never reach database queries or JSX renderers.
- **XSS Mitigation:** Content Security Policy (CSP) headers disallowing unsafe inline scripts and untrusted remote sources. Tiptap and markdown content rendered exclusively through approved AST component mappings rather than raw `dangerouslySetInnerHTML`.
- **SQL Injection Prevention:** All database operations mediated through **Drizzle ORM** parameterized queries against Cloudflare D1. Raw string SQL concatenation is strictly forbidden.
- **Bot Mitigation:** Public submission endpoints (contact form, guestbook) guarded with **Cloudflare Turnstile** verification and server-side secret validation.

---

## 4. Edge Infrastructure & Free-Tier Reliability

- **Stateless Edge Execution:** Server-side logic must remain 100% stateless, conforming to Cloudflare Workers isolate lifecycle without persisting state in memory across requests.
- **Worker Invocation Optimization:** Public content (blog posts, project descriptions, profile details) must be heavily cached at the Cloudflare edge cache and leverage static assets (`run_worker_first: false` for media) to comfortably operate within the **100,000 requests/day** free quota.
- **Database Budget Optimization:** D1 database reads must employ compound indexes and edge caching to ensure daily read row usage remains far below the **5,000,000 rows/day** limit.
- **Deterministic Error Boundaries:** Granular Next.js error boundaries (`error.tsx`, `not-found.tsx`) preventing isolate failures from breaking whole-page rendering.

---

## 5. Device Compatibility and Responsive Design

- **Viewport Range:** Fluid responsive layouts supporting mobile (`360px+`), tablet (`768px+`), desktop (`1024px+`), and ultra-wide (`1920px+`).
- **Hardware Tiers:**
  - *Tier 1 (High Performance Desktop/Mobile):* Full Three.js scenes, procedural GLSL shaders, Lenis smooth scrolling, post-processing blooms.
  - *Tier 2 (Mid-Range / Battery Saver):* Simplified geometry, reduced particle counts, disabled heavy post-processing effects.
  - *Tier 3 (Low-End / Reduced Motion / No WebGL):* Static visual CSS/SVG fallbacks with zero WebGL overhead.
- **Cross-Browser Verification:** Modern Chromium (Chrome, Edge, Brave), WebKit (Safari iOS/macOS), and Gecko (Firefox).

---

## 6. Maintainability and Engineering Discipline

- **Strict Type Safety:** TypeScript in strict mode with zero `any` allocations and explicit type boundaries for all server-client payloads.
- **Modular Feature Isolation:** Co-location of components, hooks, types, and services within feature modules (`src/features/*`) to enforce high cohesion and low coupling.
- **Deterministic Builds:** Dependency locking with `package-lock.json`, zero unpinned floating dependencies, and automated linting via ESLint 9.

---

## 7. Related Documentation

- [Functional Requirements](./FUNCTIONAL_REQUIREMENTS.md)
- [Security Architecture](../architecture/SECURITY_ARCHITECTURE.md)
- [Cloudflare Free-Tier Constraints](../deployment/FREE_TIER_CONSTRAINTS.md)
- [Testing Strategy](../workflows/TESTING_STRATEGY.md)
