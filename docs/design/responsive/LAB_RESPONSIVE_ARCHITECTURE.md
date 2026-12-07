# Developer Lab Responsive Architecture

Index cards show a static image/SVG and text. They never mount every canvas. Each detail route declares supported input, minimum useful viewport, motion need, graphics tier, resource expectation, and accessible fallback. Demo activates only after an explicit Start/Open action; Pause, Reset, and Exit/Return actions remain visible and keyboard accessible.

| Width/capability | Presentation |
|---|---|
| Narrow mobile | Static preview, explanation, full-width Start control; controls stack and do not cover demo |
| Tablet | Bounded viewport and adaptable control panel; avoid hidden side panel |
| Desktop | Demo with optional separated controls and source links |
| No WebGL / reduced motion / init failure | SVG/CSS/poster or recorded static output plus explanation; disclose unsupported interaction and alternative |
| Slow network | Text/preview first; only fetch demo assets after activation |

Sliders have visible labels/value and keyboard operation; provide a numeric input or step controls when a spatial interaction would otherwise be required. One active expensive canvas by default; avoid parallel demos merely because they intersect the viewport. A fullscreen option is a user action with Escape exit and a visible return path. Resource handling belongs to Task 1.9.
