# Typography Exploration & Font Pairing Architecture — Living Portfolio

> **Status:** Conceptual Typography Research & Open Font Shortlist  
> **Brand Identity:** Always Building  
> **Licensing Requirement:** 100% Self-Hostable, Open-Source (SIL OFL / Apache 2.0)  
> **Related Document:** [Theme Moodboards](./THEME_MOODBOARDS.md)

---

## 1. Typographic Strategy: The Tripartite System

To support five distinct experience themes and balance human editorial warmth with architectural precision, the portfolio establishes a **tripartite font pairing architecture**:

```mermaid
flowchart TD
    TypeSystem["Tripartite Typography Engine"]
    TypeSystem --> Sans["1. Structural Sans-Serif<br>(UI, Navigation, Primary Headlines)"]
    TypeSystem --> Serif["2. Literary Editorial Serif<br>(Journal Titles, Pull Quotes, Essays)"]
    TypeSystem --> Mono["3. Precision Monospaced<br>(Code, Telemetry, Dates, Coordinates)"]
    
    Sans --> S_Use["Obsidian, Blueprint, Focus Themes"]
    Serif --> SE_Use["Canvas Editorial Theme"]
    Mono --> M_Use["Terminal Theme & System Telemetry"]
```

---

## 2. Verified Open-Source Font Shortlist

All recommended typefaces are verified open-source, commercially viable, and optimized for self-hosting via `public/fonts/` (eliminating external Google Fonts network calls and cookie tracking):

### 2.1. Structural Sans-Serif Families

| Family | Designer / Foundry | License | Distinctive Characteristics | Ideal Usage in Living Portfolio |
| :--- | :--- | :--- | :--- | :--- |
| **Space Grotesk** | Florian Karsten | SIL Open Font License (OFL) | Quirky, mechanical geometric grotesk with flared ink traps and technical personality. | Primary display headlines in Obsidian & Blueprint themes. |
| **Inter** | Rasmus Andersson | SIL OFL | The gold standard of screen legibility; tall x-height, neutral geometric forms, tabular figures. | Base UI body copy, navigation links, and Focus theme. |
| **Sora** | Barnbrook | SIL OFL | Clean modern geometric sans engineered for high-density screen display with subtle rounded joins. | Alternative modern headline option for Obsidian. |
| **Geist Sans** | Vercel | SIL OFL | Ultra-clean Swiss grotesk designed specifically for developer tooling and high-density interfaces. | Clean technical headlines and card titles. |

### 2.2. Literary Editorial Serif Families

| Family | Designer / Foundry | License | Distinctive Characteristics | Ideal Usage in Living Portfolio |
| :--- | :--- | :--- | :--- | :--- |
| **Newsreader** | Production Type | SIL OFL | Contemporary variable serif designed specifically for continuous long-form digital reading. | Long-form article body and headlines in Canvas theme. |
| **Fraunces** | Undercase Type | SIL OFL | Variable "wonky" Oldstyle serif with exaggerated optical sizes and lush editorial curves. | Expressive display headings and chapter titles in Canvas. |
| **Playfair Display** | Claus Eggers Sørensen | SIL OFL | High-contrast transitional serif with classical European proportions and sharp serifs. | Alternative editorial display headline typeface. |

### 2.3. Precision Monospaced Families

| Family | Designer / Foundry | License | Distinctive Characteristics | Ideal Usage in Living Portfolio |
| :--- | :--- | :--- | :--- | :--- |
| **JetBrains Mono** | JetBrains | Apache 2.0 | Increased x-height, distinct letter shapes, tailored programming ligatures. | Code syntax blocks, Terminal theme, and telemetry badges. |
| **Geist Mono** | Vercel | SIL OFL | Crisp, modern monospaced typeface matching Geist Sans; flawless tabular alignment. | Micro-labels, dates, coordinate stamps, and table data. |
| **Space Mono** | Colophon Foundry | SIL OFL | Retro-futuristic, geometric monospaced type with eccentric diagonal terminals. | Alternative accent font for Terminal and Blueprint themes. |

---

## 3. Typographic Hierarchy & Fluid Scaling Strategy

Typography scales fluidly using CSS modern `clamp()` functions, ensuring optical harmony across mobile (`390px`) and ultra-wide (`1920px`) displays:

```css
:root {
  /* Fluid Typography Scale (1.250 Major Third Curve) */
  --font-size-display: clamp(2.5rem, 6vw + 1rem, 5.5rem);      /* 40px -> 88px */
  --font-size-h1:      clamp(2.0rem, 4vw + 0.8rem, 3.75rem);   /* 32px -> 60px */
  --font-size-h2:      clamp(1.5rem, 2.5vw + 0.5rem, 2.5rem);  /* 24px -> 40px */
  --font-size-h3:      clamp(1.25rem, 1.5vw + 0.4rem, 1.75rem);/* 20px -> 28px */
  --font-size-body-lg: clamp(1.125rem, 0.5vw + 1rem, 1.25rem); /* 18px -> 20px */
  --font-size-body-md: 1rem;                                   /* 16px */
  --font-size-body-sm: 0.875rem;                               /* 14px */
  --font-size-caption: 0.75rem;                                /* 12px */
  --font-size-telemetry: 0.6875rem;                            /* 11px */
}
```

---

## 4. Optical Sizing & Accessibility Standards

1. **High-Contrast Legibility:** Body copy maintains a strict **4.5:1** contrast ratio against backgrounds across all 5 themes. Large display titles maintain a minimum of **3:1**.
2. **Line Length & Ergonomics:** Long-form article text in the Digital Journal is capped at **65–75 characters per line** (`max-w-prose` / ~680px) with generous line heights (`1.7em` to `1.8em`) to reduce eye strain.
3. **Tabular Numerals for Telemetry:** Monospaced figures (`font-variant-numeric: tabular-nums`) are enforced across all performance metrics, timestamps, and line numbers to prevent layout jitter during dynamic updates.

---

## 5. Related Research Documents

- [Theme Moodboards](./THEME_MOODBOARDS.md)
- [Homepage Composition](./HOMEPAGE_COMPOSITION.md)
- [Technical Feasibility](./TECHNICAL_FEASIBILITY.md)
