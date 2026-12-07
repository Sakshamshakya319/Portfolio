# Rendering Debugging, Testing, and Acceptance

## Debugging and profiling plan

During implementation, expose development-only scene name, theme/state/quality profile, frame-loop mode, renderer information, shader diagnostics, and resource counters. Keep instrumentation behind development/debug affordances and do not collect visitor fingerprinting data. Inspect compilation/link failures, excessive draw calls, duplicate canvases, GPU memory growth after repeated navigation, and event/timeline cleanup. Profile real target devices and browsers; desktop emulation alone is insufficient for GPU claims.

## Future validation matrix

- Unit/contract: JSON/schema validation, deterministic geometry correspondence, state transition invariants, uniform clamping, preference policy.
- Browser integration: server-rendered content before scene readiness; route bundle loading; one-canvas ownership; theme transitions; intro skip/bypass; reduced motion; fallback; context loss/restore where automation allows.
- Visual: five material profiles at supported breakpoints and representative DPRs; static and animated states; color pipeline and contrast around the canvas.
- Lifecycle/performance: Strict Mode mount-cleanup-remount, rapid route/theme changes, hidden/offscreen pause, repeated Lab open/close, no resource growth, bundle and p95 frame metrics.
- Accessibility: keyboard and screen-reader task completion with graphics on/off; reduced-motion setting; no canvas-only instruction.

## Future acceptance criteria

1. No two authorities animate the same property at once; interrupted/route transitions clean up.
2. Only eligible routes load graphics; Focus and reduced motion avoid decorative continuous WebGL.
3. A static fallback appears for unsupported, shader-failure, context-loss, and policy-skip paths; content remains usable.
4. Intro preserves Task 1.6 timing/bypasses, immediate Skip, and a single shared scene handoff.
5. All five theme profiles are distinct and update without unnecessary canvas reset or stale rapid-switch state.
6. Hidden scenes suspend; resources are disposed or bounded-cache retained after release.
7. Lab/Journal configs are validated and allowlisted; no authored content executes arbitrary code.
8. Performance targets and actual frame/bundle/memory evidence are recorded on representative devices.
9. All relevant keyboard, screen-reader, reduced-motion, and static-fallback paths work.

These criteria are future implementation gates, not passed runtime tests. No GPU, shader, browser, accessibility, or performance validation occurred in Task 1.9.

