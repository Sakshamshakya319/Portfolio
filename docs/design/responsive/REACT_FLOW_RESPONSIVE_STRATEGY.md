# React Flow Responsive Strategy

Interactive diagrams are planned for project case studies; the current repository has no React Flow dependency or diagram UI. Treat the diagram canvas as an optional enhancement, not the only representation.

- Fit initial viewport to a useful overview without making node labels unreadable; provide explicit zoom in/out, fit, and reset controls.
- Drag/pan is optional. Provide selectable nodes through keyboard-operated controls and a structured component/relationship list with detail text.
- Touch uses deliberate pan/zoom controls with adequate targets; do not require two-finger gestures to discover system meaning.
- At narrow width, keep a simplified diagram focused on a selected node/relationship and show its textual counterpart; do not shrink the whole graph to a tiny overview.
- Minimap is optional desktop affordance; hide when it crowds a small canvas. Orientation/resize updates fit without resetting selected node.
- Canvas is locally scrollable or gesture-bounded so ordinary vertical page scrolling remains predictable. Avoid sticky overlays on top of keyboard focus.
- Announce selected node and details only on user action; never announce continuous layout/frame changes.

Task 1.9 / implementation phase must verify current React Flow accessibility and mobile APIs against official docs before choosing node keyboard behavior. No React Flow package was installed for Task 1.8.
