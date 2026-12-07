# Screen Reader Strategy

- Landmarks and page titles make route, shell, and content regions discoverable; each nav has a distinct accessible label when multiple navigation landmarks appear.
- Heading order and DOM order remain stable at all viewport widths. Visual columns must not produce a different reading sequence.
- Icon controls expose concise names; decorative icons and WebGL are hidden; informative visualizations have concise summary plus structured detailed alternative.
- Search/palette announces result count and explicit selection/empty/error transitions, not every keystroke or list re-render.
- Intro announces controls and meaningful narrative only; no particles, camera frames, or decorative state updates are announced.
- Forms associate field label, instructions, required state and errors; invalid submission moves focus to an error summary or first invalid field according to the flow.
- Studio save/publish announces status once; no private content leaks into public live regions or preview fallback.
- Use polite live regions for nonurgent result/save status; assertive alerts only for time-sensitive blocking errors. Do not move focus for background fetches.

Future manual matrix: NVDA with Firefox/Chrome on Windows; VoiceOver with Safari on iOS/macOS; TalkBack with Chrome on Android, subject to available devices. Record browser/AT versions and distinguish manual test from design assumptions. None were run for this documentation task.
