# Creative Rendering Architecture

> **Status:** Proposed technical specification for Task 1.9. No rendering implementation or runtime verification has occurred.
> **Brand:** Always Building · **Creative direction:** The Architectural Living Archive

## Purpose and principles

Coordinate motion, scroll, canvas rendering, themes, accessibility, and route loading without letting graphics become a prerequisite for reading or navigation. The Evolving Polyhedral Lattice is a symbolic motif, not a mandatory background effect. Editorial content and ordinary controls remain server-rendered HTML and CSS; graphics progressively enhance selected experiences.

Principles: one owner per animated property; one persistent homepage/intro scene at a time; explicit loading for experiments; deterministic scene inputs; no per-frame React state; no unnecessary continuous rendering; static alternatives for every meaningful graphic; and measurement before raising quality or adding post-processing. The five themes share scene structure and behavior while changing approved material profiles. Focus is a calm, static-first mode and must not initialize decorative WebGL.

## Proposed stack and boundaries

| Concern | Candidate | Responsibility | Status |
| --- | --- | --- | --- |
| Scene renderer | Three.js through React Three Fiber (R3F) v9 candidate | Lattice, particles, selected interactive diagrams | Not installed; compatibility must be rechecked before implementation |
| Cinematic sequencing | GSAP 3 + narrowly scoped ScrollTrigger | Intro and a small number of editorial sequences | Proposed; avoid DOM-wide ownership |
| UI motion | CSS transitions first; Motion for React only where interruption/layout/gesture behavior warrants it | Menus, toggles, modest entrance/exit effects | Proposed; CSS remains sufficient baseline |
| Smooth scrolling | Native scroll baseline; Lenis optional on selected desktop routes | Scroll synchronization for justified scenes | Proposed; never required for navigation |
| UI preferences | Existing architecture proposes Zustand | Low-frequency theme/motion/scene preferences | Proposed; keep frame data outside React store |
| Graphics data | Typed scene contracts and GLSL modules | Versioned, allowlisted scene configuration | Documentation model only |

The currently installed project dependencies do not include Three.js, R3F, GSAP, Motion, Lenis, React Flow, or Zustand. No package was installed in Task 1.9. Current installed framework versions and primary-source findings are in [technology compatibility](./TECHNOLOGY_COMPATIBILITY.md).

## System overview

```mermaid
flowchart LR
  Route[Server-rendered route and content] --> Boundary[Small client scene boundary]
  Prefs[Theme, motion, capability preferences] --> Policy[Scene policy and quality profile]
  Boundary --> Host[Canvas host: intro OR homepage OR explicit Lab]
  Policy --> Host
  Input[Pointer, scroll, visibility] --> Controller[Interaction controllers]
  Controller --> Timeline[GSAP / Motion / CSS ownership]
  Controller --> Scene[R3F scene and typed uniform bridge]
  Host --> Scene --> GPU[Three.js WebGL2 renderer]
  Scene --> Fallback[Static CSS/SVG fallback]
  GPU --> Failure[Context loss / unsupported fallback]
  Failure --> Fallback
  Content[Journal / React Flow content] --> Route
```

## Ownership and canvas topology

The persistent site canvas belongs to the public experience shell and is mounted only on routes/sections that need it. During first visit, the intro and homepage share one scene host and transfer a scene state; they do not mount concurrent canvases. On all other routes, there is no ambient site canvas. A Lab experiment may own an isolated canvas only after explicit open and releases it on close/navigation. Focus has no decorative canvas. React Flow remains its own DOM/SVG/canvas library surface and is not layered into Three.js.

```mermaid
flowchart TD
  Router[App Router] -->|Intro eligible| Shared[Shared intro/home scene host]
  Shared --> Intro[Intro state]
  Intro -->|handoff| Home[Homepage state, same canvas]
  Router -->|Other public route| HTML[HTML/CSS content; no ambient canvas]
  Router -->|Open experiment| Lab[Explicit Lab scene owner]
  Router -->|Focus theme| Focus[Static CSS/SVG only]
```

```mermaid
sequenceDiagram
  participant R as Route shell
  participant P as Scene policy
  participant C as Canvas owner
  participant S as Shared lattice scene
  R->>P: route + theme + motion + capability
  P->>C: allow scene or static fallback
  C->>S: mount once if allowed
  S-->>C: ready or failed
  C-->>R: reveal readable HTML immediately
  R->>S: intro complete / skip
  S->>S: transition state in place
  R->>C: route away / hidden
  C->>S: suspend, then dispose on owner release
```

## Decision flow and diagram inventory

The route and preference gate, property ownership, scene lifecycle, lattice states, particle data flow, shader uniform flow, theme/material synchronization, quality adaptation, intro handoff, resource ownership, failure recovery, and Lab lifecycle are diagrammed in the linked focused documents. Diagrams are conceptual; they do not represent rendered screenshots or completed runtime behavior.

## Task boundary and approval state

All architecture choices here are proposed for review, not silently approved. No implementation, asset download, shader compilation, browser profiling, deployment, or package mutation is included. Task 1.10 may audit these specifications and confirm prerequisite status; it should not be started automatically by this task.

