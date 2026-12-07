# Introduction Testing Strategy (Future Tests)

> These are planned tests. No browser or animation tests are claimed as executed in Task 1.6.

| Area | Acceptance cases |
| --- | --- |
| First visit | Eligible root visit chooses current theme; Skip exists before graphics preparation; homepage is usable throughout; readiness timeout chooses static fallback. |
| Returning visit | Valid stored version bypasses; invalid/missing storage falls back without blocking; preferences restore independently of intro state. |
| Navigation | Direct work/blog/lab/resume/contact paths stay direct; admin route bypasses; path containing a matching word is not mistaken for root; route departure cancels resources. |
| State machine | Every transition is allowed by the table; duplicate start/completion is idempotent; stale callbacks after cancellation do nothing; refresh never resumes halfway. |
| Skip/replay | Keyboard activation during every state exits immediately; Skip while loading works; replay preserves theme, route, and app state; no fake history entry. |
| Accessibility | Reduced-motion media query prevents auto-play; dynamic preference change cancels movement; focus stays logical; controls have labels and visible focus; no frame-by-frame announcement; zoom and touch targets remain usable. |
| Theme | Five profiles preserve one narrative; Focus never mounts WebGL; tokens drive colors; contrast is measured for text/control combinations. |
| Graphics | Unsupported WebGL, context loss, shader error, and hidden tab recover to content/static; one renderer owner; no canvas duplication; resources disposed on all exit paths. |
| Responsive | 320/390/768/1024/1440/1920 px and ultrawide, portrait/landscape, safe areas, address-bar resize, and rotation do not clip or restart playback. |
| Performance | Intro chunk is lazy; first HTML is not blocked; readiness ≤350 ms or fallback; sequence ≤5 seconds; resource counts are bounded and profiled. |

Future implementation should use deterministic clock control for timeline/state tests and browser-level checks for keyboard, route, and reduced-motion behavior. The animation itself should not be a prerequisite for meaningful content.
