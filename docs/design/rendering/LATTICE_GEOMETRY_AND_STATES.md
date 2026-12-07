# Evolving Polyhedral Lattice: Geometry and Visual States

## Geometry strategy

Treat the motif as a dual polyhedral construction: an icosahedral node/edge framework paired with a dodecahedral face/cage expression around an illuminated particle core. Topology and vertex/edge correspondence remain stable across authored states; morphing changes positions, visibility, material response, and restrained particle distribution, not index order or buffer identity. Generate deterministic geometry once per profile, use typed `BufferGeometry` attributes, precompute stable correspondence maps, and reuse buffers. Avoid rebuilding geometry each frame.

Choose a fixed subdivision/vertex budget for the chosen tier and preserve silhouette under reduced quality by reducing secondary detail first. Avoid asserting that a mathematically dual pair automatically shares directly morph-compatible vertex ordering; correspondence must be authored/generated and verified before implementation. If topology correspondence cannot be proven, cross-fade two low-cost representations rather than create invalid triangles.

## Visual state contract

Named conceptual states: **Origin** (quiet seed), **Discovery** (sparse nodes reveal), **Construction** (edges assemble), **Transformation** (dual forms exchange emphasis), **Identity** (signature balanced lattice), **Editorial** (warm restrained accent), **Technical** (schematic linework), and **Static** (nonanimated fallback). States define semantic intent, not literal shader values. Theme changes select material profiles; they must not destroy the scene or alter topology. Reduced motion selects direct state snaps or a very short opacity transition only if allowed.

```mermaid
stateDiagram-v2
  Origin --> Discovery
  Discovery --> Construction
  Construction --> Transformation
  Transformation --> Identity
  Identity --> Editorial: Canvas / reading
  Identity --> Technical: Blueprint / Terminal
  Editorial --> Identity: homepage hero
  Technical --> Identity: homepage hero
  Origin --> Static: fallback / Focus / reduced
  Identity --> Static: capability lost
  Static --> Identity: explicit eligible retry
```

All transitions are interruptible and converge on a stable named state. Intro sequence timing and skip behavior are governed by [intro rendering integration](./INTRO_AND_HOMEPAGE_INTEGRATION.md), which defers to Task 1.6.

