# Introduction Persistence Strategy

## Storage boundary

Theme persistence remains owned by `lp_theme`. The introductory experience does **not** use persistent `localStorage` or `sessionStorage` completion flags (`seenIntroVersion` / `lp_intro_preferences`) to block playback on future visits or refreshes.

Each fresh homepage document load, browser refresh, hard refresh, or new tab plays the automatic welcome sequence once via document-scoped in-memory state (`IntroController` lifecycle), while ordinary client-side navigation within the same document, theme switches, window resizes, and React rerenders do not restart it.

- Unrelated visitor preferences (`lp_theme`, OS `prefers-reduced-motion`) are preserved cleanly and never cleared.
- Blocked or throwing `localStorage` never blocks the intro or homepage rendering.
- No cookie, D1 row, server personalization, tracking identifier, or fingerprinting is used.
