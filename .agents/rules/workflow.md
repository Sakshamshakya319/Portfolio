# Rule: Development Workflow & Task Governance

> **Scope:** Workspace-Wide (`living-portfolio`)  
> **Source:** `docs/workflows/DEVELOPMENT_WORKFLOW.md`

1. **Single-Task Execution:**
   - Focus exclusively on the single approved task provided by the user.
   - Never implement future features prematurely or automatically proceed to subsequent roadmap tasks.
2. **Inspect Existing State:** Ground before mutating. Read existing files, verify package versions, and inspect Git status before making edits.
3. **Focused, Atomic Modifications:** Limit code changes strictly to the files necessary to satisfy the current acceptance criteria. Avoid sprawling, unbounded edits.
4. **Evidence-Backed Verification:**
   - Run type checks (`npm run typecheck`), linting (`npm run lint`), and production builds (`npm run build`) after code edits.
   - Only declare a task complete when verified by actual command outputs observed in the session.
5. **Progress & Documentation Tracking:**
   - Update `docs/workflows/PROJECT_PROGRESS.md` upon completing tasks or reaching milestones.
   - Record architectural changes in `docs/architecture/ARCHITECTURE_DECISIONS.md`.
6. **Task Completion Boundary:** Stop immediately once the current task's acceptance criteria are fulfilled. Present the completion report and wait for user review.
