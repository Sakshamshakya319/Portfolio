# Rule: Visual Design & Creative Direction

> **Scope:** Workspace-Wide (`living-portfolio`)  
> **Brand Identity:** Always Building  
> **Source:** `docs/design/DESIGN_VISION.md`

1. **Avoid Clichés and Generic Templates:**
   - Prohibit generic AI-generated portfolio layouts, meaningless floating 3D spheres/donuts, and unreadable frosted glass cards (`backdrop-blur-2xl`).
   - Prioritize deliberate, human-crafted typography, structural hairline grids (1px borders), and high-contrast information density.
2. **Cohesive Identity Across 5 Themes:**
   - All five themes (**Obsidian**, **Canvas**, **Terminal**, **Blueprint**, **Focus**) must share the exact same underlying HTML semantics, database models, and routes.
   - Styling must be driven dynamically by CSS custom properties under `[data-theme="..."]`.
3. **Accessibility & Reduced Motion:**
   - Strictly respect `@media (prefers-reduced-motion: reduce)`. All GSAP camera animations, 3D particle transitions, and scroll choreography must immediately bypass to instant state on request.
   - Maintain a minimum contrast ratio of 4.5:1 across all five themes for body text.
4. **Creative Reference Policy:**
   - Tools like **Stitch** and **21st** may be used for layout inspiration and micro-interaction exploration, but wholesale copy-pasting of generic components is strictly forbidden.
