# Skip UX

## Skip

- Label: **Skip introduction**; visible before preparation completes and throughout every scene.
- Position: stable upper-right safe area on desktop; top safe area on mobile, away from browser gestures and not over the greeting focal point.
- Target: minimum 44 × 44 CSS px, high contrast in every theme, visible keyboard focus.
- Keyboard: standard Tab/Enter/Space; Escape may invoke Skip while the intro is active and focus is not inside another modal or text input.
- Activation: immediate and idempotent; cancels the active timeline, reveals the homepage, unlocks scroll/pointer access, and cleans up intro resources for the current document without disabling playback on future document loads or refreshes.
- Accessibility: semantic button; no live-region progress spam. No gesture-only exit.

## Automatic playback policy (No public Replay button)

Public homepage surfaces do **not** render a "Replay introduction" button; the introduction activates automatically on every eligible fresh homepage document load or refresh.
