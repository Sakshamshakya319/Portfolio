# Rule: Skill & Tool Utilization

> **Scope:** Workspace-Wide (`living-portfolio`)  
> **Source:** `docs/workflows/SKILLS_AND_MCP_GUIDE.md`

1. **Discover & Inspect Before Invoking:** Enumerate available tools and read skill instructions before executing operations. Do not invoke tools speculatively.
2. **Current Documentation via Context7:** Whenever researching APIs, libraries, or frameworks (Next.js, Tailwind, Drizzle, Cloudflare), consult Context7 or official documentation to prevent hallucinating deprecated syntax.
3. **Phase-Specific Tool Activation:**
   - Use **Stitch** and **21st** strictly for visual design and component inspiration during design phases.
   - Use **Tailwind CSS MCP** for utility class validation during styling phases.
   - Use **Playwright** and **Chrome DevTools** for browser automation, a11y testing, and performance profiling during verification phases.
   - Use **GSD** for structured project planning when `.planning/` state is active.
   - Use **Ruflo** only when explicitly tasked with large-scale multi-agent reviews; do not spawn unprompted swarms.
4. **Conservative Context Usage:** Minimize redundant searches and avoid verbose raw log dumps. Follow context budgeting laws.
