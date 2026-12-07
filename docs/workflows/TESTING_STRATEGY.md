# Testing & Quality Strategy — Living Portfolio

> **Status:** Foundation Implemented (Task 2.5); End-to-End & Cloudflare Workers Gates Pending
> **Quality Gate:** Strict Evidence-Backed Automated Validation  
> **Related Document:** [Development Workflow](./DEVELOPMENT_WORKFLOW.md)

---

## 0. Implemented Verification Foundation (Task 2.5)

- **Test Runner & Coverage:** `vitest` (`4.1.12`) with `@vitest/coverage-v8` (`4.1.12`), configured in `vitest.config.mts` using the Node.js environment and `@/*` alias resolution.
- **Directory Layout:**
  - `tests/unit/` — Unit tests for `Result`, error taxonomy/normalization, validation primitives, route constants/redirect safety, environment configuration, structured logging, and `handleServerError`.
  - `tests/integration/` — Integration tests for API JSON response contracts (`tests/integration/http/`) and server/client execution boundary invariants (`tests/integration/security/`).
  - `scripts/smoke-test.mjs` — Cross-platform HTTP smoke verification against the local Next.js production build (`/`, fail-closed `/admin`, and `404` recovery).
  - `.github/workflows/ci.yml` — Least-privilege GitHub Actions workflow running `next typegen`, `typecheck`, `lint`, `test:coverage`, `build`, and `test:smoke` on `master` pushes and pull requests (local configuration only; not yet executed on GitHub).
- **npm Scripts:**
  - `npm run test`: Non-watch Vitest execution.
  - `npm run test:watch`: Local watch mode.
  - `npm run test:coverage`: V8 coverage report across implemented shared utilities (`config`, `constants`, `lib`, `server`, `types/result.ts`).
  - `npm run test:smoke`: Local HTTP smoke verification (requires prior `npm run build`).
  - `npm run verify`: Runs `typecheck`, `lint`, `test:coverage`, `build`, and `test:smoke` sequentially.
- **Mocking Boundaries & Limitations:**
  - Server tests scope mocks for `"server-only"` and `"next/navigation"` (`unstable_rethrow`) strictly inside server-specific test files; runtime-neutral tests do not mock `"server-only"`.
  - Mocked unit tests verify call order and normalization only; they do not prove production Next.js server-only enforcement or Cloudflare Workers compatibility. Real Next.js boundary enforcement is verified by `npm run build` and `npm run test:smoke`.
  - Browser rendering, Playwright E2E, OpenNext builds, Wrangler execution, and Cloudflare D1 migrations remain unimplemented until Phase 3+.

---

## 1. Testing Pyramid & Verification Layers

```mermaid
flowchart TD
    subgraph Layer1["1. Static Analysis (Zero Runtime Cost)"]
        TS["TypeScript Strict Mode (tsc --noEmit)"]
        ESLint["ESLint 9 Flat Config (Core Web Vitals & TS)"]
        Audit["npm audit / SCA Security Scan"]
    end

    subgraph Layer2["2. Unit & Integration Testing"]
        UnitTests["Unit Tests (Pure utility functions, Zod schemas, data transformers)"]
        ServiceTests["Integration Tests (Domain services with mock D1 bindings)"]
    end

    subgraph Layer3["3. End-to-End & Browser Automation (Playwright)"]
        RouteTests["Route & Navigation Tests (Public and protected paths)"]
        A11yTests["Automated Accessibility Tests (axe-core / WCAG 2.2 AA target)"]
        ThemeTests["5-Theme Switcher & CSS Token Verification"]
        MotionTests["Reduced Motion & Fallback Verification"]
    end

    subgraph Layer4["4. Performance & Runtime Diagnostics (Chrome DevTools)"]
        CWV["Core Web Vitals Auditing (LCP, INP, CLS)"]
        FPS["WebGL Frame Rate & Memory Leak Profiling"]
    end

    Layer1 --> Layer2
    Layer2 --> Layer3
    Layer3 --> Layer4
```

---

## 2. Quality Targets and Performance Budgets

The following thresholds represent engineering quality gates enforced prior to production milestones:

| Evaluation Vector | Metric / Target | Testing Methodology |
| :--- | :--- | :--- |
| **Type Safety** | `0 errors`, zero `any` allocations | `npm run typecheck` (`tsc --noEmit`) |
| **Code Hygiene** | `0 errors`, zero unhandled warnings | `npm run lint` (`eslint`) |
| **Production Build** | Successful compilation without warnings | `npm run build` (`next build`) |
| **Lighthouse Performance** | `>= 90` across all public pages | Chrome DevTools Lighthouse audit |
| **Largest Contentful Paint (LCP)** | `<= 2.5s` on mobile 4G throttled profiles | Performance trace via DevTools MCP |
| **Interaction to Next Paint (INP)**| `<= 200ms` for all interactive widgets | Synthetic user interaction stress tests |
| **Cumulative Layout Shift (CLS)** | `<= 0.1` during page load and theme switch | Layout shift tracking in Playwright |
| **Creative Frame Rate** | `60 FPS` on GPU; graceful degradation | WebGL frame profiling |
| **Accessibility (a11y)** | **WCAG 2.2 Level AA target**; report findings until implemented UI is tested | Automated axe-core audits plus manual keyboard and assistive technology review |
| **Reduced Motion** | Zero long-running animations when active | Playwright test with `emulateMedia({ reducedMotion: 'reduce' })` |
| **Security Gates** | `0 high/critical vulnerabilities` | `npm audit` and `/sca-audit` scans |

---

## 3. Specialized Testing Procedures

### 3.1. WebGL and Reduced-Motion Fallback Testing
1. **Capability Testing:** Run tests under emulated environments where WebGL2 is disabled or unsupported. Verify the page displays high-fidelity static SVG/CSS graphics without throwing unhandled exceptions.
2. **Motion Preference Testing:** Configure Playwright browser context with `reducedMotion: 'reduce'`. Verify the "From Thought to Creation" intro experience immediately bypasses to the portfolio homepage.

### 3.2. Theme Switcher & Visual Integrity Testing
1. Iterate programmatically through all five themes (`obsidian`, `canvas`, `terminal`, `blueprint`, `focus`).
2. Verify that high-contrast typography and semantic colors render correctly without text becoming unreadable or inverted incorrectly.
3. Confirm that no layout shift ($CLS > 0.1$) occurs during dynamic theme transitions.

### 3.3. Cloudflare Worker Edge Runtime Testing
1. Verify that server-side endpoints execute cleanly inside the Cloudflare Workers execution environment using Wrangler local emulation (`wrangler dev`).
2. Verify all server APIs and transitive dependencies against the exact OpenNext/Workers runtime with a local Wrangler preview; do not use a blanket Node.js API ban as a substitute for runtime testing.

---

## 4. Related Documentation

- [Development Workflow](./DEVELOPMENT_WORKFLOW.md)
- [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Skills and MCP Guide](./SKILLS_AND_MCP_GUIDE.md)
