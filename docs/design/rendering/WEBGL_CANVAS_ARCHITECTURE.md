# WebGL Canvas and Route Architecture

## Ownership topology

- **Primary shared host:** public homepage/intro only, one canvas. Intro readiness and home handoff are scene states, not separate canvases.
- **Other public routes:** no persistent background canvas. Route content is HTML/CSS and loads local graphics only when a feature requests them.
- **Developer Lab:** a scene may mount only after explicit experiment selection; it owns and releases its canvas.
- **Focus theme:** no decorative WebGL initialization. If a future content-critical diagram needs graphics, provide a static DOM/SVG representation first.
- **React Flow:** independent library surface, with its own responsive and accessibility contracts.

## R3F scene boundaries

The R3F Canvas subtree is a client-only leaf boundary. It receives serializable typed configuration (route, theme profile ID, quality profile ID, scene state); it does not fetch privileged data or own page content. `useFrame` mutates refs/Three objects only. Low-frequency policy transitions may update a scene controller. Use R3F `frameloop="demand"` when static or event-driven, `always` only while visible animation genuinely runs, and suspend/stop while hidden. Use `invalidate()` after discrete changes in demand mode.

```mermaid
flowchart TD
  ServerPage[Server route: semantic content + fallback] --> Gate[Client scene gate]
  Gate -->|eligible| Load[On-demand scene bundle]
  Gate -->|Focus / reduced / unsupported / failure| Static[CSS/SVG fallback]
  Load --> Canvas[R3F Canvas owner]
  Canvas --> Scene[Typed scene components]
  Scene --> Frame[useFrame: delta + refs + uniforms]
  Scene --> Dispose[Owner cleanup and disposal]
```

## Next.js boundary

Keep route/layout/page components server-rendered by default. A small client gate owns browser capability checks and scene visibility. Dynamically import graphics from a Client Component when interaction or explicit route entry warrants it. `ssr: false` may only be used from a Client Component in the installed Next.js documentation; do not place it in a Server Component. Static fallback and core content must render without waiting for the client chunk. Never read `window`, WebGL, or localStorage during server render.

## Route loading policy

| Route/use case | Graphics load policy |
| --- | --- |
| First-visit eligible homepage | Load shared scene opportunistically; reveal HTML immediately; bypass/fallback on timeout/failure |
| Returning homepage | Scene may lazy load after content; no intro replay |
| Projects index/detail | No ambient canvas; a specific project demo can load on explicit interaction |
| Journal index/article | No ambient canvas; approved interactive embed loads on explicit activation or near-view intent |
| Developer Lab | Load registry shell as needed; load one approved experiment after explicit open |
| Admin/CMS/editor | No decorative graphics; preserve editor and native scrolling |
| Focus theme / reduced motion | Do not initialize decorative scene |

```mermaid
flowchart TD
  Route[Route request] --> Public{Public route?}
  Public -->|No: admin/editor| HTML[Server HTML only]
  Public -->|Home| Home{Intro eligible?}
  Home -->|Yes| Shared[Lazy-load shared intro/home scene]
  Home -->|No| HomeHTML[Render home content; optional later scene]
  Public -->|Journal| Journal{Approved embed activated?}
  Journal -->|Yes| Embed[Load one embed module]
  Journal -->|No| Article[Readable article; no WebGL]
  Public -->|Lab| Lab{Experiment explicitly opened?}
  Lab -->|Yes| Experiment[Load allowlisted experiment]
  Lab -->|No| LabHTML[Lab index and previews only]
  Shared --> Fallback[Static fallback on ineligible/failure]
  Embed --> Fallback
  Experiment --> Fallback
```

## WebGL support and creation failure

Use browser capability support rather than user-agent sniffing. Request a WebGL2 context through the renderer path; distinguish unsupported, creation failure, context loss, shader failure, and intentional policy skip. In each case keep text, navigation, controls, and a static lattice motif visible. A canvas must not set accessibility-critical content solely as pixels.

