# Accessibility Testing Strategy

Future implementation verification only; no scanner, browser, screen reader, or production UI was run for Task 1.8.

1. **Static/design review:** route/landmark/heading and component contract review, color calculations, text alternatives, keyboard model.
2. **Automated checks:** axe-core or equivalent against rendered representative routes/states at desktop/mobile; WCAG 2.2 A/AA tags; log tool/version, exclusions, and route coverage. Treat passes as partial evidence.
3. **Keyboard/manual:** tab/shift-tab, activation, Escape, focus entry/return, no traps, focus visible/not obscured, drag alternatives, text selection in editor.
4. **Screen reader:** NVDA + Firefox/Chrome, VoiceOver + Safari (iOS/macOS), TalkBack + Android Chrome where devices are available; verify landmarks, headings, names/state, errors, async status, diagrams.
5. **Visual/reflow:** all five themes; 320 CSS px, 200% text, 400% zoom/equivalent, spacing overrides, forced colors, orientation, contrast, touch spacing.
6. **Motion/capability:** reduced motion, Focus, WebGL absent/context loss, static fallback, pause/skip and no unrequested movement.
7. **Performance:** defined responsive profiles, slow network/CPU, CWV and actual payload budget; report as performance evidence separate from accessibility.

Record URL/state, browser and OS, assistive technology version, input, viewport/zoom, theme, capability tier, expected/actual result, severity, reproducibility, and remediation. Re-test after fix. Do not compute a single “accessibility score” as a conformance claim. Distinguish browser emulation from physical devices and human testing from automation.
