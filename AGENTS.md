<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Living Portfolio — AI Agent Instructions & Workspace Guidelines

> **Project Name:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Master Documentation:** [docs/INDEX.md](docs/INDEX.md)  
> **Detailed Workspace Rules:** [.agents/rules/](.agents/rules/)  

---

## 1. Project Architecture & Standards
- **Read Documentation First:** Consult [docs/INDEX.md](docs/INDEX.md) and relevant files under `docs/architecture/` before mutating code.
- **Maintain Modular Architecture:** Keep domain features organized inside `src/features/*`. Shared UI primitives reside in `src/components/ui/` and `src/components/shared/`.
- **Enforce Client-Server Separation:** Default to React Server Components. Client components (`'use client'`) must only exist at interactive leaf boundaries.
- **Strict TypeScript:** Strict mode is mandatory (`"strict": true`). Zero `any` usage. All API schemas and props must have explicit TypeScript contracts.
- **Preserve Verified Features:** Never delete or break working features, routes, or configurations without explicit authorization.

---

## 2. Visual Design & Creative Direction
- **Human-Crafted Aesthetics:** Avoid generic AI templates, floating 3D donuts/spheres, and sluggish frosted glassmorphism.
- **Five Shared Themes:** Support all five themes (**Obsidian**, **Canvas**, **Terminal**, **Blueprint**, **Focus**) through dynamic CSS custom properties without duplicating HTML or business logic.
- **Accessibility & Motion Fallback:** Treat WCAG 2.2 AA as the target; provide reduced-motion behavior and verify contrast in rendered UI. No conformance claim before implementation testing.
- **Runtime compatibility:** The target is OpenNext on Cloudflare Workers. Check the exact Next.js 16 local docs and selected adapter/runtime APIs; do not assume a local `next build` proves Worker compatibility.
- **Inspiration Over Duplication:** Use Stitch and 21st for visual inspiration, not wholesale component copying.

---

## 3. Skill & Tool Utilization Governance
- **Discover Before Invoking:** Verify tool availability and read skill instructions before invoking tools.
- **Official Documentation:** Validate API assumptions against Context7 when available or the current official docs. For installed Next.js 16, read the version-matched guides in `node_modules/next/dist/docs/` before changing code.
- **Phase-Appropriate Tools:**
  - Design tools (`StitchMCP`, `21st`, `tailwindcss`) for design and styling phases.
  - Browser testing tools (`playwright`, `chrome-devtools-mcp`) for validation and auditing phases.
  - Structured planning (`gsd`) for milestone tracking.
  - Multi-agent orchestration (`ruflo`) only when explicitly requested.

---

## 4. Development Workflow & Task Governance
- **Single-Task Execution:** Execute exactly one approved task at a time. Never implement future phases prematurely.
- **Ground Before Mutating:** Inspect existing files, dependencies, and git state before writing code.
- **Evidence-Backed Verification:** Prove task completion via deterministic command outputs (`npm run typecheck`, `npm run lint`, `npm run build`).
- **Progress Tracking:** Update `docs/workflows/PROJECT_PROGRESS.md` upon completing tasks or reaching milestones.
- **Task Boundary:** Stop immediately once acceptance criteria are satisfied and wait for user review.

---

## 5. Security & Permission Boundaries
- **Zero Secret Exposure:** Never commit secrets, credentials, or API keys. Server-side secrets must never use `NEXT_PUBLIC_`.
- **Maintain Guardrails:** Never disable security protections (CSP, Cloudflare Access, Turnstile) without approval.
- **No Unauthorized External Actions:** Do not push to remote Git repositories or create remote Cloudflare resources without explicit approval.
- **Sandbox Discipline:** Run commands inside the default sandbox. Only use `BypassSandbox: true` when external network access is strictly necessary (e.g., `npm install`).
