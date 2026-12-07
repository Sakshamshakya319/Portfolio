# Responsive Performance Budgets

These are targets for future implementation verification, not measured results.

| Metric | Existing target | Conditions / responsive policy |
|---|---:|---|
| LCP | ≤2.5s at p75 | Public pages, representative mobile and desktop, standard 4G; identify actual LCP asset |
| INP | ≤200ms at p75 | Menus, filters, palette, forms, theme control; test touch/keyboard |
| CLS | ≤0.1 | Reserve media/font/overlay space; include theme/layout transition |
| Lighthouse performance | ≥90 | Separate documented mobile/desktop profiles; do not treat as sole evidence |
| Initial JS | budget to be baselined | Keep RSC/text-first shell; lazy-load palette content and demos |
| Critical CSS | budget to be baselined | Tailwind production output measured; avoid all-theme duplication |
| Font payload | budget to be baselined | Subset/variable fonts and fallback metrics; test slow network |
| Image payload | per asset budget to be set | Responsive sizes, LCP eager only; below-fold lazy |
| WebGL | tier-specific | Bound DPR/effects; suspend offscreen/hidden; C tier no canvas |
| Main thread | no long blocking work | Profile actual mid-range/constrained devices; optional animations deferred |

Test profiles: desktop Chromium; mid-range mobile CPU/network throttling; constrained mobile; slow network; reduced motion; Focus; WebGL unavailable/context loss. Report p75 where available and distinguish emulation from physical device results. Do not invent payload sizes or benchmark scores. Existing baselines: [Non-functional requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md).
