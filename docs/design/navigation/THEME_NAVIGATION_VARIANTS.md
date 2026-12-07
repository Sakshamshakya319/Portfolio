# Theme-Aware Navigation Variants

All five themes use the same destination IDs, labels, link order, active matching, focus order, keyboard interaction, and accessible names. Only visual presentation and metadata styling change.

| Theme | Presentation |
| --- | --- |
| Obsidian | Restrained fixed/floating architectural bar; thin structural rules; small lattice identity mark; subtle active marker. |
| Canvas | Editorial masthead with typographic hierarchy and warm paper-like surfaces; clear conventional destination labels. |
| Terminal | Display Work/Journal/Lab/About as normal links; secondary metadata may show shortcut hints and system-like labels. Never require a command, typing, or terminal syntax to navigate. |
| Blueprint | Precisely aligned grid, measured separators, small coordinate markers; active state uses label + marker, not color alone. |
| Focus | Conventional professional horizontal navigation, direct Résumé and Work access, low motion, plain labels. |

Theme change updates CSS custom properties and any decorative treatment without changing route, browser history, search query, filter state, scroll, or menu state unexpectedly. Focus keeps full functionality and disables decorative WebGL. No theme-specific URL prefixes or route registries.
