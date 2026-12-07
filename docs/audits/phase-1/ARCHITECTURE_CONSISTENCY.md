# Architecture Consistency Review

## Canonical status

The repository's intended target is Next.js App Router on Cloudflare Workers through OpenNext, with D1/Drizzle. The actual deployment architecture is not established: no OpenNext, Wrangler, D1, Access, or Turnstile configuration exists. The current `next build` validates only the local Next build path.

## Resolved documentation conflicts

- WCAG 2.1 references in root rules and requirements are updated to WCAG 2.2 AA as the target, matching Tasks 1.8–1.9. No conformance claim is made.
- “No Node.js native dependencies at runtime” is narrowed to compatibility with the selected Workers/OpenNext runtime and tested APIs. OpenNext runs the Next Node.js runtime model on Workers; Workers Node compatibility implements a supported subset.
- Animation/WebGL docs define a route-scoped shared home/intro canvas. Older registry `mounted` and `lazyLoad` fields are historical per-theme proposals and do not override the route-scoped contract.
- Theme status tokens are defined in the global semantic CSS contract, while the theme palette JSON currently omits them. Consumers must use the shared status definitions or the registry should later be normalized; do not imply each theme has distinct status values.
- Contact intake is promoted as P0 in the proposed implementation backlog, while guestbook remains P2. Existing FEAT-15 grouped them; traceability now records the split for a follow-up matrix edit.
- Current app has only `/` and `/_not-found`. Route registries are not proof that proposed routes exist.

## Implementation boundaries and decisions

Default to Server Components. Use Client Components only at interactive leaf boundaries. Local Next.js documentation was consulted for this installed version; in particular, dynamic imports using `ssr: false` must be declared from a Client Component. Avoid putting provider, canvas, or theme state at the root without a need proven by the chosen task.

Admin route grouping is not authorization. Every admin page and mutation endpoint must enforce server-side Access identity validation, with deny-by-default behavior. `robots.txt`, `noindex`, obscurity, and client guards do not authorize access.

The security architecture is a target contract. CSP, CSRF controls, rate limiting, Turnstile, JWT validation, storage policies, and audit events are not configured in application code today. Production CSP must use a reviewed nonce/hash strategy compatible with the final Next/OpenNext output; broad `unsafe-eval` must not be a production allowance.

## ADR hygiene

ADR-001–009 IDs are unique. ADRs 007–009 are proposed. Earlier “Accepted” labels are repository records, not evidence of running implementation or independent user approval. Task 1.3 remains awaiting user review. ADR-004 must not describe an AST as inherently XSS-proof: validate content against an allowlist and render through safe React components, then test adversarial payloads.
