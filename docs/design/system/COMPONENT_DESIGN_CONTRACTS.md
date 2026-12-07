# Component Design Contracts Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  
> **Token Architecture:** [docs/design/system/TOKEN_ARCHITECTURE.md](TOKEN_ARCHITECTURE.md)  

---

## 1. Overview and Contract Structure

This specification establishes **Layer 3 Component Design Contracts** for all 23 core UI and experiential components in the **Living Portfolio**.

Each contract explicitly declares:
- **Visual Purpose & Architecture:** What the component communicates within the portfolio.
- **Bound Semantic Tokens:** Exact tokens for backgrounds, borders, text, radii, shadows, and spacing.
- **Interactive State Matrix:** Strict styles for `default`, `hover`, `active`, `focus-visible`, and `disabled`.
- **Mobile Responsive Behavior:** Adaptive rules for narrow viewports ($<640\text{px}$).
- **Accessibility Contracts (WCAG 2.2 AA):** ARIA roles, minimum touch targets ($44\times44\text{px}$), and keyboard bindings.

---

## 2. Core UI Component Contracts (1 to 23)

### 1. Hero Statement Banner
- **Purpose:** Above-the-fold brand identity presentation ("Living Portfolio — Always Building") floating over the WebGL lattice canvas.
- **Tokens:**
  - Typography: `--font-display`, `--type-size-hero`, `font-weight: 700`, `letter-spacing: -0.035em`.
  - Color: `--color-text-primary`.
  - Backdrop protection: Radial gradient mask (`radial-gradient(ellipse at center, var(--color-bg-base) 0%, transparent 80%)`).
- **States:** Static entry animation (`--ease-out-smooth`, duration `650ms`).
- **Mobile:** Font size clamps to `44px`; line height adjusted to `1.05`.
- **Accessibility:** Rendered as semantic `<h1>`; screen-reader announcements configured.

### 2. Chapter Title Heading
- **Purpose:** Introduces each of the Six Chapters (01 The Living Lattice, 02 Project Explorer, etc.).
- **Tokens:**
  - Chapter Marker: `--font-mono`, `--type-size-xs`, uppercase, tracking `+0.12em`, color `--color-accent-primary`.
  - Title: `--font-display`, `--type-size-display-1`, weight `600`, color `--color-text-primary`.
- **States:** Triggers section indicator highlight in navigation bar upon intersection.
- **Mobile:** Horizontal layout stacks vertically on `<640px`.
- **Accessibility:** Semantic `<h2>` with unique ID for in-page navigation anchors.

### 3. Navigation Header Bar
- **Purpose:** Persistent top navigation providing route links, theme switcher, and command palette trigger.
- **Tokens:**
  - Height: `64px` (desktop), `56px` (mobile).
  - Surface: `--color-bg-base / 0.85` with `backdrop-filter: blur(12px)`.
  - Border: Bottom `1px solid var(--color-border-subtle)`.
  - Typography: `--font-sans`, `--type-size-sm`, weight `500`.
- **States:** Transparent at top of page, transitions to frosted glass border on scroll ($>20\text{px}$).
- **Mobile:** Collapses secondary links into the Mobile Navigation Drawer; retains Brand Logo, Theme Switcher, and Drawer Toggle.
- **Accessibility:** `<header role="banner">` with `<nav aria-label="Main Navigation">`.

### 4. Mobile Navigation Drawer
- **Purpose:** Full-screen or sliding sheet navigation overlay for compact viewports ($<768\text{px}$).
- **Tokens:**
  - Surface: `--color-bg-elevated`.
  - Border: Left `1px solid var(--color-border-strong)`.
  - Typography: `--font-display`, `--type-size-xl`, weight `600`.
  - Spacing: `--space-6` item gap.
- **States:** Slides from right (`--duration-deliberate`, `--ease-out-smooth`). Backdrop overlay `--color-bg-overlay`.
- **Accessibility:** Traps focus inside drawer when open; `Escape` key closes; `aria-modal="true"`.

### 5. Universal Command Palette (`cmdk`)
- **Purpose:** Keyboard-driven modal launcher (triggered via `⌘K` or `/`) for instant navigation, theme switching, project search, and actions.
- **Tokens:**
  - Width: Max `640px`, centered.
  - Surface: `--color-bg-elevated`, border `1px solid var(--color-border-strong)`, shadow `--shadow-2xl`.
  - Backdrop: `--color-bg-overlay` with `backdrop-filter: blur(16px)`.
  - Search Input: `--font-mono`, `--type-size-base`, background `--color-bg-sunken`.
  - Item Hover / Selection: Background `--color-accent-muted`, text `--color-text-primary`.
- **States:** Opens with snappy spring physics; items support keyboard arrow traversal and enter selection.
- **Accessibility:** `role="combobox"`, `aria-expanded="true"`, `aria-haspopup="listbox"`.

### 6. Theme Switcher Control
- **Purpose:** Accessible popover or segmented control to switch between the Five Experiential Themes.
- **Tokens:**
  - Trigger: Icon button, dimension $44\times44\text{px}$, color `--color-text-secondary`.
  - Popover Surface: `--color-bg-elevated`, border `1px solid var(--color-border-default)`, radius `--radius-md`.
  - Active Theme Option: Background `--color-accent-muted`, border `1px solid var(--color-accent-primary)`.
- **States:** Hover highlights option with theme-specific accent color preview swatch.
- **Accessibility:** `role="radiogroup"`, `aria-label="Select Experience Theme"`.

### 7. Project Card (Lattice View)
- **Purpose:** Architectural showcase card displaying engineering projects with interactive hover states.
- **Tokens:**
  - Surface: `--color-bg-surface`, border `1px solid var(--color-border-subtle)`, radius `--radius-card`.
  - Padding: `--space-6`.
  - Title: `--font-display`, `--type-size-xl`, weight `600`.
  - Tech Stack Badges: `--font-mono`, `--type-size-xs`, background `--color-bg-sunken`.
- **States:** Hover translates $Y -2\text{px}$, border transitions to `--color-border-strong`, subtle accent beam illuminates top edge.
- **Mobile:** 1-column stack; padding reduces to `--space-4`.
- **Accessibility:** Entire card wrapped or triggered via accessible link; distinct focus-visible ring.

### 8. Project Detail Case Study Header
- **Purpose:** Panoramic engineering case study hero with technical metadata, GitHub links, and live demo buttons.
- **Tokens:**
  - Container: `--container-case-study: 1000px`.
  - Architecture Metadata: Monospace grid displaying role, duration, tech stack, and Cloudflare deployment status.
- **States:** Breadcrumb back navigation to `/projects`.

### 9. Journal Article Card
- **Purpose:** Editorial article preview in the Digital Journal feed.
- **Tokens:**
  - Surface: `--color-bg-surface`, border `1px solid var(--color-border-subtle)`.
  - Title: `--font-serif` (or `--font-display`), `--type-size-2xl`, weight `600`.
  - Date & Reading Time: `--font-mono`, `--type-size-xs`, color `--color-text-tertiary`.
- **States:** Hover underlines article title with `--color-accent-primary`; image subtle zoom ($1.02\times$).

### 10. Journal Reading Layout
- **Purpose:** The distraction-free, beautifully formatted reading column for long-form essays.
- **Tokens:**
  - Container: `--container-editorial: 720px`.
  - Body Typography: `--font-serif`, `--type-size-lg`, line height `1.70`, reading measure $65\text{ch}$.
  - Progress Indicator: Thin $2\text{px}$ bar at the very top of the viewport reading scroll progress.

### 11. Technical Code Block (Syntax Highlighted)
- **Purpose:** Monospace code listings with syntax highlighting (Shiki), line numbers, and copy action.
- **Tokens:**
  - Background: `--color-bg-sunken`, border `1px solid var(--color-border-subtle)`, radius `--radius-sm`.
  - Typography: `--font-mono`, `--type-size-sm`, line height `1.65`.
  - Header Bar: File name, language badge, copy button with checkmark icon transition.

### 12. Developer Lab Sandbox Card
- **Purpose:** Interactive card hosting live WebGL, shader, or algorithmic code experiments.
- **Tokens:**
  - Interactive Canvas Container: Aspect ratio $16:9$, border `1px solid var(--color-border-strong)`.
  - Control Panel: Inset sliders and toggle switches with monospace parameter labels.

### 13. Living Activity Timeline Item
- **Purpose:** Real-time chronological timeline node showing latest git commits, journal publications, and lab releases.
- **Tokens:**
  - Timeline Spine: `1px solid var(--color-border-subtle)`.
  - Timeline Node: $8\times8\text{px}$ circle, fill `--color-accent-primary`.
  - Timestamp: `--font-mono`, `--type-size-xs`.

### 14. Primary Interactive Button
- **Purpose:** Main call-to-action (e.g. "Explore Projects", "Launch Demo", "Publish Post").
- **Tokens:**
  - Height: `44px` (touch compliant).
  - Background: `--color-accent-primary`, text `--color-text-inverse`, weight `600`, radius `--radius-button`.
  - Padding: `0 var(--space-4)`.
- **States:**
  - Hover: Background `--color-accent-hover`.
  - Active: Background `--color-accent-active`, scale `0.98`.
  - Focus: Outline `2px solid var(--color-border-focus)`, offset `2px`.
  - Disabled: Opacity `0.4`, cursor `not-allowed`.

### 15. Secondary / Ghost Button
- **Purpose:** Secondary actions (e.g. "Read Case Study", "Cancel", "View Source").
- **Tokens:**
  - Background: `transparent`, border `1px solid var(--color-border-default)`, text `--color-text-primary`.
- **States:** Hover background `--color-bg-surface`, border `--color-border-strong`.

### 16. Text Input Field
- **Purpose:** Form text entry in Contact and CMS forms.
- **Tokens:**
  - Height: `44px`, background `--color-bg-sunken`, border `1px solid var(--color-border-default)`.
  - Text: `--font-sans`, `--type-size-base`, placeholder `--color-text-muted`.
- **States:** Focus border `--color-border-focus`, box-shadow `0 0 0 1px var(--color-border-focus)`.

### 17. Select / Dropdown Trigger & Menu
- **Purpose:** Filter controls, sorting menus, and form selects.
- **Tokens:**
  - Trigger: Height `44px`, border `1px solid var(--color-border-default)`.
  - Menu: Surface `--color-bg-elevated`, border `1px solid var(--color-border-strong)`, shadow `--shadow-lg`.

### 18. Modal Dialog Container
- **Purpose:** Focal dialogs for confirmations, image zooms, and details.
- **Tokens:**
  - Surface: `--color-bg-elevated`, border `1px solid var(--color-border-strong)`, radius `--radius-lg`.
  - Backdrop: `--color-bg-overlay` with blur `12px`.
- **Accessibility:** Traps focus; `Escape` key closes; `aria-modal="true"`.

### 19. Toast Notification
- **Purpose:** Non-blocking asynchronous feedback (e.g. "Link copied to clipboard", "Theme switched").
- **Tokens:**
  - Surface: `--color-bg-elevated`, border `1px solid var(--color-border-strong)`, shadow `--shadow-lg`.
  - Placement: Bottom-right, stacked with `--space-2` offset.
- **Accessibility:** `role="status"`, `aria-live="polite"`.

### 20. Badge / Tag Pill
- **Purpose:** Technology categorization tags, project statuses, and telemetry chips.
- **Tokens:**
  - Height: `22px`, padding `0 var(--space-2)`, radius `--radius-pill`.
  - Typography: `--font-mono`, `--type-size-xs`, weight `500`.
  - Background: `--color-accent-muted`, text `--color-accent-primary`.

### 21. Tooltip Popover
- **Purpose:** Contextual micro-explanations on hover or keyboard focus.
- **Tokens:**
  - Surface: `--color-bg-sunken`, border `1px solid var(--color-border-subtle)`, text `--color-text-primary`.
  - Typography: `--font-sans`, `--type-size-xs`.
  - Animation: Fade & subtle scale (`--duration-fast`).

### 22. Skeleton Loading Shimmer
- **Purpose:** Content placeholder during async data loading, preventing layout shifts.
- **Tokens:**
  - Surface: Base `--color-bg-surface`, animated gradient highlight `--color-bg-elevated`.
  - Radius: Matches destination component (`--radius-card`, `--radius-sm`).

### 23. WebGL Viewport Overlay Controls
- **Purpose:** Floating HUD controls over the 3D lattice canvas (zoom, rotate reset, audio ambient toggle).
- **Tokens:**
  - Surface: `--color-bg-surface / 0.70`, `backdrop-filter: blur(8px)`.
  - Border: `1px solid var(--color-border-subtle)`, radius `--radius-md`.
  - Placement: Absolute bottom-left or bottom-right over the 3D canvas viewport.
