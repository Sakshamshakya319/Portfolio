# Development Workflow & Engineering Standards — Living Portfolio

> **Status:** Approved Baseline  
> **Model:** Controlled Iterative Engineering (Ground, Plan, Mutate, Verify, Document)  
> **Related Document:** [Testing Strategy](./TESTING_STRATEGY.md)

---

## 1. Core Engineering Workflow Loop

To ensure reliability, strict scope control, and zero regressions, all development follows this deterministic cycle:

```mermaid
flowchart TD
    TaskStart["Receive Approved Task Prompt"] --> Recon["1. Scoped Reconnaissance<br>• Inspect existing files<br>• Read related docs<br>• Verify active tools/skills"]
    Recon --> Plan["2. Plan & Policy Decision<br>• Determine blast radius<br>• Emit decision record<br>• Confirm acceptance criteria"]
    Plan --> Mutate["3. Controlled Mutation<br>• Stay within task boundaries<br>• Strict TypeScript code<br>• No unnecessary dependencies"]
    Mutate --> Verify["4. Evidence-Backed Verification<br>• Type check (tsc)<br>• Lint (eslint)<br>• Production build (next build)<br>• Runtime probe"]
    Verify -->|Fails Verification| Recovery["Diagnose & Fix (Do not retry blindly)"]
    Recovery --> Mutate
    Verify -->|Passes Verification| Doc["5. Documentation & Progress<br>• Update PROJECT_PROGRESS.md<br>• Update architecture docs if changed"]
    Doc --> Report["6. Final Structured Completion Report<br>• Stop and await next prompt"]
```

---

## 2. Engineering Discipline Rules

1. **Execute Exactly One Task at a Time:** Never combine multiple tasks into one turn or prematurely start the next phase. Complete the current task, verify it thoroughly, and stop.
2. **Ground Before Mutating:** Always inspect existing files, current git status, and dependencies before modifying code. Never act on assumed or cached state.
3. **Evidence Over Assertion:** A feature or fix is only verified when executable command output proves it passed (e.g. `npm run typecheck`, `npm run lint`, `npm run build`). Self-review or prose declarations do not count as proof.
4. **Preserve Working Functionality:** Never break or overwrite existing working features. If an architectural conflict arises, pause and report it.
5. **No Third-Party Agent Skills Without Approval:** Utilize only verified installed skills and MCP servers. Do not invent tools or download external plugins unprompted.

---

## 3. Git and Commit Conventions

The project adheres to the **Conventional Commits** specification:
- `feat:` Introduces a new feature or capability.
- `fix:` Patches a bug or regression.
- `docs:` Documentation additions or updates.
- `style:` Formatting, whitespace, or visual token tweaks without logic change.
- `refactor:` Code restructuring that neither adds a feature nor fixes a bug.
- `perf:` Performance optimizations and bundle reductions.
- `test:` Adding or adjusting automated test suites.
- `chore:` Maintenance, build configurations, or dependency pinning.

**Commit Scope Standard:**
```text
feat(projects): add interactive react-flow architecture diagram component
docs(cloudflare): document d1 row read limits and caching strategy
chore(init): configure strict typescript checking and tailwind v4
```

---

## 4. Environment and Secrets Safety

- Real secrets must **never** be committed to Git.
- Local configuration is managed in `.env.local` (ignored by Git).
- All new environment variables must have sanitized placeholders added to `.env.example`.
- Server-side secrets must never use the `NEXT_PUBLIC_` prefix to prevent bundle leakage.

---

## 5. Related Documentation

- [Development Roadmap](./DEVELOPMENT_ROADMAP.md)
- [Testing Strategy](./TESTING_STRATEGY.md)
- [Skills and MCP Guide](./SKILLS_AND_MCP_GUIDE.md)
- [Project Progress](./PROJECT_PROGRESS.md)
