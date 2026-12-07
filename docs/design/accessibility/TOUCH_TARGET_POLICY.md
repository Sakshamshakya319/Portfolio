# Touch Target Policy

The project targets **44×44 CSS px for important controls**, with enough separation to avoid accidental activation. This is a design/usability policy inherited from the design system. It is stricter than **WCAG 2.2 AA SC 2.5.8**, whose target is at least 24×24 CSS px or meets a defined spacing/equivalent/inline/user-agent/essential exception. Do not incorrectly describe 44px as the AA minimum; 44px is associated with the WCAG 2.2 AAA Target Size (Enhanced) criterion 2.5.5.

Apply the 44px target to menu/search/theme, skip/close, pagination, filters, form controls, demo controls, diagram zoom/selection, copy, and publish/moderation actions. Compact inline prose links are evaluated with the criterion's inline exception and remain comfortably spaced by line height. Visual icon may be smaller than its hit region. Avoid adjacent undersized icon controls relying on browser touch heuristics.

Document exceptions in code review with affected users, equivalent controls, spacing proof and a manual check. Source: [WCAG 2.2 target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum), checked 2026-11-29.
