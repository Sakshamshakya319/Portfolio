# Route-by-Theme Adaptation Matrix

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/EXPERIENCE_ARCHITECTURE.md](EXPERIENCE_ARCHITECTURE.md)  

---

## 1. Architectural Routing Rules

1. **Zero Route Fragmentation:** There are no duplicate or prefixed routes (e.g. `/obsidian/work` or `/canvas/blog` are strictly prohibited). Every route maintains a single canonical URL (`/work`, `/blog`, etc.) for seamless search engine indexing and link sharing.
2. **Identical Server Content:** All routes fetch and render the exact same data from Cloudflare D1/Drizzle ORM. Theme selection alters presentation, density, and interactive graphics without creating conflicting DOM trees.
3. **Deep Link Theme Continuity:** A visitor who lands directly on any deep route (e.g. `/blog/distributed-systems`) retains their preferred theme without redirection or visual flickering.

---

## 2. Master Route Adaptation Matrix (15 Public Routes)

| Route Path | Content Shared | Obsidian Presentation | Canvas Presentation | Terminal Presentation | Blueprint Presentation | Focus Presentation |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`/` (Root)** | 6 Chapters, Identity, Highlights | Full 3D lattice hero, cinematic scroll glide | Broadsheet masthead, asymmetric paper grid | Console header prompt, system status | CAD title block, isometric wireframe | Clean recruiter hero, linear case study cards |
| **`/about`** | Bio, Philosophy, Timeline, Tools | Spatial timeline, floating portrait mask | Editorial biographical narrative with drop caps | Plaintext bio log with command parameters | Architectural profile with capability matrix | Concise bulleted background & direct contact |
| **`/work`** | Project catalog, tech filters | Dynamic card grid with hover glow beams | Illustrated portfolio index with bookplates | Filterable table with versions & git hashes | Modular orthographic cards with CAD tags | Clean minimalist list with instant tech chips |
| **`/work/[slug]`** | Full case study, metrics, repo link | Panoramic case study header, live demo dock | Scholarly engineering essay layout (65ch) | Diagnostic technical report with diffs | Interactive React Flow system diagram | Direct markdown narrative with clean code blocks |
| **`/blog`** | Article directory, categories, search | Dark card feed with reading time chips | Literary journal index with issue numbers | Monospace commit feed (`commit: post`) | Technical whitepaper index with revision tags | High-density clean article directory |
| **`/blog/[slug]`** | Full journal post, footnotes, Shiki | Dark reading focus column, subtle top bar | Classic serif reading layout, marginalia | Clean reading column, terminal code blocks | Structured article with architecture callouts | Distraction-free high-contrast typography |
| **`/lab`** | Sandbox experiments, interactive demos| Interactive WebGL stage cards with sliders | Clean framed experimental gallery | REPL-inspired experiment triggers & logs | Algorithmic benchmark cards with data flow | Lightweight static summaries with GitHub links |
| **`/lab/[slug]`** | Fullscreen experiment viewport | Immersive full-canvas shader playground | Thoughtful experimental notebook breakdown | Technical sandbox with terminal console HUD | Interactive CAD simulation with parameter deck | Minimal accessible explanation with code embed |
| **`/now`** | Current projects, reading, focus areas| Floating status cards with live pulse dots | Personal dispatch column formatted like news | Monospace task list with priority indicators | Current engineering milestone burndown | Direct bulleted list of current initiatives |
| **`/changelog`** | Portfolio release history, git log | Interactive release timeline with expanders| Journalistic edition history (`Edition 2026.4`)| Terminal `git log --graph --oneline` output | Engineering revision history table | Clean semantic list of platform updates |
| **`/uses`** | Hardware, software, setup, dotfiles | Categorized gear cards with specs | Illustrated workspace catalog | `brew bundle` and `dotfiles` config dump | Hardware schematic and CAD workbench specs | Concise list of development tools & machines |
| **`/guestbook`** | Visitor messages, GitHub sign-in | Floating message cards with subtle glow | Guestbook ledger formatted like letterpress | Interactive terminal guestbook (`echo msg`) | System registry of verified visitor nodes | Clean accessible comment list and form |
| **`/contact`** | Direct message form, social links | Centered contact card with violet focus ring | Warm letterpress correspondence form | `$ mail --to="author@portfolio.dev"` prompt | Encrypted dispatch terminal with PGP keys | Simple accessible HTML form with clear labels |
| **`/resume`** | Experience, education, skills, PDF | Interactive career tree with expandable roles| Print-perfect typographic CV with serif headers| Tabular terminal resume (`cat resume.txt`) | Engineering competence matrix with metrics | Clean printable single-page Swiss layout |
| **`/settings`** | Preferences, theme, motion, data | Full Experience Gallery modal preview | Editorial layout preferences sheet | Terminal config editor (`nano ~/.theme.rc`) | System calibration parameters console | Clean accessible radio controls for all options |

---

## 3. Accessibility & SEO Consistency

Across all 15 routes:
- **Canonical Tags:** Point strictly to the base path (`https://portfolio.dev/work`), ensuring zero duplicate content penalties.
- **Heading Order:** `<h1>` through `<h3>` hierarchy is 100% identical across all five themes, guaranteeing screen-reader consistency.
