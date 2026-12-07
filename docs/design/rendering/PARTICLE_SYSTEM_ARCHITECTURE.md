# Procedural Particle System Architecture

## Data and ownership

Use one or a small number of `BufferGeometry` point batches with typed position, seed/phase, size, and optional color attributes. Seed generation deterministically from a versioned scene seed so screenshots, tests, and hydration fallbacks can reproduce the same layout. Generate on scene setup or a worker only if measured setup cost warrants it; never allocate arrays, vectors, materials, or closures per frame.

At low counts, update positions with bounded CPU work in `useFrame`. At higher counts, keep static attributes and move small deterministic changes into vertex shader uniforms. GPU simulation/compute is not the default: WebGL portability, memory, lifecycle, and debugging costs need measured evidence. No particle is an interactive target unless it has an equivalent accessible DOM control.

```mermaid
flowchart LR
  Seed[Versioned seed + quality profile] --> Build[One-time deterministic attribute build]
  Build --> Buffers[Reusable typed buffers]
  Theme[Theme profile] --> Uniforms[Small uniform set]
  State[Named lattice state] --> Uniforms
  Delta[Bounded delta / phase] -->|optional CPU tier| Buffers
  Buffers --> Shader[Vertex transform + fragment appearance]
  Uniforms --> Shader
  Shader --> Draw[One points draw call per compatible batch]
  Hidden[Visibility / pause] -->|suspend| Draw
```

Quality policy may reduce count, size range, or motion amplitude; it must preserve the central silhouette and communicate the same state. Exact count/attribute layouts remain profile candidates until profiling.

