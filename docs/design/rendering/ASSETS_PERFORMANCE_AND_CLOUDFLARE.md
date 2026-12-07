# Asset Pipeline, Performance Budgets, and Cloudflare

## Asset pipeline

Prefer procedural geometry and self-authored vector/source assets. If raster/3D assets are later justified, record author, source, license, attribution, format, dimensions, compression, color space, and intended quality profiles. Optimize and validate assets before versioning; lazy load route-specific assets. Do not download large models/textures as part of Task 1.9. Keep public asset paths stable and avoid runtime dependence on paid third-party asset/CDN services.

## Performance budget policy

Existing project web performance targets remain the page-level baseline: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1, and Lighthouse target ≥90 from project requirements. These are targets to validate against real builds and devices, not measured results here. Graphics budgets are provisional until a minimal scene is implemented and profiled.

Proposed acceptance dimensions: route-specific JS increase, first-use scene chunk, GPU frame time, frame stability, draw calls, triangles/points, DPR, memory after repeated mount/unmount, time to static fallback, and context restore. Report p50/p95 on representative low/mid/high devices. Keep ordinary reading routes and Focus free from WebGL initialization; keep graphics out of the server bundle where possible.

## Bundle strategy

Split client graphics by route/feature. Load the intro/home scene only for eligible homepage visits; Lab and Journal graphics load only when selected. Avoid importing Three.js from root layouts, shared UI, server data modules, or every content route. Inspect production bundle composition before release. Do not claim “not downloaded” solely because a component is conditionally mounted; confirm actual chunk behavior under the installed Next.js bundler. Avoid unnecessary helper libraries and postprocessing packages.

## Cloudflare compatibility

WebGL rendering and shader execution happen in the visitor's browser/GPU. Cloudflare Workers serve route output, static chunks, and data; they do not render the canvas or run a frame loop. Keep server code independent of `window`, `WebGLRenderingContext`, and browser-only libraries. Static content and a usable fallback must work when GPU is unavailable. Do not add paid services, per-frame database operations, or server-rendered GPU assumptions. OpenNext documentation describes adapting the Next build to Workers and plan-specific Worker bundle limits; recheck current adapter/runtime/size constraints before implementation/deployment. This is not a deployment compatibility test.

