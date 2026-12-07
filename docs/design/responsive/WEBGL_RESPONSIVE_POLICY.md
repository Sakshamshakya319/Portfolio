# WebGL Responsive Policy

This is a design contract; Task 1.9 will define rendering algorithms, concrete thresholds, and lifecycle code. Viewport width alone never sets particle count or a device tier.

| Concern | Contract |
|---|---|
| Canvas geometry | Track actual container dimensions; keep CSS size and drawing buffer separate; update camera aspect on resize/orientation |
| Framing | Preserve motif recognizability; prefer bounded perspective/orthographic framing over clipping essential composition |
| DPR | Cap device pixel ratio by measured health and user setting; avoid unbounded high-DPI buffers |
| Quality | A enhanced, B lightweight, C static; downgrade on actual frame/resource instability, not device label |
| Effects | Optional post-processing; remove expensive effects before essential geometry/detail |
| Lifecycle | Defer until route/intent; pause when hidden/offscreen; release on unmount; handle context loss and static recovery |
| Reduced motion | No continuous rotation, parallax, or decorative scroll choreography; immediate static presentation |
| Fallback | Static lattice SVG/CSS and equivalent content/controls; never require WebGL to read or navigate |
| Theme | Same tier policy across five themes; Focus always does not mount decorative WebGL |

Task 1.5 rendering values are provisional profiles rather than verified operating thresholds. Measure with target devices later. Respect Cloudflare by rendering client-side only where needed; no server-side graphics or per-viewport worker requests.
