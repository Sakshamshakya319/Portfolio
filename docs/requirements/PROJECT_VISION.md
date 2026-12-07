# Project Vision — Living Portfolio

> **Brand Identity:** Always Building
> **Classification:** Product Vision (planned; application is currently a scaffold)
> **Architectural Target:** Cloudflare Workers/OpenNext, subject to a compatibility spike and account-specific cost review

---

## 1. Executive Summary

**Living Portfolio** is a premium, interactive personal portfolio platform and private Content Management System (CMS) designed with an authentic, human-engineered visual identity. Rather than serving as a static résumé or generic template, it functions as a living testament to a full-stack engineer and creative developer's technical depth, design sensibilities, and continuous evolution.

The platform embodies the core ethos: **"Always Building."** It showcases not only finished products, but the thinking, experimentation, architectural trade-offs, and iterative evolution behind them.

---

## 2. Core Vision Pillars

```mermaid
flowchart TD
    A["Always Building Vision"] --> B["Digital Identity & Journey"]
    A --> C["Creative & Interactive Experience"]
    A --> D["Living Technical Lab & Journal"]
    A --> E["Autonomous Private CMS"]

    B --> B1["Authentic Storytelling & Career Milestones"]
    C --> C1["From Thought to Creation Intro & 5 Shared Themes"]
    D --> D1["Interactive Architecture Diagrams & Living Activity"]
    E --> E1["Zero-Cost Edge Administration on Cloudflare D1"]
```

### Pillar 1: Digital Identity & Engineering Transparency
Presents professional journey, technical expertise, educational credentials, and verified achievements. It strips away hollow marketing buzzwords in favor of code, working prototypes, interactive case studies, and engineering post-mortems.

### Pillar 2: Distinctive Creative Web Development
Provides an immersive sensory experience anchored in custom WebGL shaders, Three.js 3D elements, GSAP scroll orchestration, and fluid Motion transitions. All visual enhancements are designed purposefully—acting as functional storytelling tools rather than decorative clutter—with rigorous fallbacks for reduced motion and lower-end hardware.

### Pillar 3: Five Shared Experience Themes
Accommodates different audience contexts through five distinct themes:
- **Obsidian:** Cinematic, atmospheric digital identity.
- **Canvas:** Editorial, typography-driven digital journal.
- **Terminal:** Monospaced, developer-inspired interactive environment.
- **Blueprint:** Technical, CAD/schematic engineering-focused layout.
- **Focus:** Distraction-free, high-density minimal professional view.

All themes share identical routes, database models, CMS content, and SEO properties without code bifurcation.

### Pillar 4: Autonomous Content Operations via Private CMS
The platform is not a static bundle rebuilt on every edit. A private, zero-trust-secured administration dashboard enables publishing articles, managing project revisions, updating activity logs, and moderating guestbook submissions on the edge in real time.

---

## 3. High-Level Target Experiences

1. **Digital Identity:** Interactive career overview, capability matrices, and resume download.
2. **From Thought to Creation:** Signature opening journey capturing the progression from idea to production.
3. **Interactive Project Explorer:** Deep case studies featuring interactive architecture diagrams, live demos, and changelogs.
4. **Digital Journal:** In-depth technical articles with syntax-highlighted code blocks, interactive embeds, and schema diagrams.
5. **Developer Lab:** Sandbox of creative coding experiments, WebGL shaders, algorithm visualizers, and UI prototypes.
6. **Universal Command Palette (`Cmd + K`):** System-wide keyboard-driven navigation, theme switching, and instant search.
7. **Living Activity Timeline:** Automated chronological stream of recent deployments, learning milestones, and published essays.
8. **Private CMS Dashboard:** Edge-hosted content studio for real-time portfolio management without redeployment.

---

## 4. Key Constraints and Boundaries

- **Zero Hosting Cost:** Strict operation within Cloudflare free-tier quotas (Workers, D1, Access, Turnstile, Web Analytics).
- **Worker Runtime Compatibility:** Server dependencies and APIs must be verified against the selected OpenNext/Workers runtime; Workers Node compatibility is a supported subset, not full Node.js.
- **Client-Server Integrity:** Complete physical separation of administrative logic, database bindings, and public rendering bundles.
- **Accessibility as a Requirement:** WCAG 2.2 AA is the target, with keyboard access and reduced-motion support. Conformance requires rendered application testing.

---

## 5. Related Documentation

- [Functional Requirements](./FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](./NON_FUNCTIONAL_REQUIREMENTS.md)
- [Feature Matrix & Priorities](./FEATURE_MATRIX.md)
- [Design Vision](../design/DESIGN_VISION.md)
- [System Architecture](../architecture/SYSTEM_ARCHITECTURE.md)
