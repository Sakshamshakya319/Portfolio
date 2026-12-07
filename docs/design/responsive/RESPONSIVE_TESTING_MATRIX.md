# Responsive Testing Matrix

Future implementation strategy only. Desktop viewport emulation does not prove physical iOS/Android behavior.

| Coverage axis | Required cases |
|---|---|
| Widths | 320, 360, 390, 430, 640, 768, 1024, 1280, 1440, 1920, 2560px |
| Height/orientation | Short landscape, portrait/landscape rotation, address bar/keyboard resize |
| Browsers | Chromium, Firefox, Safari/WebKit; Windows/macOS where available |
| Mobile | Android Chrome and iOS Safari on real devices where available; emulation labeled as emulation |
| Input | Mouse, keyboard only, touch, trackpad, hybrid pointer/touch |
| Preferences | Reduced motion, forced colors/high contrast where supported, 200%/400% zoom, increased text |
| Graphics | WebGL available, unavailable, tier B, context loss, Focus/static, hidden/offscreen |
| Network/runtime | Slow network, storage denied, JS fail, font/image fail, CPU throttle |
| Journeys | Recruiter, direct article, filtered projects, command palette, Lab activation, contact, admin save/publish |

Use Playwright/Chrome DevTools in implementation phases; combine automated WCAG checks with manual keyboard, NVDA/VoiceOver/TalkBack as available, zoom/reflow and contrast checks. Do not declare broad conformance from a scanner score. No browser UI was tested for Task 1.8 because production components are absent. See accessibility test strategy.
