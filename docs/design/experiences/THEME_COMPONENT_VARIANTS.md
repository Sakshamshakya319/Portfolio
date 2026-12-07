# Theme Component Variants Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/EXPERIENCE_ARCHITECTURE.md](EXPERIENCE_ARCHITECTURE.md)  
> **Component Contracts:** [docs/design/system/COMPONENT_DESIGN_CONTRACTS.md](../system/COMPONENT_DESIGN_CONTRACTS.md)  

---

## 1. Component Variation Philosophy

To maintain lean bundle sizes, avoid code duplication, and ensure accessibility parity, the Living Portfolio rejects creating five completely separate component trees for each theme.

Instead, components are architected across **Three Disciplined Variation Levels**:

```
+-----------------------------------------------------------------------------------+
|  LEVEL 1: TOKEN VARIATION (Shared Markup + Shared Stylesheet)                     |
|  Identical DOM structure, classes, and logic. Visual variation is driven 100% by  |
|  cascading CSS custom properties (--color-bg-surface, --radius-button, etc.)     |
|  Components: Buttons, Form Inputs, Badges, Icons, Dividers, Telemetry Chips      |
+-----------------------------------------------------------------------------------+
                                          |
                                          v
+-----------------------------------------------------------------------------------+
|  LEVEL 2: PRESENTATION VARIATION (Shared Component Logic + Theme Prop Variant)    |
|  Shared data contracts and interactive state, but presentation mode switches via  |
|  declarative variant props (e.g., variant="compact" | "editorial" | "terminal")   |
|  Components: Navigation Header, Project Cards, Journal Article Cards, Code Blocks |
+-----------------------------------------------------------------------------------+
                                          |
                                          v
+-----------------------------------------------------------------------------------+
|  LEVEL 3: COMPOSITION VARIATION (Distinct Structural Layouts)                     |
|  Restricted to high-impact architectural moments where layout geometry itself is  |
|  fundamentally distinct. Driven by React Server Components or layout switches.   |
|  Components: Homepage Hero Showcase, Case Study Explanations, Lab Canvas Stage   |
+-----------------------------------------------------------------------------------+
```

---

## 2. Component Variant Matrix Across Core UI Components

| Component | Variation Level | Obsidian Variant | Canvas Variant | Terminal Variant | Blueprint Variant | Focus Variant |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Navigation Header** | **Level 2** | Floating pill with frosted glass (`blur(12px)`) | Formal editorial top bar with paper divider | Monospace command dock with status LED | Technical drafting header with coordinate tags | Clean minimalist linear rule |
| **Primary Button** | **Level 1** | Electric violet fill, 4px radius, subtle scale | Terracotta fill, 2px radius, flat press | Amber border outline, 0px radius, cursor prompt | Drafting cyan outline, 0px radius, CAD marker | Pure white/black high-contrast block |
| **Project Card** | **Level 2** | Spatial dark card, subtle glow beam, 6px radius | Print-style bookplate card, warm ivory backing | Monospace terminal window, ASCII border headers | CAD schematic block with coordinate dimensions | Clean minimalist list card with high-density stats |
| **Journal Article Card**| **Level 2** | Dark editorial card with metadata chips | Classic literary headline with drop cap preview | Code commit log style article summary | System engineering report style card | High-contrast black/white article entry |
| **Syntax Code Block** | **Level 2** | Deep slate sunken well, modern copy pill | Warm paper sunken well, minimal line numbers | Pure black terminal console, ASCII prompt | Inset drafting blueprint panel with line rules | Clean high-contrast monochrome code listing |
| **Command Palette (`cmdk`)**| **Level 2** | Center modal with heavy blur and violet glow | Centered publication index sheet | Floating command console window (`$ _`) | Technical schematic overlay with crosshair reticle| Clean distraction-free keyboard search dialog |
| **Status Badge / Tag** | **Level 1** | Pill radius, subtle violet tint fill | Sharp 2px tag, subtle terracotta tint | Sharp 0px bracket tag (`[ACTIVE]`) | Sharp 0px CAD tag (`REF: #01`) | High-contrast black/white pill |

---

## 3. Server Component vs. Client Boundary Strategy

- **Default to React Server Components (RSC):** All project listings, journal articles, and static metadata render purely as Server Components. Because Level 1 and Level 2 variations rely on CSS custom properties and semantic utility classes (`bg-surface`, `text-primary`), they render on the server without client-side hydration cost.
- **Client Leaf Boundaries (`'use client'`):** Client components are strictly restricted to stateful interactive boundaries:
  - Theme Switcher controls (`ThemeDock`, `ThemeGallery`)
  - Universal Command Palette (`CommandPalette`)
  - WebGL Canvas bridge (`LatticeCanvas`)
  - Interactive Filter Tabs & Code Copy triggers
