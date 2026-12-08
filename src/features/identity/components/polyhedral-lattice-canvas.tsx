"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { PolyhedralLatticeSvg } from "./polyhedral-lattice-svg";

type PaletteProfile = Readonly<{
  outerWire: number;
  innerWire: number;
  coreSolid: number;
  coreEmissive: number;
  ringColor: number;
  nodePrimary: number;
  nodeAccent: number;
  particleColor: number;
  coreOpacity: number;
  wireOpacity: number;
}>;

const CANVAS_PROFILE: PaletteProfile = {
  outerWire: 0x262522,
  innerWire: 0xb93813,
  coreSolid: 0xf0ece1,
  coreEmissive: 0xd94d24,
  ringColor: 0xb0aba0,
  nodePrimary: 0x191917,
  nodeAccent: 0xd94d24,
  particleColor: 0x595851,
  coreOpacity: 0.72,
  wireOpacity: 0.78,
};

const OBSIDIAN_PROFILE: PaletteProfile = {
  outerWire: 0x818cf8,
  innerWire: 0xc7d2fe,
  coreSolid: 0x1e2238,
  coreEmissive: 0x4f46e5,
  ringColor: 0x6366f1,
  nodePrimary: 0xf8fafc,
  nodeAccent: 0x818cf8,
  particleColor: 0xa5b4fc,
  coreOpacity: 0.65,
  wireOpacity: 0.85,
};

function resolveActiveProfile(): { profile: PaletteProfile; suspended: boolean } {
  if (typeof document === "undefined") {
    return { profile: CANVAS_PROFILE, suspended: false };
  }
  const theme = (document.documentElement.getAttribute("data-theme") ?? "canvas").toLowerCase();
  if (theme === "focus") {
    return { profile: CANVAS_PROFILE, suspended: true };
  }
  return {
    profile: theme === "obsidian" ? OBSIDIAN_PROFILE : CANVAS_PROFILE,
    suspended: false,
  };
}

/**
 * Interactive WebGL2 Three.js sculpture of the Evolving Polyhedral Lattice motif.
 * Features a dual icosahedral wireframe + dodecahedral core, orbital drafting equator,
 * pointer-damped parallax, adaptive mobile particle density, visibility/offscreen pause,
 * and automatic SVG fallback on reduced motion, Focus theme, or WebGL context loss.
 */
export function PolyhedralLatticeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) {
      return;
    }

    const reducedMotionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setFallbackMode(true));
      return;
    }

    if (!renderer.capabilities.isWebGL2) {
      renderer.dispose();
      queueMicrotask(() => setFallbackMode(true));
      return;
    }

    const activeRenderer = renderer;
    const isNarrowViewport = window.innerWidth < 768;
    activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrowViewport ? 1.5 : 2));
    activeRenderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0, 6.2);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(3.5, 4.5, 5);
    const rimLight = new THREE.DirectionalLight(0xffece4, 0.65);
    rimLight.position.set(-4, -3, -2);
    scene.add(ambientLight, keyLight, rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const initialProfile = resolveActiveProfile().profile;

    // 1. Outer architectural icosahedral wireframe
    const outerSourceGeo = new THREE.IcosahedronGeometry(1.62, 1);
    const outerEdgesGeo = new THREE.EdgesGeometry(outerSourceGeo);
    const outerWireMat = new THREE.LineBasicMaterial({
      color: initialProfile.outerWire,
      transparent: true,
      opacity: initialProfile.wireOpacity,
    });
    const outerWireframe = new THREE.LineSegments(outerEdgesGeo, outerWireMat);
    rootGroup.add(outerWireframe);

    // Subtle vertex node points around the icosahedron
    const nodePositions = outerSourceGeo.attributes.position;
    const uniqueVertexCoords: number[] = [];
    const accentVertexCoords: number[] = [];
    const seenKeys = new Set<string>();
    for (let i = 0; i < nodePositions.count; i++) {
      const vx = nodePositions.getX(i);
      const vy = nodePositions.getY(i);
      const vz = nodePositions.getZ(i);
      const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        if (seenKeys.size % 5 === 0) {
          accentVertexCoords.push(vx, vy, vz);
        } else {
          uniqueVertexCoords.push(vx, vy, vz);
        }
      }
    }

    const primaryNodesGeo = new THREE.BufferGeometry();
    primaryNodesGeo.setAttribute("position", new THREE.Float32BufferAttribute(uniqueVertexCoords, 3));
    const primaryNodesMat = new THREE.PointsMaterial({
      color: initialProfile.nodePrimary,
      size: 0.075,
      sizeAttenuation: true,
    });
    const primaryNodes = new THREE.Points(primaryNodesGeo, primaryNodesMat);
    rootGroup.add(primaryNodes);

    const accentNodesGeo = new THREE.BufferGeometry();
    accentNodesGeo.setAttribute("position", new THREE.Float32BufferAttribute(accentVertexCoords, 3));
    const accentNodesMat = new THREE.PointsMaterial({
      color: initialProfile.nodeAccent,
      size: 0.115,
      sizeAttenuation: true,
    });
    const accentNodes = new THREE.Points(accentNodesGeo, accentNodesMat);
    rootGroup.add(accentNodes);

    // 2. Inner dual dodecahedral wireframe + sculpted core
    const innerSourceGeo = new THREE.DodecahedronGeometry(0.98, 0);
    const innerEdgesGeo = new THREE.EdgesGeometry(innerSourceGeo);
    const innerWireMat = new THREE.LineBasicMaterial({
      color: initialProfile.innerWire,
      transparent: true,
      opacity: 0.72,
    });
    const innerWireframe = new THREE.LineSegments(innerEdgesGeo, innerWireMat);
    rootGroup.add(innerWireframe);

    const coreGeo = new THREE.IcosahedronGeometry(0.68, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: initialProfile.coreSolid,
      emissive: initialProfile.coreEmissive,
      emissiveIntensity: 0.18,
      roughness: 0.55,
      metalness: 0.08,
      transparent: true,
      opacity: initialProfile.coreOpacity,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // 3. Architectural orbital ring
    const ringGeo = new THREE.TorusGeometry(2.15, 0.008, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: initialProfile.ringColor,
      transparent: true,
      opacity: 0.48,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.38;
    ringMesh.rotation.y = Math.PI * 0.14;
    rootGroup.add(ringMesh);

    // 4. Orbital particle constellation (adaptive density)
    const particleCount = isNarrowViewport ? 64 : 130;
    const particleCoords = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.05 + (i % 5) * 0.17;
      particleCoords[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particleCoords[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particleCoords[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particleCoords, 3));
    const particleMat = new THREE.PointsMaterial({
      color: initialProfile.particleColor,
      size: 0.04,
      transparent: true,
      opacity: 0.52,
      sizeAttenuation: true,
    });
    const particleField = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particleField);

    const applyThemeColors = () => {
      const { profile, suspended } = resolveActiveProfile();
      if (suspended) {
        setFallbackMode(true);
        return;
      }
      outerWireMat.color.setHex(profile.outerWire);
      outerWireMat.opacity = profile.wireOpacity;
      innerWireMat.color.setHex(profile.innerWire);
      coreMat.color.setHex(profile.coreSolid);
      coreMat.emissive.setHex(profile.coreEmissive);
      coreMat.opacity = profile.coreOpacity;
      ringMat.color.setHex(profile.ringColor);
      primaryNodesMat.color.setHex(profile.nodePrimary);
      accentNodesMat.color.setHex(profile.nodeAccent);
      particleMat.color.setHex(profile.particleColor);
    };

    const syncViewportSize = () => {
      const width = Math.max(container.clientWidth, 240);
      const height = Math.max(container.clientHeight, 240);
      activeRenderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    syncViewportSize();

    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let currentYaw = 0.25;
    let currentPitch = 0.14;
    let isInViewport = true;
    let isDisposed = false;
    let rafId: number | null = null;
    let lastTick = performance.now();

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      pointerTargetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.9;
      pointerTargetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.6;
    };

    const handlePointerLeave = () => {
      pointerTargetX = 0;
      pointerTargetY = 0;
    };

    const shouldRender = () => {
      if (isDisposed || !isInViewport || document.visibilityState === "hidden") {
        return false;
      }
      const shell = document.getElementById("public-app-shell");
      if (shell?.getAttribute("data-intro-active") === "true") {
        return false;
      }
      return true;
    };

    const renderLoop = (now: number) => {
      rafId = null;
      if (!shouldRender()) {
        return;
      }

      const delta = Math.min((now - lastTick) / 1000, 0.05);
      lastTick = now;

      const damping = 1 - Math.exp(-6.5 * delta);
      currentYaw += (pointerTargetX - currentYaw) * damping;
      currentPitch += (pointerTargetY - currentPitch) * damping;

      const scrollTilt = Math.min(window.scrollY / 900, 0.45);

      rootGroup.rotation.y += 0.22 * delta;
      rootGroup.rotation.x = 0.18 + currentPitch * 0.55 + scrollTilt * 0.35;
      rootGroup.rotation.z = -0.06 + currentYaw * 0.35;

      innerWireframe.rotation.y -= 0.34 * delta;
      innerWireframe.rotation.x += 0.18 * delta;
      coreMesh.rotation.y += 0.26 * delta;
      particleField.rotation.y -= 0.09 * delta;

      activeRenderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const ensureLoop = () => {
      if (rafId === null && shouldRender()) {
        lastTick = performance.now();
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    // Draw initial frame synchronously so the sculpture is sharp on first reveal.
    activeRenderer.render(scene, camera);
    ensureLoop();

    const resizeObserver =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(() => {
            syncViewportSize();
            if (shouldRender()) {
              activeRenderer.render(scene, camera);
            }
          })
        : null;
    resizeObserver?.observe(container);

    const intersectionObserver =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(
            (entries) => {
              isInViewport = entries[0]?.isIntersecting ?? true;
              if (isInViewport) {
                ensureLoop();
              }
            },
            { threshold: 0.05 },
          )
        : null;
    intersectionObserver?.observe(container);

    const themeObserver =
      typeof MutationObserver === "function"
        ? new MutationObserver(() => {
            applyThemeColors();
            ensureLoop();
          })
        : null;
    themeObserver?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const shellElement = document.getElementById("public-app-shell");
    const shellObserver =
      typeof MutationObserver === "function" && shellElement
        ? new MutationObserver(() => ensureLoop())
        : null;
    if (shellElement && shellObserver) {
      shellObserver.observe(shellElement, {
        attributes: true,
        attributeFilter: ["data-intro-active"],
      });
    }

    const handleVisibility = () => ensureLoop();
    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setFallbackMode(true);
      }
    };
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setFallbackMode(true);
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotionQuery?.addEventListener("change", handleMotionChange);
    canvas.addEventListener("webglcontextlost", handleContextLost);

    return () => {
      isDisposed = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotionQuery?.removeEventListener("change", handleMotionChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      themeObserver?.disconnect();
      shellObserver?.disconnect();

      outerSourceGeo.dispose();
      outerEdgesGeo.dispose();
      outerWireMat.dispose();
      primaryNodesGeo.dispose();
      primaryNodesMat.dispose();
      accentNodesGeo.dispose();
      accentNodesMat.dispose();
      innerSourceGeo.dispose();
      innerEdgesGeo.dispose();
      innerWireMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      activeRenderer.dispose();
    };
  }, []);

  if (fallbackMode) {
    return <PolyhedralLatticeSvg />;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative flex aspect-square w-full max-w-[290px] items-center justify-center select-none sm:max-w-[360px] lg:max-w-[440px]"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}
