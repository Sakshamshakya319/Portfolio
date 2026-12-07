# Introduction Lifecycle State Machine

## States

`uninitialized` → `checking-preferences` → one of `bypassed`, `preparing`, or `failed`. `preparing` chooses `playing` or `fallback`. `playing` can be interrupted by `skipping`, `transitioning`, `fallback`, or `failed`. All presentation exits land in `completed` or `bypassed`; `failed` is transient and must recover to `fallback` or `bypassed` while page content stays usable.

```mermaid
stateDiagram-v2
  [*] --> uninitialized
  uninitialized --> checking_preferences: mount once
  checking_preferences --> bypassed: returning / deep link / admin / reduced motion / Focus
  checking_preferences --> preparing: eligible first visit
  checking_preferences --> failed: preference read throws
  preparing --> playing: scene ready before 350 ms and still eligible
  preparing --> fallback: deadline / unsupported graphics
  preparing --> skipping: Skip
  preparing --> bypassed: navigation away
  playing --> skipping: Skip or Escape
  playing --> transitioning: timeline ends
  playing --> fallback: context loss or scene error
  playing --> bypassed: navigation away
  transitioning --> skipping: Skip
  transitioning --> bypassed: navigation away
  skipping --> completed: reveal content and mark seen
  transitioning --> completed: reveal content and mark seen
  fallback --> completed: static identity completes or user continues
  fallback --> skipping: Skip
  fallback --> bypassed: navigation away
  failed --> fallback: recover to static content
  failed --> bypassed: render homepage directly
  completed --> preparing: intentional replay
  bypassed --> preparing: intentional replay on homepage
  completed --> [*]
  bypassed --> [*]
```

## Transition contract

| Current | Event / guard | Next | Required effect |
| --- | --- | --- | --- |
| `uninitialized` | Root page mounts | `checking-preferences` | Create one controller; make homepage content available. |
| `checking-preferences` | Returning, route not `/`, admin, reduced motion, Focus, hidden preference | `bypassed` | Do not load WebGL; keep requested route. |
| `checking-preferences` | Eligible first visit | `preparing` | Render controls and static fallback; start 350 ms timer. |
| `preparing` | Ready by deadline and still visible/eligible | `playing` | Start timeline once. |
| `preparing` | Timeout, unsupported WebGL, storage exception, asset error | `fallback` | Cancel readiness work; show static composition or content. |
| `preparing` / `playing` | Skip activation | `skipping` | Idempotently kill timeline, remove listeners, preserve theme. |
| `playing` | Timeline ends normally | `transitioning` | Begin single homepage reveal. |
| `transitioning` | Skip activation | `skipping` | Cancel handoff and reveal the page immediately. |
| `transitioning` / `skipping` | Reveal settles | `completed` | Mark version seen best-effort; dispose intro resources. |
| `playing` | Context lost or render exception | `fallback` | Stop loop; do not retry repeatedly. |
| Any active state | Navigation away/unmount | `bypassed` | Abort timers and animation; preserve URL and page navigation. |
| `completed` / `bypassed` | Explicit replay on `/` | `preparing` | Preserve theme and app state; use same gate and cleanup. |
| Any state | Duplicate mount or stale callback | unchanged | Guard with controller generation/idempotent transition. |

## Race and recovery rules

1. A single controller owns state; preference reads resolve before a play decision.
2. `Skip`, `visibilitychange`, route change, and context loss cancel the same timeline handle. Completion callbacks from a canceled generation are ignored.
3. Do not persist `playing` or resume mid-scene after refresh. Mark the intro version as seen when playback starts; on refresh, bypass the unfinished presentation and render page content directly.
4. Preference storage errors never set `failed` as a terminal route. Fall back to memory and `bypassed`/static content.
5. State machine state is transient. Persist only the versioned visitor preference contract, not the entire lifecycle.
