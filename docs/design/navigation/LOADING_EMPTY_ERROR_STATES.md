# Loading, Empty, and Error States

| Context | Loading | Empty | Error / recovery |
|---|---|---|---|
| Work index | Stable card skeletons only if latency warrants | “No projects match” with clear filters | Preserve facets; offer retry |
| Journal index/search | Text-first placeholder, retain query | Explain no matches; clear filters | Keep query; announce failure and retry |
| Lab index | Static metadata/cards; demos remain unloaded | Explain that experiments are being prepared | Offer static fallback and retry |
| Command palette | Immediate local commands; content search status separately | “No results” and actionable navigation | Keep typed query; show retry or browse links |
| Project/entry detail | Route-level loading boundary, no intro replay | Not applicable | Not-found page for missing/unpublished item; avoid leaking draft state |
| Guestbook/contact | Explicit submission progress | Explain first-use state | Preserve safe form input and provide recovery |
| Admin collection | Skeleton matching table/list structure | Explain empty collection and primary create action | Retry; show non-sensitive request identifier where supported |
| Admin save/publish | Disable duplicate submission and show progress | Not applicable | Preserve editor draft, identify failed action, retry safely |

Messages should be concise and specific. Announce asynchronous status through an appropriate live region; do not move focus unexpectedly. All states inherit theme tokens and contrast rules. A failure in analytics, related content, or decorative media must not block the primary route.

## Acceptance

Every route has a deliberate loading, empty where applicable, error, and recovery behavior; private data is never present in public fallback states.
