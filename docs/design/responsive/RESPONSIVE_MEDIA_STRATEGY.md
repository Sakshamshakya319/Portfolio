# Responsive Image and Media Strategy

Use intrinsic dimensions/aspect ratio to reserve layout space, responsive `srcset`/`sizes` or approved Next Image behavior, compressed formats where the source/browser path supports them, and alt text based on content purpose. Decorative imagery receives empty alternative text; meaningful diagrams have a text equivalent.

- Eager-load only the actual initial LCP asset; lazy-load below-fold media and demos.
- Provide static hero and WebGL fallback assets at the needed responsive sizes; no paid transform service or R2 is assumed.
- Avoid layout shift with width/height or aspect ratio; captions remain in normal flow.
- Avoid fetching large variants on slow networks where a smaller representation is sufficient; optional preview remains understandable.
- Do not put meaningful text in raster images. SVGs are suitable for lightweight diagrams and motifs where appropriate.
- Production media delivery must confirm adapter behavior. Next image defaults and worker runtime support are not assumed; OpenNext Cloudflare documents its image optimization integration with Cloudflare Images, which may incur a separate service decision. No such service is authorized by this task.

Research checked 2026-11-29: [OpenNext Cloudflare image guide](https://opennext.js.org/cloudflare/howtos/image). Use static assets or a later approved strategy until runtime and cost are verified.
