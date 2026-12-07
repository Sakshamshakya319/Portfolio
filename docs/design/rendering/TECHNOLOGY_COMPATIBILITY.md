# Rendering Technology Compatibility

> Research snapshot: 2026-11-29. Primary-source documentation checked; packages were not installed and compatibility was not build-tested.

## Repository baseline

`package.json` declares Next.js 16.4.6, React/React DOM 19.3.0, Tailwind CSS 4.3.3, TypeScript, and ESLint. It does not declare Three.js, `@react-three/fiber`, GSAP, Motion, Lenis, Zustand, or React Flow. Treat versions below as candidate families, not a lockfile proposal.

| Library / platform | Evidence and fit | Recommendation |
| --- | --- | --- |
| Next.js App Router | Installed version's local docs say Server Components are the default; lazy loading applies to Client Components. `ssr:false` is only valid from a Client Component. | Preserve server-first pages; isolate browser/GPU APIs in leaf client boundaries. |
| React Three Fiber | Official introduction says v9 pairs with React 19; v8 pairs with React 18. Current v10 docs mark alpha and list React `<19.4` and Three `>=0.185` as its tested range. | Candidate R3F v9 for installed React 19.3; recheck R3F, Three, React peer ranges and Next build before adding. Do not adopt v10 alpha for baseline. |
| Three.js | Official WebGLRenderer docs specify WebGL 2; WebGL 1 has been unsupported since r163. Current color-management docs use Linear-sRGB working space and sRGB display output. | Use WebGL2 capability gate and renderer-managed output conversion; retain fallback. Pin versions together only after compatibility proof. |
| GSAP / ScrollTrigger | Official GSAP docs describe `gsap.context()` capture/revert cleanup and ScrollTrigger's targeted trigger/pin/scrub APIs. | Use for authored cinematic sequences only; revert scope on unmount and avoid broad pinning. |
| Motion for React | Official docs show React import `motion/react`; current RSC guidance has `motion/react-client` for server components. | Optional UI motion; keep DOM animation ownership separate from GSAP. Prefer CSS for simple transitions. |
| Lenis | Official repository describes native-scroll-based smoothing, a manual/automatic RAF option, GSAP sync, and reduced-motion support. | Optional, route-scoped desktop enhancement only; native scrolling remains complete baseline. |
| Zustand | Official docs provide React hook stores and selector subscriptions. | Candidate for low-frequency global preferences only; never use as per-frame telemetry transport. |
| Cloudflare OpenNext | Official guide says adapter transforms Next build output for Workers and expects Node.js runtime; worker upload limits differ by plan. | Browser GPU work executes on visitor device; Worker handles page/data delivery only. Recheck adapter support and bundle limits at deployment phase. |

### Compatibility constraints

- R3F is a React renderer; align its peer major with React. Keep `three`, R3F, and helper package peer dependencies in one explicit compatibility review.
- Do not add Drei by default; first establish whether a focused helper is needed and whether it adds client bundle cost.
- GLSL source imports/build handling are bundler-dependent. Start with typed string modules or a verified supported loader/build path; Task 1.9 does not change configuration.
- Use WebGL 2 as the planned shader baseline and a no-WebGL presentation fallback. Avoid WebGPU assumptions; R3F v10 is currently alpha in consulted docs.
- Exact package patch versions and browser support are intentionally deferred to the implementation PR and lockfile.

## Primary references

- [R3F introduction and React pairing](https://r3f.docs.pmnd.rs/getting-started/introduction) and [v10 migration guide](https://r3f.docs.pmnd.rs/next/migration/v10)
- [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer) and [color management manual](https://threejs.org/manual/pages/color-management.html)
- [Next.js lazy loading](../../../node_modules/next/dist/docs/01-app/02-guides/lazy-loading.md) and [Server/Client Components](../../../node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md) (installed local docs)
- [GSAP context](https://gsap.com/docs/v3/GSAP/gsap.context%28%29/) and [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Motion for React](https://motion.dev/docs/react) and [Motion component / RSC imports](https://motion.dev/docs/react-motion-component)
- [Lenis repository](https://github.com/darkroomengineering/lenis)
- [Zustand introduction](https://zustand.docs.pmnd.rs/learn/getting-started/introduction.html)
- [OpenNext Cloudflare](https://opennext.js.org/cloudflare)

