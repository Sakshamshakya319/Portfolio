# Spacing & Layout System Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  

---

## 1. The 4px Mathematical Baseline Grid

All spatial dimensions, element paddings, margins, gutters, component heights, and stack gaps in the **Living Portfolio** are governed by a strict **4px mathematical baseline grid**.

$$\text{All Spacing } S = 4n \text{ pixels, where } n \in \mathbb{N}$$

This strict discipline eliminates visual misalignment, creates subconscious visual rhythm, and guarantees seamless modular alignment between UI controls, cards, and editorial text baselines.

---

## 2. Spacing Token Scale (Layer 1 & Layer 2)

| Token Name | Pixel Value | Rem Equivalent | Primary Spatial Purpose |
| :--- | :--- | :--- | :--- |
| `--space-0` | `0px` | `0rem` | Reset / inline flush |
| `--space-0-5` | `2px` | `0.125rem` | Micro hairline offset, badge inner padding |
| `--space-1` | `4px` | `0.25rem` | Minimal icon gap, tag vertical padding |
| `--space-2` | `8px` | `0.5rem` | Compact button vertical padding, form input inner gap |
| `--space-3` | `12px` | `0.75rem` | Button horizontal padding (sm), card micro padding |
| `--space-4` | `16px` | `1.0rem` | Standard UI margin, button horizontal padding (md), input padding |
| `--space-5` | `20px` | `1.25rem` | Card internal padding (mobile), list item gap |
| `--space-6` | `24px` | `1.5rem` | Card internal padding (desktop), paragraph vertical rhythm |
| `--space-8` | `32px` | `2.0rem` | Section heading bottom margin, container grid gap |
| `--space-10` | `40px` | `2.5rem` | Sub-section vertical stack gap |
| `--space-12` | `48px` | `3.0rem` | Major card header spacing, mobile section separation |
| `--space-16` | `64px` | `4.0rem` | Standard section vertical padding (mobile) |
| `--space-20` | `80px` | `5.0rem` | Chapter transition vertical padding (tablet) |
| `--space-24` | `96px` | `6.0rem` | Standard chapter vertical padding (desktop) |
| `--space-32` | `128px`| `8.0rem` | Cinematic hero vertical padding (desktop) |

---

## 3. Layout Container Max-Widths

The design system establishes five purpose-built container max-widths to serve different architectural and content archetypes:

```mermaid
flowchart TD
    subgraph Containers["Purpose-Built Container Architecture"]
        C_Cinematic["--container-cinematic: 1600px<br/>(Hero Showcase, WebGL Spatial Canvas, Horizon Project Gallery)"]
        C_CMS["--container-cms: 1400px<br/>(Private CMS Dashboard, Data Tables, Analytical Grids)"]
        C_Standard["--container-standard: 1200px<br/>(Developer Lab Sandbox, Timeline, Contact Form)"]
        C_CaseStudy["--container-case-study: 1000px<br/>(Engineering Architecture Deep Dives, Systems Diagrams)"]
        C_Editorial["--container-editorial: 720px<br/>(Digital Journal Essay Reading Measure, 65ch optimal CPL)"]
    end
```

| Container Token | Max-Width | Usage Context & Content Archetype |
| :--- | :--- | :--- |
| `--container-cinematic` | `1600px` (100rem) | Hero Viewport, WebGL 3D lattice canvas overlay, wide horizontal gallery |
| `--container-cms` | `1400px` (87.5rem) | CMS Admin layout, data management tables, multi-column analytics |
| `--container-standard` | `1200px` (75rem) | Default website sections: Project grid, Lab cards, Timeline, Footer |
| `--container-case-study`| `1000px` (62.5rem) | Interactive project case studies, high-resolution architecture diagrams |
| `--container-editorial` | `720px` (45rem) | Digital Journal long-form articles, essays, reading focus column |

---

## 4. Responsive Breakpoints & Viewport Grid Architecture

The system uses five responsive breakpoints aligned with modern device viewports:

| Breakpoint Name | Media Query | Max Container Padding | Page Gutter (`--gutter-page`) | Grid Columns |
| :--- | :--- | :--- | :--- | :--- |
| `sm` | `@media (min-width: 640px)` | `$100\%$` | `16px` (`--space-4`) | 4-column |
| `md` | `@media (min-width: 768px)` | `$100\%$` | `24px` (`--space-6`) | 8-column |
| `lg` | `@media (min-width: 1024px)`| `$1024\text{px}$` | `32px` (`--space-8`) | 12-column |
| `xl` | `@media (min-width: 1280px)`| `$1280\text{px}$` | `48px` (`--space-12`)| 12-column |
| `2xl` | `@media (min-width: 1536px)`| `$1536\text{px}$` | `64px` (`--space-16`)| 12-column |

### Fluid Page Gutter Formula:
$$\text{--gutter-page} = \text{clamp}(1.0\text{rem}, 0.5\text{rem} + 2.5vw, 4.0\text{rem})$$

---

## 5. Vertical Rhythm & Section Stacking

Vertical stacking between sections follows a harmonic logarithmic cadence:
- **Chapter Stacking:** Section headers and major homepage chapters are separated by `--space-24` ($96\text{px}$) on desktop and `--space-16` ($64\text{px}$) on mobile.
- **Component Stacking:** Cards, form elements, and timeline entries stack with `--space-6` ($24\text{px}$) to `--space-8` ($32\text{px}$) gaps.
- **Micro Stacking:** Headings to paragraphs stack with `--space-3` ($12\text{px}$) to `--space-4` ($16\text{px}$).
