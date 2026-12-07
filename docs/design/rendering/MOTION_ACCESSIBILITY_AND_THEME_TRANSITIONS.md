# Motion Accessibility and Theme Transitions

## Motion policy

`prefers-reduced-motion: reduce` is an application-wide input consistent with Task 1.8. It must stop decorative continuous movement, parallax, smooth-scroll interpolation, and nonessential scroll choreography; settle existing timelines promptly; keep content and interaction available. CSS motion becomes instantaneous where required by existing global policy. Respect the preference at first render and when it changes during a session.

Focus theme independently disables decorative WebGL initialization. Reduced motion and Focus are not interchangeable; each has its own behavior and user-facing selection. Keyboard users receive identical content and actions without pointer or animation. Informative graphics include nearby DOM explanation or a text equivalent; purely decorative canvas is hidden from accessibility tree. Provide Skip and replay controls with visible focus and stable labels. No flashing/pulsing that could create seizure risk.

## Theme transition contract

Theme preference is the authoritative low-frequency state; CSS custom properties style DOM and one material profile bridge updates an active scene. Apply atomic profile snapshots, cancel/rebase rapid transitions, and avoid context/canvas resets. If the scene is absent, no WebGL work occurs; future mount reads the selected profile. Theme changes never remove content or alter route. Static fallback changes palette through CSS tokens.

## Review requirements

Validate with keyboard, screen reader, reduced-motion system setting, theme switching during each lifecycle state, and static fallback once implemented. No accessibility or WCAG conformance claim is made in this architecture document.

