# Developer Lab and Journal Graphics

## Developer Lab

Use a typed, version-controlled registry of approved experiment identifiers, component/module references, parameter schemas, fallback descriptions, and resource limits. Opening an experiment is an explicit action; only then load its client chunk and create its isolated scene. Validate parameter values, ranges, schema version, and allowed experiment IDs on both authoring and render boundaries. CMS data may choose among allowlisted IDs and validated serializable parameters; it must never execute arbitrary JavaScript, import paths, HTML, or GLSL.

```mermaid
flowchart LR
  Visitor[Visitor selects experiment] --> Registry[Allowlisted registry]
  Registry --> Validate[Validate ID + version + params]
  Validate -->|valid| Import[Load approved client module]
  Import --> Canvas[Own isolated scene/canvas]
  Canvas --> Close[Close / route change]
  Close --> Cleanup[Stop + release + dispose]
  Validate -->|invalid| Safe[Accessible error/fallback]
```

## Interactive Journal graphics

Journal posts remain readable HTML by default. Embed only approved interactive components through structured content nodes with an explicit type, versioned config, accessible title/description, and static fallback. Load after explicit activation or a carefully bounded near-viewport cue; no article should require graphics to understand the argument. Avoid arbitrary remote scripts, shaders, or per-post code execution. Respect print styles, reduced motion, keyboard access, and resource release on navigation.

## React Flow boundary

React Flow represents authored engineering diagrams and remains a separate DOM/SVG interaction surface. It is not rendered into the WebGL canvas. Apply its responsive and keyboard/accessibility specifications; provide a structured textual summary for complex diagrams. Any optional 3D companion is a separate explicitly activated feature and cannot replace diagram labels or node connections.

