# Reduced Motion Policy

The operating-system `prefers-reduced-motion: reduce` preference and explicit in-app reduced-motion choice suppress nonessential motion. System preference is never overridden by selecting Obsidian or another animated theme. In-app setting may be more restrictive; it cannot silently become less restrictive than system unless the visitor explicitly changes that preference and the product clearly explains the choice.

| Motion source | Reduced policy |
|---|---|
| Intro | Bypass auto-play; if replay is explicitly requested, show static narrative/skip directly |
| WebGL | No continuous rotation, parallax, particle drift, or scrubbed camera; static motif |
| Scroll choreography / Lenis | Native scroll; no scroll hijack/snap |
| Route/theme transitions | Instant state or short opacity change only if it conveys state and is nonessential |
| Text reveals/cards | Content visible immediately; no stagger hiding content |
| Hover/active | Keep state feedback without spatial movement |
| Diagrams/Lab | Static default; user may explicitly activate an experiment with pause/stop/reset where applicable |
| Loading | No looping decorative spinner as the only status; use stable text/skeleton where useful |

Potential essential state animation must be brief, user-triggered, and not gate access. Avoid flash hazards at all settings. If continuous content can move/auto-update beyond WCAG SC 2.2.2 conditions, provide pause/stop/hide. Focus theme has no decorative WebGL regardless of preference. See [Task 1.5 motion policy](../experiences/THEME_ACCESSIBILITY.md) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/), checked 2026-11-29.
