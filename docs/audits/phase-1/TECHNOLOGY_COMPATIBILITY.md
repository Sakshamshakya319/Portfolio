# Technology Compatibility and Dependency Review

## Installed and locally verified

| Package | Installed version | Evidence |
|---|---:|---|
| Next.js | 16.4.6 | `npm ls`, local docs, typecheck/lint/build |
| React / React DOM | 19.3.0 | `npm ls` |
| Tailwind CSS / Turbopack integration | 4.3.3 | `npm ls`, local build |
| TypeScript | 5.9.3 | `tsc --noEmit` |
| ESLint / eslint-config-next | 9.39.5 / 16.4.6 | `npm ls`, lint |

No package changes were made. Planned rendering, CMS, database, identity, and Cloudflare libraries are absent. Candidate compatibility is not installation or verification.

## Version-specific findings

The installed Next.js 16 local docs were read before coding-related decisions. `cacheComponents` and partial prefetching are enabled in `next.config.ts`; local `next build` succeeds. Next's dynamic lazy-loading guide states `ssr: false` must be used in a Client Component. OpenNext's Cloudflare adapter targets the Next Node.js runtime model on Workers, not Next Edge Runtime; its currently supported Next range and peer requirements must be checked against the exact adapter release selected. No adapter has been installed or built here.

Workers Node compatibility is a supported subset. Do not use a blanket “no Node APIs” policy; probe the APIs required by the selected framework/adapter and every planned library in an actual Worker preview.

## Required compatibility spike (before D1/CMS/creative investment)

1. Pin compatible Next/OpenNext/Wrangler versions without altering production dependencies in this audit.
2. Build and preview with `opennextjs-cloudflare`/Wrangler locally; verify root route, not-found, server rendering, static asset serving, environment/bindings and cache behavior.
3. Test the selected D1 binding/migration path in local Wrangler once Phase 4 is approved.
4. Capture emitted Worker size, CPU behavior, subrequests, caching and failure logs; distinguish local preview evidence from deployed evidence.
5. Recheck adapter docs and lockfile peer ranges at execution time because the ecosystem changes.

Official references: [OpenNext Cloudflare](https://opennext.js.org/cloudflare), [OpenNext setup](https://opennext.js.org/cloudflare/get-started), [Next.js Cache Components](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents), [Cloudflare Workers compatibility flags](https://developers.cloudflare.com/workers/configuration/compatibility-flags/).
