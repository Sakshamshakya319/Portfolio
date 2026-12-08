"use client";

import gsap from "gsap";
import { MotionConfig, motion } from "motion/react";
import { type ReactNode, useEffect, useRef } from "react";

/**
 * GSAP editorial entrance choreographer scoped strictly to hero display elements.
 * Keeps initial render fully readable (never traps content at opacity 0) and triggers
 * a crisp staggered reveal after the intro overlay clears, respecting reduced motion.
 */
export function EditorialHeroReveal({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) {
      return;
    }

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      return;
    }

    let hasAnimated = false;
    let ctx: gsap.Context | null = null;
    let observer: MutationObserver | null = null;

    const runReveal = () => {
      if (hasAnimated || !scope) {
        return;
      }
      hasAnimated = true;

      ctx = gsap.context(() => {
        gsap.from(".hero-reveal-item", {
          y: 16,
          opacity: 0.01,
          duration: 0.65,
          stagger: 0.065,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }, scope);
    };

    const shell = document.getElementById("public-app-shell");
    if (!shell || shell.getAttribute("data-intro-active") !== "true") {
      runReveal();
    } else if (typeof MutationObserver === "function") {
      observer = new MutationObserver(() => {
        if (shell.getAttribute("data-intro-active") !== "true") {
          observer?.disconnect();
          runReveal();
        }
      });
      observer.observe(shell, {
        attributes: true,
        attributeFilter: ["data-intro-active"],
      });
    }

    return () => {
      observer?.disconnect();
      ctx?.revert();
    };
  }, []);

  return <div ref={scopeRef}>{children}</div>;
}

/**
 * Lightweight Motion card surface providing tactile editorial hover lift
 * while deferring unconditionally to OS reduced-motion preferences.
 */
export function EditorialMotionSurface({
  children,
  className,
}: Readonly<{
  children: ReactNode;
  className?: string;
}>) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -3 }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
