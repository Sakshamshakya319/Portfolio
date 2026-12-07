# Private CMS Appearance Strategy

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/EXPERIENCE_ARCHITECTURE.md](EXPERIENCE_ARCHITECTURE.md)  
> **Security Master:** [docs/architecture/SECURITY_ARCHITECTURE.md](../../architecture/SECURITY_ARCHITECTURE.md)  

---

## 1. Separation of Public Experience from Administrative Workspace

A critical architectural principle of the Living Portfolio is the strict decoupling between **Public Experiential Themes** and the **Private CMS Dashboard**:

- **Public Website (`/(public)`):** Experiential, expressive, thematic, and atmospheric. Visitors can freely select Obsidian, Canvas, Terminal, Blueprint, or Focus.
- **Private CMS (`/(admin)`):** Analytical, predictable, high-productivity, distraction-free, and ergonomic. Content authoring requires stable lighting, crisp high-contrast forms, zero WebGL animations, and neutral text rendering.

> **Rule:** Public theme switches must never bleed into or destabilize the administrative CMS studio.

---

## 2. Administrative Appearance Foundation

The CMS dashboard uses a dedicated, rock-solid **Studio Theme Foundation**:
- **Base Canvas:** Deep Charcoal `#0B0F17` (`oklch(0.14 0.015 250)`) or Crisp Clean White `#FFFFFF`.
- **Primary Typography:** `Inter` for all UI controls, navigation, and data tables; `Newsreader` as an optional preview font inside the Tiptap long-form WYSIWYG editor.
- **Code Listings:** `JetBrains Mono` for JSON metadata, frontmatter, and code snippets.
- **Form Borders:** High-contrast $1\text{px}$ crisp borders (`#2D3748`) with clear focus rings.
- **Zero WebGL Overhead:** The WebGL 3D canvas is permanently suppressed inside administrative routes (`/(admin)/*`), eliminating GPU battery drain during prolonged writing and editing sessions.

---

## 3. The Future CMS "Appearance & Themes" Module

In Phase 6 (Private CMS Implementation), the administrative studio will include a dedicated **Appearance Management Module**:

```mermaid
flowchart TD
    subgraph CMS_Module["CMS Studio: Appearance & Themes"]
        P1["Default Public Theme Selector<br/>(Choose what first-time visitors see: Obsidian, Canvas, etc.)"]
        P2["Theme Availability Toggles<br/>(Enable / Disable specific themes for public visitors)"]
        P3["Theme Preview Simulator<br/>(Live sandbox iframe testing articles across all 5 themes)"]
        P4["Motif Calibration Deck<br/>(Tune rotation speed, particle density, wireframe thickness)"]
    end
```

### Administrative Capabilities:
1. **Set Default Theme:** The site owner can change the default theme for first-time visitors without modifying application code.
2. **Draft Article Previews:** Authors can preview how a draft article renders across Obsidian, Canvas, Terminal, Blueprint, and Focus before clicking "Publish".
3. **Emergency Focus Lock:** A master toggle allowing the site owner to temporarily force the entire public site into Focus mode during high-traffic events.
