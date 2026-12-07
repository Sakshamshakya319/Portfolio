# Mobile Navigation UX

Extend [Task 1.7 mobile navigation](../navigation/MOBILE_NAVIGATION.md); keep its four primary destinations, visible Search, résumé access, theme control, and no bottom bar. The compact header wraps without clipping at 320px; menu and search controls have separated 44×44px project hit areas.

Use a native modal dialog pattern for the drawer/palette only when the background is truly inert. Provide a visible close button, accessible title, focus placement appropriate to content, contained Tab sequence, Escape close, and focus return. The drawer itself is scrollable; safe-area insets pad its edges. Search results keep the query visible above the keyboard and scroll inside a bounded region; focused result remains visible. Use visual viewport behavior only as an enhancement and feature-detect it.

Close drawer after a successful route change; route errors keep recovery actionable. Theme change preserves route/query and closes transient overlays. Preserve browser history and native scroll restoration. Do not use a custom page scroll lock unless the modal implementation requires it; restore prior scroll on close. Lenis must not be active for touch by default and cannot own modal scrolling. Detailed keyboard semantics follow [WAI-ARIA APG dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), checked 2026-11-29.
