# Accessibility and Performance Review

The target is WCAG 2.2 AA. There is no implemented UI to claim conformance, and no browser, screen reader, keyboard, device, Lighthouse, Core Web Vitals, GPU, or shader test was run in this documentation audit.

The design specs include reduced-motion contracts, text alternatives, responsive layouts and five theme palettes. Implementation must honor reduced motion before scene initialization, offer immediate skip/exit, retain usable static content when WebGL is unavailable, use visible keyboard focus, and not encode state by color alone. Validate WCAG 2.2 AA against rendered pages and meaningful interaction flows.

Lighthouse scores, 60 FPS, LCP/INP/CLS budgets and other figures are targets only. Task 1.9 labels quality tiers and particle/DPR thresholds provisional; profile representative hardware and CPU/GPU/memory before freezing them. Do not use local static build success as performance evidence.
