# Intro and Homepage Rendering Integration

Task 1.6 remains the authority for first-visit timing, route bypasses, persistence, copy, and user control: 4.5-second target, 5-second cap, graphics readiness around 350 ms, immediate Skip, and direct-link/admin/returning/reduced-motion/Focus bypasses. Rendering must never delay semantic homepage content or trap navigation.

## Shared scene handoff

The intro and homepage use one shared scene owner. The intro asks the scene to show named lattice states; after skip/completion, the same scene settles into the homepage identity state. The homepage's server-rendered heading, links, and sections are already available. If the scene is late or fails, reveal the static motif or no motif and continue. Do not mount a second homepage canvas while the intro canvas is transitioning.

```mermaid
sequenceDiagram
  participant Page as Server-rendered page
  participant Gate as Client eligibility gate
  participant Scene as Shared scene owner
  participant Intro as Intro controller
  Page->>Page: render copy, controls, fallback
  Gate->>Gate: check preference, route, theme, motion, capability
  alt eligible and ready before deadline
    Gate->>Scene: mount shared host
    Scene-->>Intro: ready
    Intro->>Scene: Origin → Discovery → Construction → Identity
    Intro->>Scene: completion/Skip settles to homepage state
  else bypass, timeout, or failure
    Gate->>Page: retain static content and fallback
  end
```

## Non-negotiable behavior

- Skip works in every intro state and commits directly to a usable homepage.
- Returning visitors do not replay automatic intro; direct URLs and admin routes bypass it.
- Reduced motion and Focus never start decorative cinematic motion.
- Graphics readiness uses a deadline; no indefinite loading overlay.
- Theme changes update uniforms/profile without resetting the intro/home scene.
- All controls and narrative text are DOM content with keyboard access and accessible names.

