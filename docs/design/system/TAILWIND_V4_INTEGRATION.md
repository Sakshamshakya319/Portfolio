# Tailwind CSS v4 Integration Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  
> **Token Specifications:** [docs/design/system/specifications/](specifications/)  

---

## 1. Tailwind CSS v4 Architecture & Philosophy

The **Living Portfolio** utilizes **Tailwind CSS v4**, which eliminates legacy JavaScript configuration files (`tailwind.config.js`) in favor of a **CSS-first architecture**:

- **Unified CSS Entrypoint:** Configured directly in `src/app/globals.css` via the `@theme` directive.
- **Native CSS Variable Cascading:** Dynamic theme switching works out-of-the-box by rebinding CSS custom properties under `[data-theme="..."]` selectors without JavaScript class swapping on every element.
- **`@theme inline` for Dynamic Theme Properties:** Used for variables that vary by theme at runtime (colors, surface fills, borders), allowing Tailwind to generate utility classes (e.g. `bg-surface`, `text-primary`, `border-subtle`) that automatically reflect the active theme.
- **Static `@theme` for Invariant Scales:** Used for layout max-widths, base font families, baseline spacing steps, and static border radii.

---

## 2. Complete `@theme` Specification Block

In Task 1.5, the following specification will be integrated into the portfolio's stylesheet:

```css
@import "tailwindcss";

/* -------------------------------------------------------------------------- */
/* STATIC THEME VALUES (Invariant across themes)                              */
/* -------------------------------------------------------------------------- */
@theme {
  /* Font Family Definitions */
  --font-display: 'Space Grotesk', system-ui, -apple-system, sans-serif;
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-serif: 'Newsreader', Georgia, serif;
  --font-mono: 'JetBrains Mono', SFMono-Regular, Menlo, monospace;

  /* Layout Container Max-Widths */
  --container-cinematic: 100rem;   /* 1600px */
  --container-cms: 87.5rem;        /* 1400px */
  --container-standard: 75rem;     /* 1200px */
  --container-case-study: 62.5rem; /* 1000px */
  --container-editorial: 45rem;    /* 720px */

  /* 4px Baseline Spacing Scale */
  --spacing-0-5: 0.125rem; /* 2px */
  --spacing-1: 0.25rem;    /* 4px */
  --spacing-2: 0.5rem;     /* 8px */
  --spacing-3: 0.75rem;    /* 12px */
  --spacing-4: 1.0rem;     /* 16px */
  --spacing-5: 1.25rem;    /* 20px */
  --spacing-6: 1.5rem;     /* 24px */
  --spacing-8: 2.0rem;     /* 32px */
  --spacing-10: 2.5rem;    /* 40px */
  --spacing-12: 3.0rem;    /* 48px */
  --spacing-16: 4.0rem;    /* 64px */
  --spacing-20: 5.0rem;    /* 80px */
  --spacing-24: 6.0rem;    /* 96px */
  --spacing-32: 8.0rem;    /* 128px */

  /* Radii Scale */
  --radius-none: 0px;
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-pill: 9999px;

  /* Motion Curves */
  --ease-standard: cubic-bezier(0.2, 0.0, 0.0, 1.0);
  --ease-out-smooth: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out-cinematic: cubic-bezier(0.65, 0, 0.35, 1);
}

/* -------------------------------------------------------------------------- */
/* DYNAMIC THEME VALUES (@theme inline maps runtime CSS variables to classes) */
/* -------------------------------------------------------------------------- */
@theme inline {
  /* Dynamic Semantic Colors */
  --color-bg-base: var(--color-bg-base);
  --color-bg-surface: var(--color-bg-surface);
  --color-bg-elevated: var(--color-bg-elevated);
  --color-bg-sunken: var(--color-bg-sunken);
  --color-bg-overlay: var(--color-bg-overlay);

  --color-text-primary: var(--color-text-primary);
  --color-text-secondary: var(--color-text-secondary);
  --color-text-tertiary: var(--color-text-tertiary);
  --color-text-muted: var(--color-text-muted);
  --color-text-inverse: var(--color-text-inverse);

  --color-border-subtle: var(--color-border-subtle);
  --color-border-default: var(--color-border-default);
  --color-border-strong: var(--color-border-strong);
  --color-border-focus: var(--color-border-focus);

  --color-accent-primary: var(--color-accent-primary);
  --color-accent-hover: var(--color-accent-hover);
  --color-accent-active: var(--color-accent-active);
  --color-accent-muted: var(--color-accent-muted);

  --color-status-info: var(--color-status-info);
  --color-status-success: var(--color-status-success);
  --color-status-warning: var(--color-status-warning);
  --color-status-danger: var(--color-status-danger);

  /* Dynamic Shadows */
  --shadow-sm: var(--shadow-sm);
  --shadow-md: var(--shadow-md);
  --shadow-lg: var(--shadow-lg);
  --shadow-2xl: var(--shadow-2xl);

  /* Dynamic Component Radii */
  --radius-card: var(--radius-card);
  --radius-button: var(--radius-button);
  --radius-input: var(--radius-input);
}
```

---

## 3. The `shadcn/ui` CSS Variable Compatibility Bridge

To maintain 100% interoperability with future shadcn/ui components without modifying their internal class names, the design system maps shadcn/ui's standard variable conventions to our semantic tokens:

```css
:root {
  /* shadcn/ui Variable Bridge */
  --background: var(--color-bg-base);
  --foreground: var(--color-text-primary);
  --card: var(--color-bg-surface);
  --card-foreground: var(--color-text-primary);
  --popover: var(--color-bg-elevated);
  --popover-foreground: var(--color-text-primary);
  --primary: var(--color-accent-primary);
  --primary-foreground: var(--color-text-inverse);
  --secondary: var(--color-bg-surface);
  --secondary-foreground: var(--color-text-secondary);
  --muted: var(--color-bg-sunken);
  --muted-foreground: var(--color-text-muted);
  --accent: var(--color-accent-muted);
  --accent-foreground: var(--color-accent-primary);
  --destructive: var(--color-status-danger);
  --destructive-foreground: var(--color-text-primary);
  --border: var(--color-border-default);
  --input: var(--color-border-default);
  --ring: var(--color-border-focus);
  --radius: var(--radius-card);
}
```

---

## 4. Zustand Theme State Synchronization Strategy

The theme is managed in a lightweight client-side Zustand store. The store executes a zero-render-thrashing synchronization contract:

1. **State Persistence:** Active theme is saved in `localStorage` under key `living-portfolio-theme`.
2. **Flash of Unstyled Content (FOUC) Prevention:** An inline script in the root HTML `<head>` reads `localStorage` before the first frame paint and injects `<html data-theme="...">`.
3. **DOM Attribute Binding:**
   ```typescript
   // Zustand Theme Action
   setTheme: (theme: ThemeName) => {
     document.documentElement.setAttribute('data-theme', theme);
     localStorage.setItem('living-portfolio-theme', theme);
     set({ activeTheme: theme });
   }
   ```
4. **Zero Layout Thrash:** Since all styles are driven by CSS custom properties bound to `[data-theme]`, changing the attribute triggers pure GPU-accelerated style re-computation without unmounting React Server Components or triggering full DOM tree re-renders.
