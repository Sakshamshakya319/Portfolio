# Skills and MCP Utilization Guide — Living Portfolio

> **Status:** Approved Baseline  
> **Classification:** Tool Governance & Permitted Capabilities  
> **Related Document:** [Development Workflow](./DEVELOPMENT_WORKFLOW.md)

---

## 1. Governance Principles for Tool & Skill Utilization

To maintain tight security, avoid context pollution, and eliminate speculative tool calls:
1. **Discover Before Invoking:** Agents must verify a tool or skill's availability and read its instructions before invoking it.
2. **Phase-Specific Activation:** Tools must only be used in phases where their domain applies (e.g., visual design tools in design phases, browser testing tools in QA phases).
3. **Least Privilege & Safe Boundaries:** Zero execution of unauthorized destructive commands; zero deployment without explicit approval.
4. **Transparent Limitation Reporting:** If a tool fails or requires unconfigured credentials, report the limitation honestly rather than fabricating success.

---

## 2. Installed Agent Skills Directory

| Skill | Primary Purpose | Appropriate Phase | When to Invoke | When NOT to Invoke |
| :--- | :--- | :--- | :--- | :--- |
| **`/gravitas`** | Engineering reliability runtime, scoped reconnaissance, evidence-backed verification. | **All Phases** | Before modifying code, planning multi-file edits, or verifying results. | Never bypass for code modifications. |
| **`/agy-customizations`** | Antigravity rules, skills, plugins, and workspace configuration syntax guide. | **Phases 1, 2** | When configuring workspace rules, `.agents/`, or creating customizations. | During regular frontend component development. |
| **`/antigravity-guide`** | Antigravity IDE, CLI, slash commands, and customization reference. | **As Needed** | When Antigravity runtime or IDE capabilities require clarification. | For generic JavaScript/React tasks. |
| **`/agent-security-audit`** | Auditing AI agent rules and configurations for prompt injection or excessive permissions. | **Phase 1, 6** | When authoring or reviewing `AGENTS.md`, workspace rules, or MCP configs. | During standard CSS styling. |
| **`/api-security-review`** | OWASP API Security Top 10 evaluation of REST endpoints. | **Phase 6, 13** | When building or auditing `/api/*` edge route handlers and CMS endpoints. | When writing documentation. |
| **`/code-review-security`** | Security-focused code review mapped to OWASP and ASVS standards. | **All Code Phases** | Prior to merging major features or before production milestone audits. | For trivial documentation fixes. |
| **`/playwright-skill`** | Complete browser automation, writing test scripts to `/tmp`, verifying UX and responsive layouts. | **Phase 13, 14** | For automated browser walkthroughs, a11y checks, and visual regressions. | During initial static scaffolding. |
| **`/sca-audit`** | Scanning project dependencies for known CVEs. | **Phase 2, 13, 14** | When adding new packages or before production release. | When no dependencies have changed. |
| **`/secrets-scan`** | Scanning codebase for accidental token, credential, or secret leakage. | **All Phases** | Prior to committing configurations, writing `.env.example`, or releasing. | When reviewing pure markdown documentation. |
| **`/security-audit`** | Comprehensive security assessment across frontend, backend, and edge configurations. | **Phase 6, 13, 14** | Full pre-production security review and penetration audit. | During early planning phases. |
| **`/skill-security-auditor`**| Reviewing skills and instructions for supply-chain risks before installation. | **As Needed** | Before considering any new agent skill. | For already verified, installed skills. |
| **`/systematic-debugging`** | Root cause analysis for failing tests, builds, or unexpected runtime behaviors. | **As Needed** | Immediately when a test or build command fails, before proposing blind fixes. | When code is already compiling cleanly. |
| **`/test-driven-development`**| TDD workflow: write failing test, write implementation, refactor. | **Phase 4, 6, 10** | When implementing business logic, data parsers, and validation schemas. | For experimental visual shader prototyping. |
| **`/test-fixing`** | Systematic fixing of test suites using smart error grouping. | **Phase 13** | When multiple unit or integration tests fail across the suite. | For single localized syntax typos. |
| **`/web-security-review`** | OWASP Top 10 for Web Applications security review. | **Phase 6, 13** | Auditing HTML output, CSP headers, XSS defenses, and session cookies. | For database migration authoring. |
| **`/permissioned-github`** | GitHub repository, issue, and PR management within permitted bounds. | **As Needed** | When authorized by the user to manage GitHub issues or create pull requests. | Prohibited without explicit user instruction. |

---

## 3. Installed MCP Servers Directory & Real-World Findings

| MCP Server | Primary Purpose | Appropriate Phase | Permitted Invocations | Prohibited Invocations | Identified Limitations from Discovery |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`context7`** | Official library documentation search (`resolve-library-id`, `query-docs`). | **All Phases** | Researching API syntax for Next.js, Tailwind, Drizzle, Cloudflare. | Do not use for local code editing or refactoring. | **Limitation Identified:** Requires an active `ctx7sk...` API key in user configuration. Falls back to official docs via search when key is unconfigured. |
| **`gsd`** | Project planning, milestone tracking, and `.planning/` state management. | **Phase 1, 2** | Reading or updating structured `.planning/` state files. | Do not use for executing shell commands or altering code. | Requires explicit `.planning/` directory structure. |
| **`ruflo`** | Autonomous multi-agent coordination, swarm consensus, and parallel reviews. | **Phase 13 (Optional)**| Strictly for large-scale parallel architectural audits when explicitly requested. | Do not spawn unprompted agent swarms or background workers. | High context and resource consumption; prohibited for normal single-agent tasks. |
| **`tailwindcss`** | Tailwind CSS utility lookups, color palette generation, component templates. | **Phase 5, 7** | Querying Tailwind v4 class names and color scales. | Do not use for backend logic or database design. | Standard tool for styling phases. |
| **`chrome-devtools-mcp`**| Browser runtime analysis, console inspection, performance profiling, a11y audits. | **Phase 13** | Profiling WebGL frame rates, Core Web Vitals, memory heap snapshots. | Do not use during project scaffolding or pure documentation tasks. | Requires local server process to be running outside sandbox on Windows. |
| **`playwright`** | Headless browser execution, navigation, form interaction, DOM snapshots. | **Phase 13** | Automated end-to-end integration tests, theme switching verification. | Do not use for simple static markdown checks. | Requires Playwright browser binaries. |
| **`StitchMCP`** | AI-assisted visual design and design system generation. | **Phase 1 (Task 1.3)** | Visual layout exploration and aesthetic inspiration for the 5 themes. | Do not use for copying generic boilerplate templates. | Generative tool; requires human curation. |
| **`21st`** | Component library and UI inspiration. | **Phase 5, 7** | Sourcing creative UI interaction concepts and micro-interactions. | Do not copy wholesale or use in place of custom architectural design. | Used for design inspiration only. |

---

## 4. Sandbox & Command Execution Constraints

As verified during Task 1.1:
- **Default Sandbox Mode (`BypassSandbox: false`):** Runs locally in an isolated sandbox with full workspace read/write access, but **no external network connectivity**. All file operations, type checking, linting, and local builds must run in standard sandbox mode.
- **Unsandboxed Mode (`BypassSandbox: true`):** Permitted **only** when external network access is strictly required (e.g. `npm install`, fetching remote registry data). Preparation, file edits, and testing must remain inside the sandbox.
- **Local Server Probing on Windows:** Local dev servers started inside the sandbox are reachable only from the command that started them. When testing server startup, start and probe the server in a single unified script, then terminate the process cleanly.

---

## 5. Related Documentation

- [Development Workflow](./DEVELOPMENT_WORKFLOW.md)
- [Testing Strategy](./TESTING_STRATEGY.md)
- [Project Progress](./PROJECT_PROGRESS.md)
