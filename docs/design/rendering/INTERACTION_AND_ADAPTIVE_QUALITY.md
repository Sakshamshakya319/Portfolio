# Pointer Interaction and Adaptive Quality

## Pointer input

Prefer native DOM controls and pointer events on meaningful controls. Scene-level pointer response is decorative enhancement: normalized local coordinates, bounded magnitude, smoothed only when motion is allowed, cleared on pointer leave/blur, and disabled for reduced motion and touch-only contexts. Never make hover the only way to discover content. Do not attach a document-wide high-frequency event handler; coalesce input and write directly to a small controller/uniform set.

## Independent policy axes

Theme, motion preference, responsive layout, graphics capability, visibility, and network hints remain separate. Do not infer hardware tier from viewport width or create invasive fingerprinting. Begin with conservative capability checks (WebGL2/context creation, coarse pointer, reduced-motion preference, explicit runtime frame observations) and user override where available. Network/device APIs are optional hints, not identity.

```mermaid
flowchart TD
  Inputs[Theme + motion + route + visibility + WebGL support + observed frame health] --> Gate{Allowed?}
  Gate -->|Focus / reduced / unsupported / hidden| Static[Static or suspended]
  Gate -->|allowed| Profile{Quality profile}
  Profile --> A[A: fuller approved detail]
  Profile --> B[B: reduced count/effects]
  Profile --> C[C: static/very low-cost scene]
  User[User quality preference] --> Gate
  User --> Profile
```

## Quality policy

Profiles A/B/C are proposal labels, not device classes. Adapt down after sustained poor frame health and restore gradually with hysteresis, never oscillating each second. Sample only while scene is visible; discard stale samples on route or context changes. Reduce in this order: postprocessing, particle detail/count, DPR within bounds, secondary lighting, then motion; retain silhouette and semantic state. User preference and reduced-motion policy override automatic upgrades. Focus and reduced motion do not auto-upgrade into continuous decorative motion.

Numeric particle ceilings, DPR bands, frame-time thresholds, and retry limits must be calibrated on target devices in implementation. Treat all earlier design token counts as illustrative candidates, not measured budgets.

