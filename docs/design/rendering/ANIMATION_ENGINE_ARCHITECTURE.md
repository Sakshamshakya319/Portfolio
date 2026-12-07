# Animation Engine Architecture

## Layer model

1. CSS owns simple hover, focus, disclosure, color, and responsive transitions.
2. Motion for React may own isolated UI enter/exit/layout/gesture sequences where CSS would create fragile coordination.
3. GSAP owns a few authored cinematic sequences and explicitly selected scroll choreography.
4. R3F/Three.js owns transforms and uniforms of scene objects. Frame-rate values stay in refs/uniform buffers, outside React state.
5. Native scroll owns the document. Lenis is optional and must feed one shared scroll signal if adopted.

Each element/property is registered to one animation authority for its active lifecycle. A GSAP timeline must not animate a transform simultaneously driven by Motion or `useFrame`. CSS cannot transition the same property while a timeline is scrubbing it. Static styles define baseline and handoff values.

## Property authority summary

| Property | Authority | Disallowed overlap |
| --- | --- | --- |
| Intro DOM opacity/clip/label | Intro GSAP timeline | Motion or CSS transition on the same property during timeline |
| Navigation/dialog open state | CSS or Motion, one per component | Intro/scroll timeline |
| Lattice transform, vertex deformation, particles | R3F frame controller / shader uniforms | DOM animation libraries |
| Theme material values | Theme-to-scene bridge | Direct independent color tween per component |
| Scroll position | Browser; optional Lenis wrapper | Manual wheel hijack or competing smooth-scroll system |
| Scroll-linked scene progress | One normalized scroll adapter, then GSAP or scene controller | Multiple listeners with different smoothing/timebases |
| Loading/quality state | Low-frequency policy state | Per-frame Zustand/React updates |

## Lifecycle contract

Create timelines, observers, listeners, RAF callbacks, pointer captures, and GPU objects inside a clear owner. On owner release: stop/revert animation scopes; unsubscribe listeners; cancel RAF; clear timers; release pointer capture; disconnect resize/visibility observers; unmount scene children; dispose exclusively owned GPU resources. Initialization must be idempotent under React Strict Mode mount/cleanup/remount. Interrupted transitions resolve to a defined current/target state, not an orphaned timeline.

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Prepared: owner mounts
  Prepared --> Running: eligible + motion allowed
  Running --> Paused: hidden / offscreen / reduced
  Paused --> Running: eligible again
  Running --> Settling: skip / route / theme change
  Settling --> Prepared: state committed
  Prepared --> Released: owner unmounts
  Running --> Released: cleanup / route change
  Paused --> Released: cleanup
```

## Scheduling policy

R3F is the sole scene renderer loop; GSAP ticker is reserved for GSAP work. Do not create another unconditional RAF loop. A scroll adapter samples the browser/Lenis signal and publishes a bounded value at the chosen update boundary. In `useFrame`, use the provided delta (seconds), clamp long tab-resume deltas, use delta-scaled motion, and do no React state writes or allocations. Hidden/offscreen scenes stop or switch to demand mode. A static scene renders on invalidation.

## GSAP, Motion, and ScrollTrigger

Use scoped `gsap.context()` or the maintained React integration compatible with the selected GSAP version; revert scope during cleanup. Keep timeline construction in a client component. ScrollTrigger is for a small number of content-led transitions; prefer once-only reveals without pinning, and validate refresh after fonts/images/layout changes. Avoid pinning large content, long scroll hijacking, and using a decorative scroll animation as the only source of information.

Motion component code uses its documented React entry point. Keep animations on transform/opacity where appropriate; use CSS for simple transitions. Disable/simplify via a shared reduced-motion policy. A component must not mount both Motion and GSAP ownership for the same style property.

## Lenis boundary

Native scroll is the default. Lenis is permitted only if a defined scroll-synced scene needs it and evidence shows no accessibility or interaction regression. Use one RAF owner (manual tick or Lenis autoRaf, not both), explicit stop/destroy cleanup, and an integration adapter for ScrollTrigger only when that integration is required. Keep native behavior on touch/mobile, article reading, admin/editor, dialogs, Focus, reduced motion, and fallback states.

