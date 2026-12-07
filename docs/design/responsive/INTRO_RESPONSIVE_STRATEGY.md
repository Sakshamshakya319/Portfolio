# Introduction Responsive Strategy

Preserve the Task 1.6 narrative **Imagine → Explore → Build → Evolve → Always Building**, five-second hard cap, 350ms graphics readiness deadline, immediate visible Skip, and the rule that only an eligible first visit to `/` can auto-play.

| Context | Composition and graphics |
|---|---|
| 320–430px portrait | Copy precedes/overlays compact centered motif; hide fine labels; safe-area Skip; no tiny text |
| Mobile landscape / short height | Reduce supporting copy and scene height; keep title and Skip in view; scrolling/content access remains available |
| Tablet | Two-zone composition when height and width allow; portrait and landscape framing differ without restarting elapsed time |
| Desktop/ultrawide | Editorial asymmetric composition in capped cinematic container; additional width becomes negative space |
| Reduced motion / Focus / WebGL fail | Immediate static representation or skip to homepage; no waiting on graphics |

Use `100svh` as a conservative stable minimum when appropriate; `100dvh` may track the currently visible viewport for overlays but can resize as browser chrome changes; `100lvh` represents the large viewport and can extend behind expanded browser UI. Provide a `100vh` fallback before newer units. Do not make content inaccessible when the layout is taller than the viewport. Never bind timeline progression to resize/address-bar events. See [MDN viewport units](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types), checked 2026-11-29.

Skip exists in semantic DOM before graphics initialization. Rotation updates framing, not stage state. Direct project/article/experiment links bypass intro. Static illustration has text alternative only when it communicates information; purely decorative canvas is hidden from assistive technology. See Task 1.6 [responsive composition](../intro/RESPONSIVE_COMPOSITION.md) and [accessibility strategy](../intro/ACCESSIBILITY_STRATEGY.md); this document extends those rules for 1.8.
