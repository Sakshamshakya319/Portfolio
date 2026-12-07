# Responsive Composition

## Composition matrix

| Viewport | Text and motif | Camera / detail | Input and viewport behavior |
| --- | --- | --- | --- |
| 320 px mobile | Copy stacks above a compact centered mark; supporting text wraps naturally. Skip remains in a safe top corner. | No fine labels; crop only decorative grid, never required geometry or text. | Touch-first, no cursor dependency. Honor `safe-area-inset-*` and dynamic viewport units. |
| 390 px mobile | Same vertical composition with slightly more breathing room. | Compact particle set; mark occupies at most ~55% viewport width. | Address bar changes must not restart or resize-trigger the timeline. |
| 768 px tablet | Two-zone composition with text and mark balanced; landscape and portrait each have an intentional layout. | Moderate line density; preserve generous copy measure. | Touch target remains 44 px; rotation does not restart playback. |
| 1024 px laptop | Left text column and right mark; Skip aligned to page gutter. | Shared desktop camera framing, reduced detail if capability tier is constrained. | Keyboard and pointer both supported. |
| 1440 px desktop | Editorial asymmetry and larger negative space. | Full planned lattice, no exaggerated zoom. | No required cursor interaction. |
| 1920 px / ultrawide | Keep readable text measure and central motif scale capped; do not stretch the mark across the screen. | Anchor composition to a max-width region. | Extra width becomes negative space, not more particles. |

## Rules

- Treat mobile as its own composition, not a scaled desktop layout.
- Use CSS safe-area insets for controls; keep copy clear of notches and rounded corners.
- Use `svh`/`dvh`-aware layout with a stable minimum height; don't bind timeline progress to changing viewport height.
- On orientation changes, update layout and camera framing without replaying or resetting elapsed time.
- Browser zoom must preserve control access, copy order, and page functionality.
- If a viewport is short, collapse supporting copy before shrinking below readable text sizes.
