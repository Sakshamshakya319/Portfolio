"use client";

import { useState } from "react";

type Vec3 = readonly [number, number, number];

const BASE_VERTICES: readonly Vec3[] = [
  [0, -1.15, 0],
  [0.95, -0.35, 0.25],
  [0.55, 0.35, 0.92],
  [-0.55, 0.35, 0.92],
  [-0.95, -0.35, 0.25],
  [0, 1.15, 0],
  [0.62, -0.32, -0.82],
  [-0.62, -0.32, -0.82],
  [0, 0.42, -0.95],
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

function projectVertex(vertex: Vec3, yawDeg: number, pitchDeg: number) {
  const yaw = (yawDeg * Math.PI) / 180;
  const pitch = (pitchDeg * Math.PI) / 180;

  const [x0, y0, z0] = vertex;

  // Rotate around Y
  const x1 = x0 * Math.cos(yaw) + z0 * Math.sin(yaw);
  const z1 = -x0 * Math.sin(yaw) + z0 * Math.cos(yaw);

  // Rotate around X
  const y2 = y0 * Math.cos(pitch) - z1 * Math.sin(pitch);
  const z2 = y0 * Math.sin(pitch) + z1 * Math.cos(pitch);

  const perspective = 3.2 / (3.2 - z2);
  return {
    x: 180 + x1 * 102 * perspective,
    y: 180 + y2 * 102 * perspective,
    depth: z2,
  };
}

/**
 * Pure TypeScript / SVG geometric projection explorer for the Polyhedral Lattice motif.
 */
export function LatticeExplorer() {
  const [yawDeg, setYawDeg] = useState(28);
  const [pitchDeg, setPitchDeg] = useState(14);
  const [showInnerCore, setShowInnerCore] = useState(true);

  const projected = BASE_VERTICES.map((vertex) =>
    projectVertex(vertex, yawDeg, pitchDeg),
  );

  return (
    <div className="grid gap-8 rounded-sm border border-border-subtle bg-bg-surface p-6 lg:grid-cols-12 lg:p-8">
      <div className="flex items-center justify-center rounded-sm border border-border-subtle bg-bg-sunken p-4 lg:col-span-7">
        <svg
          aria-label={`Interactive Polyhedral Lattice wireframe rotated to azimuth ${yawDeg} degrees and tilt ${pitchDeg} degrees`}
          className="h-auto w-full max-w-[360px] text-accent-primary"
          fill="none"
          role="img"
          viewBox="0 0 360 360"
        >
          <circle
            cx="180"
            cy="180"
            r="146"
            stroke="currentColor"
            strokeDasharray="3 6"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          {showInnerCore ? (
            <polygon
              fill="currentColor"
              fillOpacity="0.11"
              points={`${projected[2].x},${projected[2].y} ${projected[3].x},${projected[3].y} ${projected[5].x},${projected[5].y}`}
              stroke="currentColor"
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
          ) : null}

          {EDGES.map(([a, b], index) => {
            const va = projected[a];
            const vb = projected[b];
            const avgDepth = (va.depth + vb.depth) / 2;
            const opacity = Math.max(0.22, Math.min(0.95, 0.56 + avgDepth * 0.28));

            return (
              <line
                key={`${a}-${b}-${index}`}
                stroke="currentColor"
                strokeOpacity={opacity.toFixed(2)}
                strokeWidth={avgDepth > 0 ? "1.4" : "1"}
                x1={va.x.toFixed(1)}
                x2={vb.x.toFixed(1)}
                y1={va.y.toFixed(1)}
                y2={vb.y.toFixed(1)}
              />
            );
          })}

          {projected.map((pt, index) => (
            <circle
              key={index}
              cx={pt.x.toFixed(1)}
              cy={pt.y.toFixed(1)}
              fill="#f0f4f8"
              r={pt.depth > 0.25 ? "4" : "3"}
              stroke="currentColor"
              strokeWidth="1.4"
            />
          ))}
        </svg>
      </div>

      <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
        <div className="space-y-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-text-primary">
              Projection Controls
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Adjust orientation parameters to inspect vertex perspective and depth attenuation without GPU shaders.
            </p>
          </div>

          <label className="block space-y-2">
            <span className="flex justify-between text-xs font-medium text-text-secondary">
              <span>Azimuth Rotation</span>
              <span className="font-mono tabular-nums text-accent-hover">{yawDeg}°</span>
            </span>
            <input
              className="h-2 w-full cursor-pointer accent-[var(--color-accent-primary)]"
              max={360}
              min={0}
              onChange={(event) => setYawDeg(Number(event.target.value))}
              type="range"
              value={yawDeg}
            />
          </label>

          <label className="block space-y-2">
            <span className="flex justify-between text-xs font-medium text-text-secondary">
              <span>Elevation Tilt</span>
              <span className="font-mono tabular-nums text-accent-hover">{pitchDeg}°</span>
            </span>
            <input
              className="h-2 w-full cursor-pointer accent-[var(--color-accent-primary)]"
              max={60}
              min={-60}
              onChange={(event) => setPitchDeg(Number(event.target.value))}
              type="range"
              value={pitchDeg}
            />
          </label>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              aria-pressed={showInnerCore}
              className={`min-h-11 rounded-sm border px-4 py-2 text-sm font-medium transition-colors ${
                showInnerCore
                  ? "border-accent-primary bg-accent-muted text-text-primary"
                  : "border-border-default bg-bg-base text-text-secondary hover:text-text-primary"
              }`}
              onClick={() => setShowInnerCore((prev) => !prev)}
              type="button"
            >
              {showInnerCore ? "Hide Facet Fill" : "Show Facet Fill"}
            </button>
            <button
              className="min-h-11 rounded-sm border border-border-default bg-bg-base px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
              onClick={() => {
                setYawDeg(28);
                setPitchDeg(14);
                setShowInnerCore(true);
              }}
              type="button"
            >
              Reset
            </button>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 border-t border-border-subtle pt-4 font-mono text-xs">
          <div>
            <dt className="text-text-tertiary">Vertices</dt>
            <dd className="mt-0.5 text-text-primary tabular-nums">{BASE_VERTICES.length}</dd>
          </div>
          <div>
            <dt className="text-text-tertiary">Struts</dt>
            <dd className="mt-0.5 text-text-primary tabular-nums">{EDGES.length}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
