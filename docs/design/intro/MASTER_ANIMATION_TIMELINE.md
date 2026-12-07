# Master Animation Timeline

## Recommended duration

Use a **4.5-second target** for the enhanced first visit and a **5.0-second hard maximum** from the moment the intro is requested. The original 5-second proposal is shortened by overlapping point reveal with the first word and beginning the homepage layout reveal before the motif fully settles. No asset or GPU readiness may extend the cap.

| Time (s) | Beat | Typography | Geometry / camera / material | Handoff |
| --- | --- | --- | --- | --- |
| 0.00–0.35 | Origin | Skip control is already present; no blocking text requirement. | Core point appears; asynchronous graphics setup has a 350 ms deadline. | If scene is not ready, continue in static mode. |
| 0.35–1.15 | Imagine | “Imagine.” enters at 0.40; supporting line follows by 0.62. | Point gains a restrained halo; stationary camera. | Supporting line exits as next word replaces it. |
| 1.15–1.95 | Explore | “Explore.” cross-replaces the word; no simultaneous reading burden. | Points spread and connect; coordinate structure appears. | Line network becomes lattice anchor positions. |
| 1.95–2.90 | Build | “Build.” resolves; keep supporting line short. | Edges construct progressively; camera advances slightly then settles. | Fixed topology is retained for the next state. |
| 2.90–3.75 | Evolve | “Evolve.” then fades into final identity phrase. | Light/material changes; small camera orbit; no topology-unsafe vertex morph. | Final form settles before handoff. |
| 3.75–4.15 | Always Building | Brand statement appears; supporting line may resolve in parallel. | Lattice holds stable and aligns to homepage anchor. | Homepage hero has already been rendered. |
| 4.15–4.50 | Homepage reveal | Intro copy clears; hero remains a single semantic heading. | Overlay fades/clears; reusable scene remains only if homepage owns it. | Intro state completes and timers/listeners are cleaned. |

## Concurrency and limits

- Text replacement and geometry construction overlap; avoid two competing focal movements.
- Camera movement is limited to 2.90–4.15 seconds; no camera motion after handoff.
- Particles are a spatial cue, not a text effect. Keep count and complexity to [proposed tier budgets](PERFORMANCE_BUDGET.md).
- The `350 ms` graphics preparation deadline starts at intro request. At expiry, choose SVG/static mode without waiting further.
- The `5 s` cap also governs delayed scheduling, background-tab return, and asset failure. On `visibilitychange` to hidden, pause the scene; on return, finish or reveal the page immediately rather than replaying elapsed beats.

## Interrupts

Skip cancels the master timeline at once, commits the intro version as seen, removes intro-only controls/overlay, reveals the homepage, and disposes owned resources. Navigation away cancels without redirecting or changing the destination. Reduced motion, Focus theme, no WebGL, and returning visitor use a static/direct route and do not consume the 4.5-second duration.
