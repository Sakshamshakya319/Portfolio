# Theme Testing & Verification Strategy

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/EXPERIENCE_ARCHITECTURE.md](EXPERIENCE_ARCHITECTURE.md)  
> **Testing Strategy:** [docs/workflows/TESTING_STRATEGY.md](../../workflows/TESTING_STRATEGY.md)  

---

## 1. Testing Scope & Methodology

This document establishes the test suites and verification protocols to be executed during subsequent implementation phases (Task 1.5 engine coding and Phase 5 integration testing).

---

## 2. Test Suite 1: Theme Engine Functionality

- [ ] **TC-ENG-01 (Default Resolution):** Visiting `/` with clean storage initializes the configured default theme (`obsidian`).
- [ ] **TC-ENG-02 (Selection Persistence):** Selecting `canvas` sets `localStorage['lp_theme'] = 'canvas'`. Refreshing the page retains `canvas`.
- [ ] **TC-ENG-03 (Cross-Route Persistence):** Navigating from `/` to `/work`, `/blog`, or `/contact` preserves active theme without resetting.
- [ ] **TC-ENG-04 (Invalid Value Recovery):** Manually setting `localStorage['lp_theme'] = 'invalid_theme'` falls back safely to `obsidian` on refresh without crashing.
- [ ] **TC-ENG-05 (Storage Failure Graceful Degradation):** Disabling cookies/storage entirely allows the site to operate in memory without console errors.
- [ ] **TC-ENG-06 (Rapid Cycling Stress Test):** Rapidly toggling between themes 10 times in 2 seconds causes zero layout thrash, console errors, or memory leaks.

---

## 3. Test Suite 2: Hydration & FOUC Prevention

- [ ] **TC-HYD-01 (Zero First-Frame Flash):** Verified via Chrome DevTools screencast audit: initial paint matches stored theme without an intermediate default frame.
- [ ] **TC-HYD-02 (Zero Hydration Mismatch Warning):** React 19 hydration completes with zero `Warning: Prop 'data-theme' did not match` console warnings.
- [ ] **TC-HYD-03 (Direct Deep Link Hydration):** Direct visit to `/blog/some-article` with `terminal` theme stored paints immediately in Terminal theme.

---

## 4. Test Suite 3: WebGL & Hardware Tiering

- [ ] **TC-GL-01 (Focus Complete Unmount):** Switching to `focus` terminates R3F animation loop, disposes geometries, and removes `<canvas>` from DOM.
- [ ] **TC-GL-02 (Uniform Lerp Smoothness):** Switching from `obsidian` to `blueprint` smoothly blends wireframe colors over 300ms without recreating WebGL context.
- [ ] **TC-GL-03 (Tier 2 Particle Reduction):** Mobile viewports ($<768\text{px}$) cap pixel ratio at `1.5` and reduce particle count by 50%.
- [ ] **TC-GL-04 (Reduced Motion Lockdown):** When `prefers-reduced-motion` is detected, 3D rotation velocity is locked to `0.0`.

---

## 5. Test Suite 4: Accessibility & Navigation

- [ ] **TC-A11Y-01 (Keyboard Operability):** Theme Selector is 100% operable via `Tab`, `ArrowLeft`, `ArrowRight`, `Space`, and `Enter`.
- [ ] **TC-A11Y-02 (Focus Rings):** High-contrast focus outline ($2\text{px}$ solid `--color-border-focus`) is visible on all interactive elements.
- [ ] **TC-A11Y-03 (Screen Reader Announcements):** Theme changes announce politely via `aria-live="polite"`.
- [ ] **TC-A11Y-04 (Touch Target Bounding Box):** All interactive theme triggers satisfy the minimum $44 \times 44\text{px}$ hit area.

---

## 6. Test Suite 5: Application Integrity

- [ ] **TC-INT-01 (Zero Database Invocations):** Theme switching generates zero network requests to `/api/*` or Cloudflare D1.
- [ ] **TC-INT-02 (Zero Route Mutation):** Canonical URLs and route paths remain unchanged across all themes.
- [ ] **TC-INT-03 (CMS Studio Isolation):** Public theme switching does not alter private CMS appearance in `/(admin)/*`.
