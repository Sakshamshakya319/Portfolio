"use client";

import { motion, useReducedMotion } from "motion/react";

const LATTICE_EDGES = [
  "M200 44 L334 128 L334 272 L200 356 L66 272 L66 128 Z",
  "M200 44 L268 176 L200 356 L132 176 Z",
  "M66 128 L200 176 L334 128",
  "M66 272 L200 224 L334 272",
  "M132 176 L268 176",
  "M118 88 L282 88 L282 312 L118 312 Z",
  "M200 22 L200 378",
  "M36 200 L364 200",
] as const;

const LATTICE_NODES = [
  { cx: 200, cy: 44, accent: true },
  { cx: 334, cy: 128, accent: false },
  { cx: 334, cy: 272, accent: false },
  { cx: 200, cy: 356, accent: true },
  { cx: 66, cy: 272, accent: false },
  { cx: 66, cy: 128, accent: false },
  { cx: 200, cy: 176, accent: true },
  { cx: 200, cy: 224, accent: false },
  { cx: 132, cy: 176, accent: false },
  { cx: 268, cy: 176, accent: false },
] as const;

/**
 * Lightweight architectural vector composition echoing the Living Portfolio
 * Evolving Polyhedral Lattice motif with reduced-motion equilibrium support.
 */
export function AuthLatticeArtwork() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle architectural coordinate hairlines */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f7f6f2 1px, transparent 1px), linear-gradient(to bottom, #f7f6f2 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Soft warm radial luminance anchored top-right inside dark charcoal plane */}
      <div
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(217, 77, 36, 0.48) 0%, transparent 70%)",
        }}
      />

      {/* Precision geometric lattice SVG */}
      <motion.svg
        animate={
          prefersReducedMotion
            ? undefined
            : {
                rotate: [0, 6, 0, -6, 0],
              }
        }
        className="absolute -bottom-16 -right-12 h-[440px] w-[440px] opacity-80 xl:-right-8 xl:h-[500px] xl:w-[500px]"
        fill="none"
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 28,
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY,
              }
        }
        viewBox="0 0 400 400"
      >
        <circle
          cx="200"
          cy="200"
          opacity="0.14"
          r="168"
          stroke="#F7F6F2"
          strokeDasharray="3 7"
          strokeWidth="1"
        />
        <circle
          cx="200"
          cy="200"
          opacity="0.1"
          r="116"
          stroke="#F7F6F2"
          strokeWidth="1"
        />

        {LATTICE_EDGES.map((pathD, index) => (
          <motion.path
            d={pathD}
            initial={prefersReducedMotion ? { pathLength: 1, opacity: 0.24 } : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: index < 2 ? 0.34 : 0.18 }}
            key={pathD}
            stroke="#F7F6F2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={index < 2 ? 1.25 : 0.9}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 1.25,
                    delay: 0.08 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
          />
        ))}

        {LATTICE_NODES.map((node, index) => (
          <motion.circle
            animate={
              prefersReducedMotion
                ? { opacity: node.accent ? 0.92 : 0.42 }
                : {
                    opacity: node.accent ? [0.75, 1, 0.75] : 0.42,
                    scale: node.accent ? [1, 1.18, 1] : 1,
                  }
            }
            cx={node.cx}
            cy={node.cy}
            fill={node.accent ? "#D94D24" : "#F7F6F2"}
            key={`${node.cx}-${node.cy}`}
            r={node.accent ? 3.5 : 2}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 4.5,
                    delay: index * 0.25,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }
            }
          />
        ))}
      </motion.svg>
    </div>
  );
}
