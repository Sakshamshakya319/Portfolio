"use client";

import { type PointerEvent, useState } from "react";

type Vec3 = readonly [number, number, number];

const BASE_VERTICES: readonly Vec3[] = [
  [0, -1.16, 0],
  [0.98, -0.34, 0.28],
  [0.56, 0.36, 0.94],
  [-0.56, 0.36, 0.94],
  [-0.98, -0.34, 0.28],
  [0, 1.16, 0],
  [0.64, -0.34, -0.84],
  [-0.64, -0.34, -0.84],
  [0, 0.44, -0.98],
];

const EDGES: readonly (readonly [number, number])[] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 6],
  [0, 7],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 7],
  [7, 6],
  [6, 1],
  [1, 5],
  [2, 5],
  [3, 5],
  [4, 5],
  [6, 8],
  [7, 8],
  [5, 8],
  [1, 8],
  [4, 8],
];

function projectPoint(vertex: Vec3, yawDeg: number, pitchDeg: number) {
  const yaw = (yawDeg * Math.PI) / 180;
  const pitch = (pitchDeg * Math.PI) / 180;

  const [x0, y0, z0] = vertex;

  const x1 = x0 * Math.cos(yaw) + z0 * Math.sin(yaw);
  const z1 = -x0 * Math.sin(yaw) + z0 * Math.cos(yaw);

  const y2 = y0 * Math.cos(pitch) - z1 * Math.sin(pitch);
  const z2 = y0 * Math.sin(pitch) + z1 * Math.cos(pitch);

  const perspective = 3.3 / (3.3 - z2);
  return {
    x: 200 + x1 * 118 * perspective,
    y: 200 + y2 * 118 * perspective,
    depth: z2,
  };
}

const DEFAULT_TILT = { yaw: 26, pitch: 12 };

/**
 * Interactive, theme-aware SVG projection of the Evolving Polyhedral Lattice motif.
 * Responds to subtle pointer tilt while resting cleanly when reduced motion is preferred.
 */
export function PolyhedralLatticeSvg() {
  const [tilt, setTilt] = useState(DEFAULT_TILT);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      yaw: Math.round(DEFAULT_TILT.yaw + nx * 28),
      pitch: Math.round(DEFAULT_TILT.pitch - ny * 18),
    });
  };

  const resetTilt = () => setTilt(DEFAULT_TILT);

  const projected = BASE_VERTICES.map((vertex) =>
    projectPoint(vertex, tilt.yaw, tilt.pitch),
  );

  return (
    <div
      aria-hidden="true"
      className="relative flex w-full max-w-[290px] items-center justify-center select-none sm:max-w-[360px] lg:max-w-[440px]"
      onPointerLeave={resetTilt}
      onPointerMove={handlePointerMove}
    >
      <svg
        className="lattice-ambient-float relative h-auto w-full text-text-primary transition-transform duration-300 ease-out"
        fill="none"
        viewBox="0 0 400 400"
      >
        <defs>
          <radialGradient id="hero-lattice-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--color-accent-graphic)" stopOpacity="0.14" />
            <stop offset="65%" stopColor="var(--color-accent-graphic)" stopOpacity="0.03" />
            <stop offset="100%" stopColor="var(--color-accent-graphic)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="168" fill="url(#hero-lattice-halo)" />

        <circle
          cx="200"
          cy="200"
          r="156"
          stroke="var(--color-border-strong)"
          strokeDasharray="2 8"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle
          cx="200"
          cy="200"
          r="108"
          stroke="var(--color-border-default)"
          strokeOpacity="0.55"
          strokeWidth="1"
        />

        {/* Illuminated inner core facet */}
        <polygon
          fill="var(--color-accent-graphic)"
          fillOpacity="0.1"
          points={`${projected[2].x.toFixed(1)},${projected[2].y.toFixed(1)} ${projected[3].x.toFixed(1)},${projected[3].y.toFixed(1)} ${projected[5].x.toFixed(1)},${projected[5].y.toFixed(1)}`}
          stroke="var(--color-accent-graphic)"
          strokeOpacity="0.72"
          strokeWidth="1.25"
        />
        <polygon
          fill="var(--color-accent-graphic)"
          fillOpacity="0.05"
          points={`${projected[0].x.toFixed(1)},${projected[0].y.toFixed(1)} ${projected[2].x.toFixed(1)},${projected[2].y.toFixed(1)} ${projected[3].x.toFixed(1)},${projected[3].y.toFixed(1)}`}
          stroke="var(--color-border-strong)"
          strokeOpacity="0.55"
          strokeWidth="1"
        />

        {/* Projected lattice struts with depth-weighted stroke opacity */}
        {EDGES.map(([a, b], index) => {
          const va = projected[a];
          const vb = projected[b];
          const depth = (va.depth + vb.depth) / 2;
          const opacity = Math.max(0.28, Math.min(0.92, 0.54 + depth * 0.28));

          return (
            <line
              key={`${a}-${b}-${index}`}
              stroke="currentColor"
              strokeOpacity={opacity.toFixed(2)}
              strokeWidth={depth > 0.1 ? "1.45" : "1"}
              x1={va.x.toFixed(1)}
              x2={vb.x.toFixed(1)}
              y1={va.y.toFixed(1)}
              y2={vb.y.toFixed(1)}
            />
          );
        })}

        {/* Primary vertex nodes */}
        {projected.map((pt, index) => (
          <circle
            key={index}
            cx={pt.x.toFixed(1)}
            cy={pt.y.toFixed(1)}
            fill="var(--color-bg-surface)"
            r={pt.depth > 0.2 ? "4" : "2.8"}
            stroke={index % 3 === 0 ? "var(--color-accent-graphic)" : "currentColor"}
            strokeWidth="1.5"
          />
        ))}
      </svg>
    </div>
  );
}
