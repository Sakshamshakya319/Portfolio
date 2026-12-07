# Interactive Content Accessibility

## Diagrams and visualizations

Every architecture diagram has a concise summary and a structured component/relationship representation. Node selection, zoom and fit have keyboard/single-pointer controls. Drag is never the sole way to access or select content. Canvas contrast is supplemented by labels, patterns or shape, not hue alone.

## WebGL, media, and motion

Decorative lattice is omitted from the accessibility tree; informative visual output has equivalent text. Static fallback exists for unsupported/lost WebGL and reduced motion. No essential meaning is encoded only in changing shader or color. Provide captions/alt/caption for video/image as appropriate.

## Lab experiments

Each experiment has a label, instructions, supported inputs, start/pause/reset/exit actions, resource/motion declarations, and a fallback explanation. Sliders/parameters have names, values, bounds and keyboard input. No demo executes arbitrary shell/code or traps focus.

## Embedded demos and motion

Start only on explicit intent; provide stop/pause for ongoing motion when relevant; respect reduced motion and prevent flashing. Keep article reading and route navigation independent of the interactive widget.

See [React Flow responsive strategy](../responsive/REACT_FLOW_RESPONSIVE_STRATEGY.md), [Lab architecture](../responsive/LAB_RESPONSIVE_ARCHITECTURE.md), and [WCAG matrix](WCAG_REQUIREMENTS_MATRIX.md).
