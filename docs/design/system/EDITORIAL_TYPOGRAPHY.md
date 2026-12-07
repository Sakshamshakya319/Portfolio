# Editorial Typography Specification — Digital Journal

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/TYPOGRAPHY_SYSTEM.md](TYPOGRAPHY_SYSTEM.md)  

---

## 1. Editorial Vision: The Living Journal

The **Digital Journal** is the intellectual heartbeat of the Living Portfolio. It is where engineering architecture, creative technology insights, system design post-mortems, and creative philosophy are published.

Unlike throwaway blog posts or dense documentation dumps, the Digital Journal is designed as an **architectural publication**. The reading experience draws inspiration from fine book typography, the architectural monographs of El Croquis, and the pristine typography of classic Swiss design, executed digitally with high-performance CSS and variable font optical sizing.

---

## 2. The Core Reading Measure & Spatial Geometry

Comfortable long-form reading requires strict adherence to typographic ergonomics:

$$\text{Ideal Reading Measure: } 60 \text{ to } 75 \text{ characters per line (CPL)}$$

- **Container Constraint:** The editorial reading column max-width is pegged to `--container-editorial: 720px` (45rem).
- **Column Centering & Sidebar Offset:** On viewports $\ge 1280\text{px}$, the article column is offset with an asymmetrical, sticky left-hand Table of Contents and a right-hand Marginalia / Footnotes rail.
- **Line Height (Leading):** $1.70\text{em}$ ($27.2\text{px}$ for $16\text{px}$ base text; $30.6\text{px}$ for $18\text{px}$ large text). This provides generous vertical breathing space between serif ascenders and descenders.
- **Paragraph Spacing:** $1.5\text{rem}$ ($24\text{px}$) between paragraphs. Zero first-line paragraph indents when vertical paragraph separation is used.

---

## 3. Editorial Hierarchical Scale & Element Specifications

```mermaid
flowchart TD
    ArtTitle["Article Title (Newsreader / Space Grotesk)<br/>clamp(2.25rem, 1.8rem + 2.5vw, 3.5rem)<br/>Leading: 1.15 | Tracking: -0.025em"]
    SubDeck["Subtitle / Abstract Deck (Inter)<br/>1.25rem (20px) | Leading: 1.5 | Tracking: -0.01em"]
    MetaBar["Metadata Bar (JetBrains Mono)<br/>12px | Leading: 1.4 | Tracking: +0.08em uppercase"]
    DropCap["Drop Cap Initial (Newsreader Display)<br/>3 lines tall (~4.8rem) | Accent Color"]
    BodyP["Body Text (Newsreader Regular)<br/>18px | Leading: 1.70 | Opsz: 18"]
    BlockQuote["Pull Quote (Newsreader Italic)<br/>24px | Leading: 1.45 | Left 2px Border"]
    CodeBlk["Code Listing (JetBrains Mono)<br/>14px | Leading: 1.60 | Inset Surface"]

    ArtTitle --> SubDeck
    SubDeck --> MetaBar
    MetaBar --> DropCap
    DropCap --> BodyP
    BodyP --> BlockQuote
    BodyP --> CodeBlk
```

### 1. Article Title & Subtitle
- **Title:** `Newsreader` (or `Space Grotesk` in Terminal/Blueprint themes), semi-bold ($600$), size `clamp(2.25rem, 1.8rem + 2.5vw, 3.5rem)`. Letter-spacing `-0.025em`. Line-height $1.15$.
- **Subtitle / Abstract:** `Inter`, regular ($400$), size `1.25rem` ($20\text{px}$), line-height $1.5$, text color `--color-text-secondary`. Establishes thesis context before the primary reading flow begins.
- **Metadata Telemetry Bar:** `JetBrains Mono`, size `12px`, letter-spacing `+0.08em`, uppercase. Displays reading time (e.g. `READING_TIME: 8 MIN`), publication date (`PUBLISHED: 2026-11-25`), and architectural tag (`TAG: DISTRIBUTED_SYSTEMS`).

### 2. Drop Caps (Lead Paragraphs)
- **Drop Cap Initial Glyph:** `Newsreader`, regular ($400$), height equivalent to exactly $3$ lines of body text ($\approx 4.8\text{rem}$).
- **Alignment:** Float left, margin-right `0.75rem`, line-height `0.85`.
- **Color:** `--color-accent-primary` (or `--color-text-primary` in Focus theme).
- **CSS Implementation:**
  ```css
  .article-body > p:first-of-type::first-letter {
    font-family: var(--font-serif);
    float: left;
    font-size: 3.8em;
    line-height: 0.82;
    margin-right: 0.15em;
    margin-top: 0.05em;
    color: var(--color-accent-primary);
    font-variation-settings: 'opsz' 72;
  }
  ```

### 3. Headings Within the Article Body
- **Heading 2 (`<h2>`):** `Space Grotesk`, medium ($500$), size `1.75rem` ($28\text{px}$), line-height $1.25$, letter-spacing `-0.015em`. Top margin `3.0rem`, bottom margin `1.0rem`. Prefixed with subtle section glyph `§` or decimal chapter notation `01.0`.
- **Heading 3 (`<h3>`):** `Space Grotesk`, medium ($500$), size `1.375rem` ($22\text{px}$), line-height $1.35$, letter-spacing `-0.01em`. Top margin `2.25rem`, bottom margin `0.75rem`.
- **Heading 4 (`<h4>`):** `Inter`, semi-bold ($600$), size `1.0rem` ($16\text{px}$), line-height $1.4$, letter-spacing `0em`. Top margin `1.75rem`, bottom margin `0.5rem`.

### 4. Pull Quotes & Blockquotes
- **Pull Quote Text:** `Newsreader`, italic ($400$), size `1.5rem` ($24\text{px}$), line-height $1.45$, letter-spacing `-0.01em`.
- **Border Treatment:** Inset $2\text{px}$ solid border on the left (`--color-accent-primary`), padding-left `1.5rem`, margin `2.5rem 0`.
- **Attribution / Citation:** `Inter`, regular ($400$), size `13px`, text color `--color-text-tertiary`, top margin `0.5rem`, prefixed with em-dash `—`.

### 5. Inline Code & Code Blocks
- **Inline Code (`<code>`):** `JetBrains Mono`, size `0.875em`, padding `0.15em 0.35em`, background `--color-bg-sunken`, border `1px solid var(--color-border-subtle)`, border-radius `3px`.
- **Syntax Highlighted Code Block (`<pre>`):**
  - Font: `JetBrains Mono`, size `13.5px`, line-height `1.65`.
  - Background: `--color-bg-sunken` (deep slate in dark themes, crisp warm tinted gray in Canvas).
  - Border: `1px solid var(--color-border-subtle)`.
  - Header: Displays language identifier (e.g. `TYPESCRIPT`), file path, and a one-click copy button with visual checkmark feedback.
  - Line Numbers: Formatted with tabular numbers, right-aligned, text color `--color-text-muted`, not selectable on copy.

### 6. Footnotes & Marginalia
- **Superscript Reference:** `Inter`, bold ($700$), size `11px`, color `--color-accent-primary`, vertical-align `super`, smooth scroll anchor to footnote definition.
- **Footnote Text:** `Newsreader` or `Inter`, size `13px`, line-height $1.5$, text color `--color-text-secondary`.
- **Marginalia Position (Desktop $\ge 1440\text{px}$):** Floats into the right gutter ($240\text{px}$ column) directly adjacent to the referencing paragraph, eliminating context-switching to the bottom of the article.

---

## 4. Theme Adaptations for Editorial Reading

| Theme | Body Font Choice | Background Tone | Text Color | Accent Detail |
| :--- | :--- | :--- | :--- | :--- |
| **Obsidian** | `Newsreader` (Lightness 0.90) | `#070709` (Void Slate) | `#e2e8f0` (Cold Silver) | `#6366f1` (Electric Indigo) |
| **Canvas** | `Newsreader` (Lightness 0.15) | `#FBF9F5` (Warm Ivory) | `#141312` (Dense Ink) | `#a73a00` (Terracotta) |
| **Terminal** | `JetBrains Mono` (Lightness 0.85) | `#000000` (Pitch Black) | `#e5e5e5` (Phosphor White) | `#f59e0b` (Amber / Green) |
| **Blueprint**| `Inter` / `Space Grotesk` | `#0A1120` (Drafting Navy) | `#e0f2fe` (Ice Blue) | `#06B6D4` (Precision Cyan) |
| **Focus** | `Inter` / `Newsreader` (High Contrast)| `#09090B` / `#FFFFFF` | `#FAFAFA` / `#09090B` | `#FFFFFF` / `#000000` |

> In the **Terminal** theme, the editorial body switches automatically from serif `Newsreader` to monospace `JetBrains Mono` to preserve the immersive hacker/diagnostic computer terminal aesthetic.
