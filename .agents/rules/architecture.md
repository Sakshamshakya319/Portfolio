# Rule: Project Architecture & Engineering Boundaries

> **Scope:** Workspace-Wide (`living-portfolio`)  
> **Source:** `docs/architecture/SYSTEM_ARCHITECTURE.md`

1. **Read Before Writing:** Always read relevant documentation in `docs/architecture/` and inspect existing target files before modifying code. Never act on assumed file structures or outdated mental models.
2. **Maintain Modular Structure:** Respect the feature-driven architecture under `src/features/*`. Co-locate domain components, hooks, types, and logic within their respective feature directories. Cross-cutting primitives belong in `src/components/ui/` or `src/components/shared/`.
3. **Respect Client-Server Boundaries:**
   - Server Components are the default. Client components (`'use client'`) must only be introduced at interactive leaf nodes.
   - Database instances, bindings (`env.DB`), and server credentials must never be imported into or exposed through Client Components.
4. **Strict TypeScript Standards:** Maintain `"strict": true` without exception. Zero `any` types; all API payloads, service parameters, and component props must have explicit, strongly-typed interfaces.
5. **Zero Duplicated Functionality:** Check existing utilities (`src/lib/utils/`), shared components, and stores before creating new ones.
6. **Preserve Working Features:** Existing verified routes, configurations, and working tests must never be broken or discarded during refactoring.
