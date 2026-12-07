# Typography System Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  
> **Licensing & Loading:** [docs/design/system/FONT_LICENSES_AND_LOADING.md](FONT_LICENSES_AND_LOADING.md)  

---

## 1. Typographic Strategy & Identity

Typography is the most definitive expressive element of the **Living Portfolio**. The typography system is architected around a rigorous **Tripartite Font System** (plus code monospace), uniting technical geometry, neutral optical ergonomics, and humanistic literary warmth.

### The Four Font Families

```
+---------------------------------------------------------------------------------+
|  1. DISPLAY & CHAPTER BRANDING: Space Grotesk                                   |
|  Geometric, technical, architectural, structural authority                      |
|  Usage: Site Logo, Hero Statement, Chapter Markers, Section Big Numbers        |
+---------------------------------------------------------------------------------+

+---------------------------------------------------------------------------------+
|  2. INTERFACE & GENERAL BODY: Inter                                             |
|  Neutral, highly legible, screen-optimized optical clarity                      |
|  Usage: Navigation, Menus, Buttons, Form Inputs, Tooltips, CMS Dashboard        |
+---------------------------------------------------------------------------------+

+---------------------------------------------------------------------------------+
|  3. EDITORIAL & ESSAY READING: Newsreader                                       |
|  Literary, warm, human-crafted editorial gravitas, optical variable sizing      |
|  Usage: Digital Journal Body, Article Headlines, Case Study Narratives          |
+---------------------------------------------------------------------------------+

+---------------------------------------------------------------------------------+
|  4. CODE, TELEMETRY & LAB: JetBrains Mono                                      |
|  Engineered code clarity, typographic ligatures, diagnostic density             |
|  Usage: Code Blocks, Terminal Theme, WebGL Coordinates, Performance Telemetry   |
+---------------------------------------------------------------------------------+
```

---

## 2. Font Family Token Definitions

| Semantic Token | Primary Font Family | Fallback Stack | Classification | License |
| :--- | :--- | :--- | :--- | :--- |
| `--font-display` | `'Space Grotesk'` | `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif` | Geometric Grotesque Sans | SIL OFL 1.1 |
| `--font-sans` | `'Inter'` | `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | Optical Neo-Grotesque | SIL OFL 1.1 |
| `--font-serif` | `'Newsreader'` | `'Georgia', 'Cambria', 'Times New Roman', serif` | Optical Transitional Serif | SIL OFL 1.1 |
| `--font-mono` | `'JetBrains Mono'` | `'SF Mono', 'Fira Code', 'Cascadia Code', monospace` | Monospaced Programmer Font | Apache 2.0 |

---

## 3. Responsive Fluid Typography Scale (`clamp()`)

> **Task 1.8 audit note:** Direct calculation at the documented 390px viewport shows that the Hero, Display 1, and Display 2 preferred expressions resolve above their listed minima (47.54px, 38.49px, and 31.78px respectively, assuming a 16px root). Candidate corrected expressions and the endpoint methodology are documented in [Responsive Typography](../responsive/RESPONSIVE_TYPOGRAPHY.md). The current token values are not silently changed by this note; verify wrapping, localization, font metrics, and zoom before adoption.

To eliminate jarring viewport breakpoint hops and guarantee fluid typographic harmony from compact smartphones ($390\text{px}$) to ultra-wide displays ($1920\text{px}$+), the typography scale is computed using CSS mathematical `clamp()` functions based on the viewport width ($vw$).

### Formula Standard:
$$\text{clamp}(V_{\text{min}}, \quad V_{\text{pref\_base}} + S \cdot vw, \quad V_{\text{max}})$$

| Scale Token | Min Size (390px) | Max Size (1920px) | CSS `clamp()` Definition | Default Line-Height | Default Letter-Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--type-size-hero` | `44px` (2.75rem) | `88px` (5.5rem) | `clamp(2.75rem, 1.85rem + 4.6vw, 5.5rem)` | `1.05` | `-0.035em` |
| `--type-size-display-1` | `36px` (2.25rem) | `64px` (4.0rem) | `clamp(2.25rem, 1.65rem + 3.1vw, 4.0rem)` | `1.10` | `-0.030em` |
| `--type-size-display-2` | `30px` (1.875rem)| `48px` (3.0rem) | `clamp(1.875rem, 1.45rem + 2.2vw, 3.0rem)` | `1.15` | `-0.025em` |
| `--type-size-3xl` | `24px` (1.5rem) | `36px` (2.25rem)| `clamp(1.5rem, 1.25rem + 1.3vw, 2.25rem)` | `1.20` | `-0.020em` |
| `--type-size-2xl` | `20px` (1.25rem) | `28px` (1.75rem)| `clamp(1.25rem, 1.1rem + 0.8vw, 1.75rem)` | `1.25` | `-0.015em` |
| `--type-size-xl` | `18px` (1.125rem)| `22px` (1.375rem)| `clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem)`| `1.35` | `-0.010em` |
| `--type-size-lg` | `16px` (1.0rem) | `18px` (1.125rem)| `clamp(1.0rem, 0.96rem + 0.2vw, 1.125rem)` | `1.45` | `-0.005em` |
| `--type-size-base` | `15px` (0.9375rem)| `16px` (1.0rem) | `clamp(0.9375rem, 0.92rem + 0.1vw, 1.0rem)` | `1.60` | `0em` |
| `--type-size-sm` | `13px` (0.8125rem)| `14px` (0.875rem)| `clamp(0.8125rem, 0.79rem + 0.1vw, 0.875rem)`| `1.50` | `+0.005em` |
| `--type-size-xs` | `11px` (0.6875rem)| `12px` (0.75rem) | `clamp(0.6875rem, 0.67rem + 0.08vw, 0.75rem)`| `1.40` | `+0.015em` |
| `--type-size-telemetry`| `10px` (0.625rem)| `11px` (0.6875rem)| `clamp(0.625rem, 0.61rem + 0.05vw, 0.6875rem)`| `1.30` | `+0.050em` |

---

## 4. Semantic Typographic Hierarchy & Roles

To ensure visual consistency, the design system defines semantic role tokens that bind font family, size clamp, weight, line-height, and letter-spacing together:

```css
/* Display & Hero Statements */
--font-role-hero: {
  font-family: var(--font-display);
  font-size: var(--type-size-hero);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

/* Chapter Heading (e.g. Chapter 01: The Living Lattice) */
--font-role-chapter-heading: {
  font-family: var(--font-display);
  font-size: var(--type-size-display-1);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.025em;
}

/* Chapter Micro-Label (e.g. "01 / ARCHITECTURE") */
--font-role-chapter-tag: {
  font-family: var(--font-mono);
  font-size: var(--type-size-xs);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

/* UI Section Title */
--font-role-section-title: {
  font-family: var(--font-sans);
  font-size: var(--type-size-2xl);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.015em;
}

/* Journal Long-Form Essay Body */
--font-role-journal-body: {
  font-family: var(--font-serif);
  font-size: var(--type-size-lg);
  font-weight: 400;
  line-height: 1.70;
  letter-spacing: -0.003em;
}

/* Interface Body (Cards, Descriptions, Dialogs) */
--font-role-ui-body: {
  font-family: var(--font-sans);
  font-size: var(--type-size-base);
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: 0em;
}

/* Code Snippet & Diagnostic Telemetry */
--font-role-code: {
  font-family: var(--font-mono);
  font-size: var(--type-size-sm);
  font-weight: 400;
  line-height: 1.60;
  letter-spacing: 0em;
}
```

---

## 5. Viewport Breakpoint Typography Adaptation

| Viewport Category | Viewport Width Range | Hero Size | Body Size | Reading Max-Measure | Primary Navigation Scale |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile Compact** | $390\text{px} - 639\text{px}$ | $44\text{px}$ | $15\text{px}$ | $100\%$ ($16\text{px}$ padding) | $15\text{px}$ (Drawer) |
| **Tablet / Foldable** | $640\text{px} - 1023\text{px}$| $56\text{px}$ | $16\text{px}$ | $580\text{px}$ | $14\text{px}$ (Bar) |
| **Desktop Standard** | $1024\text{px} - 1439\text{px}$| $72\text{px}$ | $16\text{px}$ | $680\text{px}$ | $14\text{px}$ (Bar) |
| **Cinematic / 4K** | $1440\text{px} - 2560\text{px}$| $88\text{px}$ | $18\text{px}$ | $720\text{px}$ | $15\text{px}$ (Bar) |

---

## 6. Optical Sizing & Variable Font Configurations

- **Newsreader Optical Sizing:** Newsreader includes the `opsz` variable axis. 
  - For small footnotes ($<14\text{px}$): `font-optical-sizing: auto; font-variation-settings: 'opsz' 12;` (enhanced x-height, thicker serifs).
  - For editorial body ($16\text{px} - 20\text{px}$): `font-variation-settings: 'opsz' 18;`.
  - For editorial titles ($>28\text{px}$): `font-variation-settings: 'opsz' 72;` (delicate hairline serifs, high contrast).
- **Inter Font Metrics:** Uses `font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'` for optimal lowercase numerals and distinct glyph disambiguation (`l` vs `1` vs `I`).
- **JetBrains Mono Ligatures:** Enabled for code blocks (`font-variant-ligatures: normal;`), but explicitly disabled in telemetry, numeric tables, and coordinate meters (`font-variant-ligatures: none; font-variant-numeric: tabular-nums;`).
