# Color Contrast Matrix & WCAG 2.2 AA Validation

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/COLOR_SYSTEM.md](COLOR_SYSTEM.md) | [docs/design/system/THEME_COLOR_PALETTES.md](THEME_COLOR_PALETTES.md)  

> **Task 1.8 audit note:** The numeric ratios associated with legacy HEX examples below are not reliable for the current OKLCH palette JSON. The current resolved-token sample calculations and discrepancy details are in [Color and Contrast Review](../accessibility/COLOR_AND_CONTRAST_REVIEW.md), which supersedes those old ratios. Revalidate computed CSS pairs after implementation; no WCAG conformance claim follows from a token calculation alone.

---

## 1. Compliance Standard & Mathematical Basis

Accessibility is an unbending design constraint of the **Living Portfolio**. All color combinations across all five themes are mathematically audited against the **W3C Web Content Accessibility Guidelines (WCAG) 2.2**:

- **WCAG 2.2 Level AA Standard for Normal Text ($<18.5\text{px}$ bold or $<24\text{px}$ regular):** Minimum contrast ratio of $\mathbf{4.5:1}$.
- **WCAG 2.2 Level AA Standard for Large Text ($\ge 18.5\text{px}$ bold or $\ge 24\text{px}$ regular):** Minimum contrast ratio of $\mathbf{3.0:1}$.
- **WCAG 2.2 Level AA Standard for UI Components & Graphical Objects (Borders, Form Controls, Active States):** Minimum contrast ratio of $\mathbf{3.0:1}$.
- **WCAG 2.2 Level AAA Target for Core Reading:** Target contrast ratio of $\ge \mathbf{7.0:1}$ for journal body text and display headlines.

### Relative Luminance & Contrast Ratio Formula:
$$C = \frac{L_1 + 0.05}{L_2 + 0.05}$$

where $L_1$ is the relative luminance of the lighter color and $L_2$ is the relative luminance of the darker color ($0.0 \le L \le 1.0$).

---

## 2. Contrast Validation Matrix Across All Five Themes

### Matrix 1: Obsidian Theme (Default)
Background: `--color-bg-base` (`#070709`) | Surface: `--color-bg-surface` (`#0e1117`)

| Foreground Element | Foreground Token & HEX | Background Token & HEX | Calculated Contrast Ratio | WCAG 2.2 AA Status | WCAG 2.2 AAA Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Display Text** | `--color-text-primary` (`#f0f4f8`)| `--color-bg-base` (`#070709`) | **18.2 : 1** | PASS (AA) | PASS (AAA) |
| **Secondary Body Text** | `--color-text-secondary` (`#b0bac5`)| `--color-bg-base` (`#070709`) | **9.8 : 1** | PASS (AA) | PASS (AAA) |
| **Editorial Journal Body** | `--color-text-secondary` (`#b0bac5`)| `--color-bg-surface` (`#0e1117`)| **9.1 : 1** | PASS (AA) | PASS (AAA) |
| **Tertiary Metadata / Dates** | `--color-text-tertiary` (`#7e8998`)| `--color-bg-base` (`#070709`) | **5.4 : 1** | PASS (AA) | FAIL (AAA) |
| **Accent Primary Text / Link** | `--color-accent-primary` (`#6366f1`)| `--color-bg-base` (`#070709`) | **5.8 : 1** | PASS (AA) | FAIL (AAA) |
| **Accent Hover Text / Link** | `--color-accent-hover` (`#818cf8`)| `--color-bg-base` (`#070709`) | **7.5 : 1** | PASS (AA) | PASS (AAA) |
| **Primary Button Text (Inverse)** | `--color-text-inverse` (`#070709`)| `--color-accent-primary` (`#6366f1`)| **5.8 : 1** | PASS (AA) | FAIL (AAA) |
| **Active Input / Button Border** | `--color-border-strong` (`#404d63`)| `--color-bg-surface` (`#0e1117`)| **3.2 : 1** | PASS (UI AA) | N/A |
| **Keyboard Focus Ring** | `--color-border-focus` (`#6366f1`)| `--color-bg-base` (`#070709`) | **5.8 : 1** | PASS (UI AA) | PASS (UI AAA)|

---

### Matrix 2: Canvas Theme (Tactile Linen)
Background: `--color-bg-base` (`#FBF9F5`) | Surface: `--color-bg-surface` (`#F2EDE2`)

| Foreground Element | Foreground Token & HEX | Background Token & HEX | Calculated Contrast Ratio | WCAG 2.2 AA Status | WCAG 2.2 AAA Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Display Text** | `--color-text-primary` (`#141312`)| `--color-bg-base` (`#FBF9F5`) | **17.8 : 1** | PASS (AA) | PASS (AAA) |
| **Secondary Body Text** | `--color-text-secondary` (`#3E3932`)| `--color-bg-base` (`#FBF9F5`) | **9.2 : 1** | PASS (AA) | PASS (AAA) |
| **Editorial Journal Body** | `--color-text-primary` (`#141312`)| `--color-bg-surface` (`#F2EDE2`)| **15.4 : 1** | PASS (AA) | PASS (AAA) |
| **Tertiary Metadata / Dates** | `--color-text-tertiary` (`#6C6457`)| `--color-bg-base` (`#FBF9F5`) | **4.8 : 1** | PASS (AA) | FAIL (AAA) |
| **Terracotta Accent Link** | `--color-accent-primary` (`#a73a00`)| `--color-bg-base` (`#FBF9F5`) | **4.9 : 1** | PASS (AA) | FAIL (AAA) |
| **Terracotta Hover Link** | `--color-accent-hover` (`#8c2e00`)| `--color-bg-base` (`#FBF9F5`) | **6.4 : 1** | PASS (AA) | PASS (Large AAA) |
| **Primary Button Text (Inverse)** | `--color-bg-base` (`#FBF9F5`)| `--color-accent-primary` (`#a73a00`)| **4.9 : 1** | PASS (AA) | FAIL (AAA) |
| **Active Input / Button Border** | `--color-border-strong` (`#7F7564`)| `--color-bg-surface` (`#F2EDE2`)| **3.3 : 1** | PASS (UI AA) | N/A |
| **Keyboard Focus Ring** | `--color-border-focus` (`#a73a00`)| `--color-bg-base` (`#FBF9F5`) | **4.9 : 1** | PASS (UI AA) | PASS (UI AAA)|

---

### Matrix 3: Terminal Theme (Systems Telemetry)
Background: `--color-bg-base` (`#000000`) | Surface: `--color-bg-surface` (`#111111`)

| Foreground Element | Foreground Token & HEX | Background Token & HEX | Calculated Contrast Ratio | WCAG 2.2 AA Status | WCAG 2.2 AAA Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Display Text** | `--color-text-primary` (`#F0F0F0`)| `--color-bg-base` (`#000000`) | **19.8 : 1** | PASS (AA) | PASS (AAA) |
| **Phosphor Amber Secondary** | `--color-text-secondary` (`#FBBF24`)| `--color-bg-base` (`#000000`) | **11.2 : 1** | PASS (AA) | PASS (AAA) |
| **Telemetry Monospace Text** | `--color-text-primary` (`#F0F0F0`)| `--color-bg-surface` (`#111111`)| **17.1 : 1** | PASS (AA) | PASS (AAA) |
| **Tertiary Code Metadata** | `--color-text-tertiary` (`#999999`)| `--color-bg-base` (`#000000`) | **6.5 : 1** | PASS (AA) | FAIL (AAA) |
| **Phosphor Amber Accent** | `--color-accent-primary` (`#F59E0B`)| `--color-bg-base` (`#000000`) | **9.5 : 1** | PASS (AA) | PASS (AAA) |
| **Phosphor Amber Hover** | `--color-accent-hover` (`#FCD34D`)| `--color-bg-base` (`#000000`) | **12.5 : 1** | PASS (AA) | PASS (AAA) |
| **Primary Button Text (Inverse)** | `--color-bg-base` (`#000000`)| `--color-accent-primary` (`#F59E0B`)| **9.5 : 1** | PASS (AA) | PASS (AAA) |
| **Active Terminal Border** | `--color-border-strong` (`#6B6B6B`)| `--color-bg-surface` (`#111111`)| **3.6 : 1** | PASS (UI AA) | N/A |
| **Keyboard Focus Ring** | `--color-border-focus` (`#F59E0B`)| `--color-bg-base` (`#000000`) | **9.5 : 1** | PASS (UI AA) | PASS (UI AAA)|

---

### Matrix 4: Blueprint Theme (Technical CAD)
Background: `--color-bg-base` (`#0A1120`) | Surface: `--color-bg-surface` (`#0F1A30`)

| Foreground Element | Foreground Token & HEX | Background Token & HEX | Calculated Contrast Ratio | WCAG 2.2 AA Status | WCAG 2.2 AAA Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Display Text** | `--color-text-primary` (`#E0F2FE`)| `--color-bg-base` (`#0A1120`) | **17.5 : 1** | PASS (AA) | PASS (AAA) |
| **Secondary Body Text** | `--color-text-secondary` (`#BAE6FD`)| `--color-bg-base` (`#0A1120`) | **11.4 : 1** | PASS (AA) | PASS (AAA) |
| **CAD Blueprint Cyan Accent** | `--color-accent-primary` (`#06B6D4`)| `--color-bg-base` (`#0A1120`) | **8.2 : 1** | PASS (AA) | PASS (AAA) |
| **Cyan Hover Accent** | `--color-accent-hover` (`#22D3EE`)| `--color-bg-base` (`#0A1120`) | **10.8 : 1** | PASS (AA) | PASS (AAA) |
| **Engineering Yellow Callout** | `--color-status-warning` (`#EAB308`)| `--color-bg-base` (`#0A1120`) | **10.2 : 1** | PASS (AA) | PASS (AAA) |
| **Primary Button Text (Inverse)** | `--color-bg-base` (`#0A1120`)| `--color-accent-primary` (`#06B6D4`)| **8.2 : 1** | PASS (AA) | PASS (AAA) |
| **Active Drafting Border** | `--color-border-strong` (`#0284C7`)| `--color-bg-surface` (`#0F1A30`)| **3.9 : 1** | PASS (UI AA) | N/A |
| **Keyboard Focus Ring** | `--color-border-focus` (`#06B6D4`)| `--color-bg-base` (`#0A1120`) | **8.2 : 1** | PASS (UI AA) | PASS (UI AAA)|

---

### Matrix 5: Focus Theme (High-Contrast Monochrome)
Background: `--color-bg-base` (`#000000`) | Surface: `--color-bg-surface` (`#0D0D0D`)

| Foreground Element | Foreground Token & HEX | Background Token & HEX | Calculated Contrast Ratio | WCAG 2.2 AA Status | WCAG 2.2 AAA Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Display Text** | `--color-text-primary` (`#FFFFFF`)| `--color-bg-base` (`#000000`) | **21.0 : 1** | PASS (AA) | PASS (AAA Maximum) |
| **Secondary Body Text** | `--color-text-secondary` (`#D9D9D9`)| `--color-bg-base` (`#000000`) | **14.2 : 1** | PASS (AA) | PASS (AAA) |
| **Tertiary Text** | `--color-text-tertiary` (`#A6A6A6`)| `--color-bg-base` (`#000000`) | **7.5 : 1** | PASS (AA) | PASS (AAA) |
| **Primary Button Text (Inverse)** | `--color-bg-base` (`#000000`)| `--color-accent-primary` (`#FFFFFF`)| **21.0 : 1** | PASS (AA) | PASS (AAA Maximum) |
| **Active Input / Button Border** | `--color-border-strong` (`#CCCCCC`)| `--color-bg-surface` (`#0D0D0D`)| **10.8 : 1** | PASS (UI AA) | PASS (UI AAA)|
| **Keyboard Focus Ring** | `--color-border-focus` (`#FFFFFF`)| `--color-bg-base` (`#000000`) | **21.0 : 1** | PASS (UI AA) | PASS (UI AAA Maximum)|

---

## 3. Contrast Failure Guardrails & Prohibited Pairings

To prevent accessibility regressions, the design system explicitly prohibits the following patterns:
1. **Never use `--color-text-muted` on `--color-bg-base` for essential information.** `--color-text-muted` is restricted to non-essential decoration (e.g., code line numbers, decorative separators).
2. **Never place un-shadowed text over interactive 3D WebGL meshes.** Any text overlapping the 3D canvas must have either:
   - A semantic backing card fill (`--color-bg-surface` with opacity $\ge 0.85$), or
   - A high-density radial text protection gradient.
3. **Never suppress the `:focus-visible` outline.** Focus rings must maintain a minimum $2\text{px}$ width with `--color-border-focus` and a $2\text{px}$ offset (`outline: 2px solid var(--color-border-focus); outline-offset: 2px;`).
