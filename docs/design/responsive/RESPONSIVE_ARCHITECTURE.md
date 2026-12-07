# Responsive and Adaptive Architecture

> **Task:** 1.8 · Specification only · **Status:** Proposed for implementation planning

## Recommendation

Use one semantic document and route tree, with fluid mobile-first layout, the existing Tailwind v4 breakpoints, five existing max-width containers, and selective container queries for reusable components. Adapt the experience through five independent inputs: available space, input capability, visitor preferences, graphics capability, and network conditions. Never infer performance from width alone or change a selected theme because a visitor is on mobile.

Responsive rules belong to CSS/layout. Content and navigation remain server-rendered where practical. Client islands are limited to controls, modal/drawer behavior, and activated graphics. Data routes, markup, and content do not fork by device class.

## Fixed project contracts

- Breakpoint source: `docs/design/system/specifications/layout-tokens.json` (`640/768/1024/1280/1536px`). The widths `320, 360, 390, 430, 640, 768, 1024, 1280, 1440, 1920, 2560` are coverage points, not eleven CSS breakpoints.
- Container source: `cinematic 1600px`, `CMS 1400px`, `standard 1200px`, `case study 1000px`, `editorial 720px`.
- Conceptual grids: 4 columns mobile, 8 tablet, 12 desktop; narrow measures remain narrow on ultrawide.
- Five themes keep the same semantics, routes, and data. Graphics quality is an independent policy.
- Preserve native scrolling by default, Task 1.6 intro bypass/skip rules, Task 1.7 URL-backed discovery, and public/admin separation.
- Use 44×44 CSS px as the project target for important controls; WCAG 2.2 AA 2.5.8 has a 24×24 minimum with exceptions. These are separate statements.
- Responsive and accessibility criteria are future acceptance requirements, not evidence of runtime conformance.

## Adaptation precedence

1. Honor explicit visitor/system accessibility preferences.
2. Keep functionality and content available in static/semantic form.
3. Fit layout to viewport and component space.
4. Select input affordances from actual pointer/hover capability and preserve keyboard operation.
5. Enable optional graphics only after feature detection, user intent where appropriate, and runtime health evidence.
6. Adapt asset delivery to network/visibility without blocking core content.

## Browser APIs and boundaries

Use CSS media/container queries for layout, `prefers-reduced-motion` for motion, and `(pointer)/(hover)` plus `any-pointer/any-hover` only to add affordances. Feature-detect WebGL; use `ResizeObserver` for component size, `IntersectionObserver` for deferred entry, Page Visibility for pausing decorative loops, and `devicePixelRatio` only as a bounded rendering input. Runtime frame health may lower quality transiently. Do not persist device fingerprint-like details or call a database because a viewport changed.

Task 1.9 owns concrete renderer mechanics. See [device policy](DEVICE_CAPABILITY_POLICY.md), [performance budgets](PERFORMANCE_BUDGETS.md), and [progressive enhancement](PROGRESSIVE_ENHANCEMENT.md).

## Research and related contracts

Tailwind CSS 4.3.3 is installed. Its official responsive guide documents mobile-first breakpoint and container-query variants; no Tailwind configuration change is proposed. WCAG 2.2 Reflow is reviewed at 320 CSS px; viewport coverage follows the Task 1.8 brief. Sources checked 2026-11-29: [Tailwind responsive design](https://tailwindcss.com/docs/responsive-design), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [WCAG Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow).
