# Shape, Border & Radii System Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  

---

## 1. Architectural Shape Philosophy

The **Living Portfolio** shape system communicates architectural precision, tectonic assembly, and human engineering. 

We explicitly avoid the hyper-rounded, bubbly "pill-everything" visual clichés common in mobile consumer apps. Instead, shapes are crisp, intentional, and theme-modulated:
- In technical themes (**Terminal**, **Blueprint**), geometry is razor-sharp ($0\text{px}$ to $2\text{px}$ radii) to reflect command-line consoles and engineering drafting vellum.
- In foundational themes (**Obsidian**, **Canvas**, **Focus**), geometry uses subtle, measured rounding ($4\text{px}$ to $8\text{px}$) that softens card edges without sacrificing structural rigor.
- Fully rounded pill shapes ($9999\text{px}$) are strictly reserved for compact status badges, category tags, and command chips.

---

## 2. Corner Radius Scale (Layer 1 & Layer 2)

| Radius Token | Pixel Value | Semantic Intent & Permitted Usage |
| :--- | :--- | :--- |
| `--radius-none` | `0px` | Strict architectural cuts, Terminal windows, Blueprint frames |
| `--radius-xs` | `2px` | Micro tooltips, inline code tags, segmented control handles |
| `--radius-sm` | `4px` | Form inputs, select dropdowns, context menus, secondary buttons |
| `--radius-md` | `6px` | Interactive cards, modal containers, notification banners |
| `--radius-lg` | `8px` | Outer dialog containers, Command Palette panel |
| `--radius-xl` | `12px` | Large feature showcase panels, hero image masks |
| `--radius-pill` | `9999px` | Micro status pills (e.g. `AVAILABLE FOR WORK`), filter chips |

### Theme-Specific Corner Radius Modulation:

```css
/* Obsidian (Default) */
[data-theme="obsidian"] {
  --radius-card: var(--radius-md);    /* 6px */
  --radius-button: var(--radius-sm);  /* 4px */
  --radius-input: var(--radius-sm);   /* 4px */
}

/* Canvas (Tactile Architectural) */
[data-theme="canvas"] {
  --radius-card: var(--radius-sm);    /* 4px */
  --radius-button: var(--radius-xs);  /* 2px */
  --radius-input: var(--radius-xs);   /* 2px */
}

/* Terminal (Monospace Diagnostic) */
[data-theme="terminal"] {
  --radius-card: var(--radius-none);  /* 0px - razor sharp */
  --radius-button: var(--radius-none);/* 0px */
  --radius-input: var(--radius-none); /* 0px */
  --radius-pill: var(--radius-none);  /* 0px */
}

/* Blueprint (Technical CAD) */
[data-theme="blueprint"] {
  --radius-card: var(--radius-xs);    /* 2px */
  --radius-button: var(--radius-none);/* 0px */
  --radius-input: var(--radius-none); /* 0px */
}

/* Focus (Distraction-Free) */
[data-theme="focus"] {
  --radius-card: var(--radius-sm);    /* 4px */
  --radius-button: var(--radius-xs);  /* 2px */
  --radius-input: var(--radius-xs);   /* 2px */
}
```

---

## 3. Border Width & Hairline System

Elevation and visual grouping in the portfolio are achieved primarily through **crisp borders rather than heavy drop shadows**:

| Border Width Token | Value | Semantic Role |
| :--- | :--- | :--- |
| `--border-hairline` | `1px` | Structural containment: cards, navigation bar, dividers, code blocks |
| `--border-active` | `1.5px` / `2px` | Hover states, active tabs, focused input fields |
| `--border-focus-ring` | `2px` | Keyboard accessibility focus indicator (`outline`) |
| `--border-accent-beam`| `2px` | Animated border highlight on active project cards |

### Hairline Sub-Pixel Rendering Rule:
To prevent fuzzy or inconsistent border rendering across High-DPI (Retina) displays, all $1\text{px}$ borders use `solid` styling with alpha-channel OKLCH tokens (e.g. `--color-border-subtle: oklch(0.24 0.020 260 / 0.65)`).
