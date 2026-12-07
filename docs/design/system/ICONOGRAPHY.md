# Iconography System Specification

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  
> **Icon Library:** Lucide React  

---

## 1. Icon Library & Stylistic Philosophy

The **Living Portfolio** utilizes **Lucide React** as its unified vector iconography standard. Lucide provides a clean, neutral, modern geometric icon vocabulary that aligns seamlessly with the **Architectural Living Archive** aesthetic.

### Icon Design Principles:
- **Optical Precision:** Icons use a balanced 24x24px grid coordinate space.
- **Consistent Stroke Geometry:** All icons maintain consistent stroke weights matched to typographic hierarchy.
- **Contextual Alignment:** Icons always visually center with adjacent text labels, using optical adjustment rather than baseline stretching.
- **Semantic Role Only:** Icons reinforce meaning; they are never used as mindless decorative filler. Every interactive icon button must feature an accessible `aria-label`.

---

## 2. Icon Sizing & Stroke Weight Scale

| Size Token | Dimension | Stroke Width (`strokeWidth`) | Semantic Usage Context |
| :--- | :--- | :--- | :--- |
| `--icon-micro` | `12px` | `1.5` | Inline metadata indicators, external link indicators in footnotes |
| `--icon-sm` | `14px` | `1.5` | Badge icons, input clear buttons, inline telemetry meters |
| `--icon-md` (Default)| `18px` | `1.5` / `1.75` | Primary navigation, button leading icons, table action triggers |
| `--icon-lg` | `24px` | `1.5` | Section headers, card feature highlights, drawer close controls |
| `--icon-xl` | `32px` | `1.25` | Empty state illustrations, hero technology category markers |

---

## 3. Touch Target Accessibility Guardrail (WCAG 2.2 AA)

While an icon glyph may be small ($14\text{px}-18\text{px}$), the physical interactive bounding box for any clickable icon button **must strictly satisfy WCAG 2.2 Success Criterion 2.5.8**:

$$\text{Minimum Interactive Touch Target: } 44 \times 44 \text{ pixels}$$

```css
/* Interactive Icon Button Target Rule */
.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: 8px;
  border-radius: var(--radius-button);
}

.icon-button svg {
  width: var(--icon-md, 18px);
  height: var(--icon-md, 18px);
}
```

---

## 4. Semantic Icon Mappings Across Feature Domains

| Domain / Action | Recommended Lucide Icon | Visual Meaning |
| :--- | :--- | :--- |
| **Command Palette** | `Command` (`⌘`) / `Search` | Universal quick launcher |
| **Theme Switcher** | `Palette` / `Sun` / `Moon` / `Terminal` | Active theme modal selector |
| **External Link** | `ArrowUpRight` | Outbound GitHub/Demo navigation |
| **Internal Case Study**| `ArrowRight` | In-depth architectural walk-through |
| **Living Activity** | `Activity` / `GitCommit` / `Clock` | Real-time git telemetry & timeline |
| **Developer Lab** | `FlaskConical` / `Cpu` / `Box` | Interactive sandbox experiments |
| **Journal Article** | `BookOpen` / `FileText` | Long-form editorial reading |
| **Code Copy** | `Copy` $\rightarrow$ `Check` (on success) | Code snippet clipboard interaction |
| **Audio / Sound Toggle**| `Volume2` / `VolumeX` | Ambient generative audio toggle |
| **CMS Lock / Admin** | `ShieldCheck` / `KeyRound` | Private content management gate |
| **Status Indicators** | `CircleDot` / `CheckCircle2` / `AlertTriangle` | Build status & system health |
