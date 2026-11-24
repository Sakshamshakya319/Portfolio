# Testing & Quality Strategy — Living Portfolio

> **Status:** Approved Baseline  
> **Quality Gate:** Strict Evidence-Backed Automated Validation  
> **Related Document:** [Development Workflow](./DEVELOPMENT_WORKFLOW.md)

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
        A11yTests["Automated Accessibility Tests (axe-core / WCAG 2.1 AA)"]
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
| **Accessibility (a11y)** | Strict **WCAG 2.1 Level AA** compliance | Automated axe-core audits and keyboard navigation walkthroughs |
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
2. Confirm that zero Node.js native API imports (`node:fs`, `node:child_process`) leak into compiled server chunks.

---

## 4. Related Documentation

- [Development Workflow](./DEVELOPMENT_WORKFLOW.md)
- [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Skills and MCP Guide](./SKILLS_AND_MCP_GUIDE.md)
