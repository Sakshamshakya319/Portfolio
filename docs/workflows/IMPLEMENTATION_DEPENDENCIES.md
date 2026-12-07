# Implementation Dependencies

```mermaid
flowchart TD
  A[Task 1.3 creative review] --> B[Phase 2 scaffold and route baseline]
  B --> C[OpenNext + Wrangler local compatibility spike]
  C --> D[D1 / Drizzle schema and migration proof]
  A --> E[Token, theme and font implementation]
  B --> E
  C --> F[Workers security boundary and Access JWT]
  D --> G[Content model and CMS]
  F --> G
  E --> H[Public identity and contact intake]
  G --> H
  C --> I[WebGL compatibility and budgets]
  E --> I
  I --> J[Intro and route-scoped creative scenes]
  G --> K[Projects, journal and activity]
  F --> K
  G --> L[Guestbook P2]
  F --> L
  H --> M[QA, cache and production gate]
  J --> M
  K --> M
  L --> M
```

The OpenNext spike precedes persistent schema and creative-stack commitments because adapter/runtime behavior affects server APIs, assets, cache and bundle decisions. User approval gates the selected creative identity. Security gates all private CMS and public user-generated content.
