# Device and Capability Policy

## Independent policy inputs

| Input | Signal | Allowed adaptation | Must not imply |
|---|---|---|---|
| Viewport | CSS viewport/container size | Reflow, grid, gutters, panels | GPU power or touch |
| Input | `pointer`, `hover`, `any-pointer`, `any-hover` | Add hover preview; preserve tap/keyboard | Device category |
| Preferences | `prefers-reduced-motion`, contrast/forced colors where supported, explicit settings | Motion and presentation policy | Theme replacement |
| Graphics | WebGL feature test, context status, observed frame health | A/B/C rendering tier, bounded DPR | Private hardware identity |
| Network | Save-Data/effective connection hints where available, load failure, visitor activation | Defer optional payloads; static preview | Content removal or accessibility preference |

Signals are optional and can be absent or misleading. Feature-detect every browser API and use safe defaults. No GPU vendor, memory, or CPU fingerprinting; do not persist a detailed capability profile. A quality downgrade may be ephemeral and reversible. A visitor’s selected theme remains independent from graphics tier.

## Graphics tiers

- **A Enhanced:** only when WebGL is supported and runtime health permits; full signature motif within a bounded DPR/particle budget.
- **B Lightweight:** simplify geometry/effects, lower bounded DPR, omit post-processing, suspend when hidden.
- **C Static:** unsupported/failing/lost context, explicit static choice, Focus, or applicable reduced-motion policy; SVG/CSS/image with accessible text alternative. All core content and actions work.

`prefers-reduced-motion` suppresses nonessential motion even in an animated theme. Focus is always static by its visual contract. A mobile visitor may use A, B, or C based on real capabilities/preferences; width does not choose the tier. Values in Task 1.5 JSON are provisional rendering profiles, not measured thresholds.

## Lifecycle

Check capability only when an optional visual is requested; handle creation failure and `webglcontextlost`; release/suspend resources on route exit, hidden document, or unmount. Resume only after valid context restoration. Task 1.9 defines renderer ownership and exact thresholds.
