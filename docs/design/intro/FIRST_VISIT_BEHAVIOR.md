# Homepage Load and Route Behavior

| Visitor/context | Behavior |
| --- | --- |
| Fresh homepage document load or refresh to `/`, motion allowed, non-Focus theme | Automatically play once per document load; keep homepage rendered; show Skip before preparation. Play sequence if ready within 350 ms, otherwise static fallback. |
| Client-side navigation back to `/` within same document | Bypass without replaying unexpectedly during ordinary internal navigation. |
| Direct `/work/[slug]`, `/blog/[slug]`, `/lab/[slug]`, `/resume`, `/contact`, or any non-root path | Render requested route. Never redirect to `/` or run the intro. |
| `/admin/*` | Always bypass the public introduction; do not load public intro graphics. |
| Reduced motion | No automatic cinematic timeline. Show homepage immediately. |
| Focus theme | No decorative WebGL or motion. Direct homepage access. |
| Unsupported WebGL, context loss, or slow initialization | Use static fallback by 350 ms or reveal content. Never wait on graphics. |
| User activates Skip | Reveal homepage immediately for the current document playback without disabling playback on the next fresh load or refresh; preserve theme and route state. |
| User navigates while playing | Abort and clean up; let the requested navigation finish. |

Route matching must use the actual normalized pathname and route metadata, not substring checks such as `includes("work")`. A future implementation should treat the exact public root route as the only auto-play candidate and opt out administrative route groups explicitly.
