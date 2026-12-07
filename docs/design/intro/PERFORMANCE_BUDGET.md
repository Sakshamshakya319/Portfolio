# Performance and Resource Budget

> Values below are proposed guardrails for implementation measurement, not device guarantees.

## User-facing time budget

| Measure | Proposed budget | Failure behavior |
| --- | ---: | --- |
| Homepage HTML usable | First render; never waits for intro | Intro cannot gate route or hero data. |
| Scene readiness | 350 ms from intro request | Switch to static composition; do not extend intro. |
| Enhanced sequence | 4.5 s target, 5.0 s hard maximum | Reveal homepage by the cap. |
| Intro code loading | Lazy, after eligibility is known | Returning/deep/admin/reduced/Focus visits do not load 3D chunk. |
| Intro-owned resources after exit | Release/cancel in the same transition | No persistent intro render loop/listeners. |

## Rendering tiers

| Tier | Entry policy | Proposed rendering scope |
| --- | --- | --- |
| A · Enhanced | WebGL supported, motion allowed, page visible, readiness met | Shared low-complexity lattice, bounded particles, restrained shader effects, DPR capped at 2.0. |
| B · Lightweight | Mobile, constrained capability, or uncertain device | Fewer anchors/edges (roughly half Tier A), simple material, DPR capped at 1.5, no expensive post-processing. |
| C · Static | Reduced motion, Focus, unsupported graphics, context loss, timeout, or error | Static SVG/CSS, no decorative graphics initialization, direct content availability. |

Initial design reference: Task 1.5 suggests up to 600 particles for desktop Obsidian and 300 for mobile. For this short scene, begin lower and profile; proposed intro ceiling is 400 points Tier A and 200 Tier B, with actual count selected by measured device behavior. Do not promise FPS or zero GPU usage before testing.

## Resource and lifecycle policy

- No textures or network-rendered media are required; prefer geometry, CSS, and one local SVG fallback.
- Use one canvas owner, one render loop, bounded draw calls, and adaptive device pixel ratio.
- Suspend while the tab is hidden; dispose geometries/materials and cancel GSAP, Motion, timers, observers, and listeners at exit.
- Handle WebGL context loss by selecting Tier C; do not retry in a loop.
- Shader preparation is asynchronous and must not block HTML, input, or Skip.
- Do not initialize Lenis during the intro; native scrolling remains available unless a later page implementation demonstrates a need.
- Measure on representative mobile, integrated-GPU, reduced-motion, and context-loss cases before promoting these proposals to contracts.
