# Theme Performance Strategy & Cloudflare Optimization

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/EXPERIENCE_ARCHITECTURE.md](EXPERIENCE_ARCHITECTURE.md)  
> **Constraints Master:** [docs/deployment/FREE_TIER_CONSTRAINTS.md](../../deployment/FREE_TIER_CONSTRAINTS.md)  

---

## 1. Cloudflare Free-Tier Operating Boundaries

The Living Portfolio runs on **Cloudflare Workers Free Tier**:
- **100,000 requests/day** limit.
- **10ms CPU time per request**.
- **Edge Cache Optimization:** Edge caching is mandatory to absorb traffic spikes without consuming Worker CPU cycles.

### The Theming Implication:
Theme switching must execute **100% within the browser**. The application strictly avoids:
- Making server API requests or database calls when a visitor changes themes.
- Partitioning edge caches by cookie values.
- Invalidating public page caches on theme preference updates.

---

## 2. Client-Side Resource & Execution Budgets

```
+-----------------------------------------------------------------------------------+
|  CLIENT RESOURCE BUDGETS (Strict Performance Thresholds)                          |
|  • Initial JavaScript Payload: < 120 KB gzipped                                   |
|  • Initial Font Payload: < 65 KB (Preload Space Grotesk + Inter Latin only)       |
|  • Initial CSS Payload: < 15 KB (Tailwind v4 unified CSS)                         |
|  • Theme Switch Transition Latency: < 16ms (1 frame budget to update DOM)        |
|  • WebGL Shader Interpolation: 60 FPS (120 FPS on ProMotion displays)             |
|  • Focus Mode GPU Overhead: 0.0% (Canvas cleanly unmounted)                       |
+-----------------------------------------------------------------------------------+
```

---

## 3. Lazy-Loading & Code Splitting Boundaries

1. **Route-Specific Font Loading:**
   - Homepage & Navigation: Preload `space-grotesk-latin.woff2` and `inter-latin.woff2`.
   - Journal Routes (`/blog/*`): Dynamically import `newsreader-opsz-latin.woff2` only when navigating to long-form reading routes.
   - Lab & Code Routes (`/lab/*`): Dynamically import `jetbrains-mono-latin.woff2` on demand.
2. **Dynamic WebGL Canvas Loading:**
   - The Three.js canvas bundle is lazy-loaded via `next/dynamic` with `ssr: false`.
   - On initial page load, the server delivers instant static HTML and typography; the WebGL canvas initializes asynchronously in the background.
3. **Static Theme Preview Assets:**
   - The Theme Selector modal uses lightweight, hand-crafted 2D vector SVGs (`<10 KB` each) to represent themes rather than mounting five live 3D canvases simultaneously.
