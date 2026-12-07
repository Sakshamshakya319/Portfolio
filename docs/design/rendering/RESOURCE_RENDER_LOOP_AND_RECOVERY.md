# GPU Resources, Render Loops, and Failure Recovery

## Resource ownership

Every geometry, material, texture, render target, shader program association, observer, and animation object has one documented owner. R3F-managed declarative objects are released by R3F lifecycle; manually created objects are explicitly disposed by their creator. Shared immutable assets use an explicit cache/ref-count owner and are disposed only after the last consumer releases them. Avoid double disposal and avoid retaining route-bound references in global stores. Keep resource caches bounded.

```mermaid
flowchart LR
  Owner[Scene owner acquires] --> Create[Create or acquire shared resource]
  Create --> Use[Scene uses resource]
  Use --> Release[Unmount / route close / context teardown]
  Release --> Shared{Shared reference?}
  Shared -->|yes| Count[Decrement reference count]
  Count -->|still used| Cache[Retain bounded cache entry]
  Count -->|zero| Dispose[Dispose GPU resource]
  Shared -->|exclusive| Dispose
  Dispose --> Done[Clear JS references and subscriptions]
```

## Render-loop modes

| Mode | Use | Exit condition |
| --- | --- | --- |
| Continuous | Visible, short-lived purposeful animation | Complete/skip, hidden, offscreen, reduced motion, route change |
| Demand | Static scene with discrete user/theme updates | Remain idle until `invalidate()` |
| Suspended | Hidden page, no active scene, Focus, unsupported, failure | Explicit eligible scene activation |
| Manual | Deterministic implementation tests/debug tools only | Stop stepping |

One R3F scheduler owns scene frames. Do not run simultaneous per-scene RAF loops. Honor `visibilitychange`, intersection/route visibility, and page teardown. Clamp elapsed delta after background-tab resume to prevent motion jumps.

## WebGL loss and recovery

```mermaid
stateDiagram-v2
  [*] --> StaticReady
  StaticReady --> Initializing: eligible request
  Initializing --> Rendering: context + scene ready
  Initializing --> Fallback: unsupported / create or compile failure
  Rendering --> Lost: context lost
  Lost --> Fallback: show fallback immediately
  Lost --> Restoring: context restored
  Restoring --> Rendering: bounded rebuild succeeds
  Restoring --> Fallback: rebuild fails or retry budget exhausted
  Fallback --> Initializing: explicit bounded retry
```

On context loss, prevent assumptions that old GPU handles remain usable; keep page content live, stop the loop, mark the scene unavailable, and expose a static alternative. Recreate resources from declarative/versioned inputs after restoration. Bound retries and avoid automatic rapid retry loops. Log safe failure category, route/scene/profile, and browser capability; never block a visitor on diagnostics.

