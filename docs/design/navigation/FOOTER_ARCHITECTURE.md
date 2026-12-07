# Footer Architecture

## Public footer

The footer closes the portfolio with a clear identity and a small set of purposeful destinations:

- Brand/name and “Always Building” sign-off.
- Primary route links: Work, Journal, Lab, About, Contact.
- Resume download and optional RSS feed.
- External professional profiles only when configured and verified.
- Copyright year derived at render time; no hard-coded stale year.
- Theme-independent semantic structure with five theme-specific visual treatments.

Do not duplicate every route or expose admin links. The footer is not a substitute for primary navigation. In the mobile layout, keep links readable and comfortably tappable.

## Admin shell

Admin has a separate utility footer/status region for app version or session status only if operationally useful. It does not reuse public marketing links and must not reveal sensitive account details.

## Acceptance

All links have descriptive names, external links are identified where needed, and the footer remains useful without motion or JavaScript.
