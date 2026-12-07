# Technical Architecture (Future Implementation Contract)

> This document assigns future module ownership only. It creates no production modules and chooses no new dependency versions.

## Proposed ownership

| Future module | Responsibility | Depends on |
| --- | --- | --- |
| `src/features/identity/intro/` | Route eligibility, intro overlay composition, Skip/Replay UI | Identity page shell, experience preferences |
| `src/features/identity/intro/controller` | One lifecycle controller and idempotent start/exit | State model, router events |
| `src/features/identity/intro/state` | Typed transient lifecycle state/events | Controller only; not persisted wholesale |
| `src/features/identity/intro/preferences` | Validate/migrate local intro preference version | Existing theme preference contract; browser storage boundary |
| `src/features/identity/intro/timeline` | GSAP scene sequencing and interruption handle | Timeline JSON contract, scene adapter |
| `src/features/identity/intro/fallback` | Static SVG/CSS composition | Theme tokens, semantic DOM copy |
| `src/webgl/scenes/intro-lattice` | R3F canvas lifecycle and stable scene ownership | Three.js geometry/material modules |
| `src/webgl/geometries/lattice` | Authored topology, edge order, dual-form mapping | Motif specification |
| `src/webgl/materials/intro` / `src/webgl/shaders/intro` | Optional measured material effects | Theme token bridge; no DOM text ownership |
| `src/experience/transitions/homepage` | Final hero alignment/handoff | Identity hero; single canvas owner if reused |
| `src/experience/preferences` | Existing theme and motion policy access | Theme engine; OS media query |

This organization follows the project's feature-first rule: identity-specific orchestration lives with identity; shared graphics primitives live under `src/webgl`; do not create a second broad `src/animations` or `src/themes` subsystem without checking the repository's current structure at implementation time.

## Animation property ownership

| System | Owns | Must not also own |
| --- | --- | --- |
| GSAP | Master timeline, scene sequencing, cancel/finish control, selected camera target values | DOM overlay/control transforms owned by Motion; per-frame uniform interpolation |
| Three.js | Scene objects, geometry, materials, camera and renderer resources | React route state or persisted preferences |
| React Three Fiber | Canvas mount/lifecycle, frame scheduling, scene resource ownership | Master timeline scheduling |
| GLSL | Optional vertex/fragment appearance within bounded materials | DOM typography, business state, accessibility behavior |
| Motion | Skip/replay UI and DOM interface transitions | Same scene camera/property GSAP owns |
| Zustand | Only shared theme/preference state when multiple consumers require it | Frame-by-frame progress or redundant intro state machine copies |
| CSS | Static responsive layout, tokens, fallback, reduced-motion rules | Timeline choreography |
| Lenis | Optional later homepage scrolling | Intro lifecycle; do not initialize while intro active |

The controller owns transient state; GSAP owns the timeline; R3F owns rendering. Completion, Skip, route departure, context loss, and unmount converge on one cancellation/cleanup path.

## Data and hosting boundaries

All intro preferences stay client-side. No per-visitor D1 query, personalized server response, external rendering API, paid media host, VPS, or runtime AI. Static files can be served with the existing Cloudflare Workers Static Assets strategy. Existing CSP remains authoritative: if a future early script is necessary, use the application's nonce/hash strategy and do not loosen policy.
