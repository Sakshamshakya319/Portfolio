export type LabStatus = "Interactive" | "Concept";

export type LabExperiment = Readonly<{
  slug: string;
  title: string;
  tagline: string;
  status: LabStatus;
  kind: "lattice" | "oklch" | "webgl-concept";
  summary: string;
  notes: readonly string[];
  stack: readonly string[];
}>;

export const LAB_EXPERIMENTS: readonly LabExperiment[] = [
  {
    slug: "polyhedral-lattice",
    title: "Polyhedral Lattice Projection",
    tagline: "Interactive vector projection of the signature motif with live azimuth tilt, triangulation depth, and vertex telemetry.",
    status: "Interactive",
    kind: "lattice",
    summary:
      "A direct mathematical SVG projection exploring how an octahedron-icosahedron wireframe responds to controlled azimuthal rotation, strut density toggles, and reduced-motion constraints without heavy WebGL overhead.",
    notes: [
      "Zero external 3D runtime dependencies — computed with deterministic trigonometric projection in pure TypeScript.",
      "Accessible button and slider controls allow keyboard inspection of rotation angle and layer visibility.",
      "Automatically settles cleanly when reduced-motion preferences are enabled.",
    ],
    stack: ["TypeScript Geometry", "SVG Vector Engine", "Accessible Controls"],
  },
  {
    slug: "oklch-surface-contrast",
    title: "Obsidian OKLCH Surface Inspector",
    tagline: "Interactive surface hierarchy and typography pairing lab built directly on the application's CSS custom properties.",
    status: "Interactive",
    kind: "oklch",
    summary:
      "Inspect how the four Obsidian surface tiers, hairline borders, and accent highlights pair with display, body, serif, and monospace samples at real component density.",
    notes: [
      "Reads and demonstrates live token semantics without altering global application theme state.",
      "Tests legibility across small UI copy, lead paragraphs, and code fragments.",
    ],
    stack: ["CSS Custom Properties", "OKLCH Color Space", "Tailwind v4"],
  },
  {
    slug: "procedural-vertex-field",
    title: "Procedural Vertex Field (WebGL Study)",
    tagline: "Planned GPU shader study translating the Polyhedral Lattice into a lightweight WebGL2 edge wireframe.",
    status: "Concept",
    kind: "webgl-concept",
    summary:
      "Architectural exploration for rendering instanced lattice struts and pointer-damped parallax inside a strict frame-budget canvas with automatic fallback to static SVG geometry on constrained hardware.",
    notes: [
      "Documented as a planned Concept — no placeholder canvas or synthetic frame-rate numbers are simulated.",
      "Target constraints: frame-budget guard, device-capability probe, and instant reduced-motion fallback.",
    ],
    stack: ["WebGL2 (Planned)", "GLSL Shaders (Planned)", "Progressive Enhancement"],
  },
];

export function getAllExperiments(): readonly LabExperiment[] {
  return LAB_EXPERIMENTS;
}

export function getExperimentBySlug(slug: string): LabExperiment | undefined {
  return LAB_EXPERIMENTS.find((experiment) => experiment.slug === slug);
}
