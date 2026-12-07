# Navigation State Management

## State ownership

| State | Authority | Persistence |
|---|---|---|
| Current route and content slug | URL / App Router | Browser history and shareable URL |
| Project facets, page, and sort | Query string | Shareable; back/forward restores state |
| Journal search and facets | Query string when submitted | Shareable; empty transient input is local |
| Command palette open, active row, draft query | Component state | None |
| Theme preference | Existing theme preference contract | Follow Task 1.5 policy; navigation must not overwrite it |
| Intro completion / skip | Task 1.6 intro preference contract | Preserve its versioned local preference |
| Drawer open, current focus target | Component state | None |
| Admin editor draft and unsaved changes | Editor/session state | Never public URL state unless an explicit safe draft-preview flow exists |

Use the URL as the source of truth for navigable discovery state. Do not duplicate query state in Zustand or local storage. Zustand may coordinate transient shell UI only if later implementation demonstrates a need; no store is required by this specification.

## URL behavior

- Canonicalize facet ordering and omit default values.
- Use `replaceState` for noisy live typing and `pushState` when a visitor commits a search/filter state they may want to revisit.
- Preserve unrelated query parameters only when they are recognized, safe, and part of the current discovery contract.
- Route transitions preserve theme. Deep links work without the intro. Normal internal navigation never replays the first-visit intro.
- Reset transient palette/drawer state after navigation and restore focus to the triggering control or destination heading as appropriate.
- Never place secrets, unpublished identifiers, access claims, or private CMS state in the URL.

## Acceptance

Reload, sharing, and browser history reproduce public discovery state; transient controls do not leak into persistent storage.
