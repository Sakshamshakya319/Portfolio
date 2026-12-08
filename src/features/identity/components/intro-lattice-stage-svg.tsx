import type { IntroSceneId } from "../intro/state";

function stageAtLeast(sceneId: IntroSceneId, target: IntroSceneId): boolean {
  const order: readonly IntroSceneId[] = [
    "arrival",
    "hello",
    "greeting-hi",
    "greeting-fr",
    "greeting-ja",
    "from-thought",
    "always-building",
    "homepage-reveal",
  ];
  return order.indexOf(sceneId) >= order.indexOf(target);
}

/**
 * Progressive architectural lattice motif transitioning from point of light to full polyhedral identity.
 */
export function IntroLatticeStageSvg({
  sceneId,
  reducedMotion,
}: Readonly<{
  sceneId: IntroSceneId;
  reducedMotion: boolean;
}>) {
  const showCoordinateField = stageAtLeast(sceneId, "from-thought");
  const showFullLattice = stageAtLeast(sceneId, "always-building");

  return (
    <svg
      aria-hidden="true"
      className="h-auto w-full max-w-[300px] text-accent-graphic sm:max-w-[340px]"
      fill="none"
      viewBox="0 0 360 360"
    >
      <defs>
        <radialGradient id="intro-core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="currentColor" stopOpacity={showFullLattice ? "0.26" : "0.22"} />
          <stop offset="65%" stopColor="currentColor" stopOpacity="0.06" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="intro-facet-fill" x1="18%" y1="12%" x2="82%" y2="88%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.20" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      <circle
        className={reducedMotion ? undefined : "transition-opacity duration-300"}
        cx="180"
        cy="180"
        fill="url(#intro-core-glow)"
        opacity={showCoordinateField ? 1 : 0.78}
        r={showCoordinateField ? 146 : 96}
      />

      {/* Minimal horizon ring & axis */}
      <circle
        className={reducedMotion ? undefined : "transition-opacity duration-300"}
        cx="180"
        cy="180"
        opacity={showCoordinateField ? 0.34 : 0.14}
        r={showCoordinateField ? 142 : 48}
        stroke="currentColor"
        strokeDasharray="3 6"
        strokeWidth="1"
      />
      <circle
        className={reducedMotion ? undefined : "transition-opacity duration-300"}
        cx="180"
        cy="180"
        opacity={showCoordinateField ? 0.22 : 0}
        r="98"
        stroke="currentColor"
        strokeWidth="1"
      />
      <line
        opacity={showCoordinateField ? 0.2 : 0.08}
        stroke="currentColor"
        strokeWidth="1"
        x1="20"
        x2="340"
        y1="180"
        y2="180"
      />
      <line
        opacity={showCoordinateField ? 0.2 : 0.08}
        stroke="currentColor"
        strokeWidth="1"
        x1="180"
        x2="180"
        y1="20"
        y2="340"
      />

      {/* Scene 04 (From Thought to Creation): Outer coordinate hull */}
      <polygon
        className={reducedMotion ? undefined : "transition-opacity duration-300"}
        fill={showFullLattice ? "url(#intro-facet-fill)" : "none"}
        opacity={showCoordinateField ? 0.85 : 0}
        points="180,44 294,108 294,252 180,316 66,252 66,108"
        stroke="var(--color-text-primary)"
        strokeOpacity="0.68"
        strokeWidth="1.25"
      />

      {/* Scene 05 (Always Building): Inner polyhedral facets and struts */}
      <g
        className={reducedMotion ? undefined : "transition-opacity duration-300"}
        opacity={showFullLattice ? 1 : 0}
      >
        <polygon
          fill="currentColor"
          fillOpacity="0.12"
          points="180,44 252,148 108,148"
          stroke="currentColor"
          strokeOpacity="0.72"
          strokeWidth="1.1"
        />
        <polygon
          fill="currentColor"
          fillOpacity="0.16"
          points="108,148 252,148 180,264"
          stroke="currentColor"
          strokeOpacity="0.92"
          strokeWidth="1.35"
        />
        <polygon
          points="180,316 252,148 294,252"
          stroke="currentColor"
          strokeOpacity="0.52"
          strokeWidth="1"
        />
        <polygon
          points="180,316 108,148 66,252"
          stroke="currentColor"
          strokeOpacity="0.52"
          strokeWidth="1"
        />
        <path
          d="M180 44 L180 316 M66 108 L252 148 M294 108 L108 148 M66 108 L180 264 M294 108 L180 264 M66 252 L180 264 M294 252 L180 264"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
      </g>

      {/* Arrival point of light */}
      <circle
        cx="180"
        cy="180"
        fill="var(--color-text-primary)"
        opacity={showFullLattice ? 0.35 : 0.95}
        r={showCoordinateField ? 3 : 5}
        stroke="currentColor"
        strokeWidth="1.5"
      />

      {/* Coordinate perimeter vertices */}
      <g
        className={reducedMotion ? undefined : "transition-opacity duration-300"}
        fill="var(--color-bg-surface)"
        opacity={showCoordinateField ? 1 : 0}
        stroke="var(--color-text-primary)"
        strokeWidth="1.5"
      >
        <circle cx="180" cy="44" r="3.5" />
        <circle cx="294" cy="108" r="3.5" />
        <circle cx="294" cy="252" r="3.5" />
        <circle cx="180" cy="316" r="3.5" />
        <circle cx="66" cy="252" r="3.5" />
        <circle cx="66" cy="108" r="3.5" />
      </g>

      {/* Inner lattice vertices */}
      <g
        className={reducedMotion ? undefined : "transition-opacity duration-300"}
        fill="var(--color-text-primary)"
        opacity={showFullLattice ? 1 : 0}
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="108" cy="148" r="3.5" />
        <circle cx="252" cy="148" r="3.5" />
        <circle cx="180" cy="264" r="4" />
      </g>
    </svg>
  );
}
