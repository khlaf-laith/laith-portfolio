"use client";
import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor, useTexture } from "@react-three/drei";
import * as THREE from "three";
import {
  HALO, HALO_ARCS, LOGO, PALETTE, PLATFORM, RIM_PAD, STAGE,
  ellipsePoints, generateParticles, type Particle,
} from "@/lib/hero-geometry";
import { cameraDistance, entrance, scaleForDepth } from "@/lib/parallax";
import type { ParallaxState } from "./hooks";

/**
 * The hero's 3D environment.
 *
 * The portrait is a 2D cutout, so depth comes from separate layers placed at
 * different distances from a perspective camera that orbits slightly. It is not,
 * and is never presented as, a modelled 3D character.
 *
 * Layout: the scene is built in screen pixels. A DOM element (the portrait box) is
 * measured and every layer is placed relative to it, so this scene and the static
 * CSS layers always agree. Each layer is scaled by scaleForDepth() so that
 * placing it at another depth changes parallax, not its apparent size.
 */

const FOV = 30;
type Tier = "lite" | "medium" | "full";

const TIERS: Record<Tier, { dpr: [number, number]; particles: number; dashedRing: boolean; texture: "700" | "1402" }> = {
  lite: { dpr: [1, 1.25], particles: 14, dashedRing: false, texture: "700" },
  medium: { dpr: [1, 1.5], particles: 26, dashedRing: true, texture: "1402" },
  full: { dpr: [1, 1.75], particles: 46, dashedRing: true, texture: "1402" },
};

/** Layer depths in px relative to the portrait plane (z = 0). */
const Z = { dashed: -300, rings: -220, platformBack: -90, rim: -24, portrait: 0, platformFront: 110 } as const;
/** Draw order. Depth testing is off, so this decides what sits in front of what. */
const ORDER = { back: 1, rings: 2, rim: 3, portrait: 4, glow: 5, front: 6, particlesFront: 7 } as const;

const MATERIAL = { transparent: true, depthTest: false, depthWrite: false, toneMapped: false } as const;
const rad = (deg: number) => (deg * Math.PI) / 180;

type Stage = { left: number; top: number; w: number };

/** Position of the portrait box inside the hero, kept up to date on resize. */
function useStage(heroRef: RefObject<HTMLElement>, anchorRef: RefObject<HTMLElement>): Stage | null {
  const [stage, setStage] = useState<Stage | null>(null);
  useEffect(() => {
    const hero = heroRef.current;
    const anchor = anchorRef.current;
    if (!hero || !anchor) return;
    const measure = () => {
      const h = hero.getBoundingClientRect();
      const a = anchor.getBoundingClientRect();
      if (a.width > 0) setStage({ left: a.left - h.left, top: a.top - h.top, w: a.width });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(hero);
    ro.observe(anchor);
    return () => ro.disconnect();
  }, [heroRef, anchorRef]);
  return stage;
}

function useCanvasTexture(draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number, srgb: boolean) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    if (g) draw(g, w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return t;
    // draw is a stable module-level function at every call site
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w, h, srgb]);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

/** Vertical alpha ramp that fades the bottom of the portrait out, like the CSS mask. */
const drawFade = (g: CanvasRenderingContext2D, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, "#fff");
  gr.addColorStop(0.84, "#fff");
  gr.addColorStop(1, "#000");
  g.fillStyle = gr;
  g.fillRect(0, 0, w, h);
};

/** Soft round sprite for particles and the logo glow. */
const drawDot = (g: CanvasRenderingContext2D, w: number, h: number) => {
  const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.35, "rgba(255,255,255,.55)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, w, h);
};

type Layout = { wx: (x: number) => number; wy: (y: number) => number; k: number };

function makeLine(points: Array<[number, number]>, color: string, opacity: number, order: number, l: Layout) {
  const geo = new THREE.BufferGeometry().setFromPoints(points.map(([x, y]) => new THREE.Vector3(l.wx(x), l.wy(y), 0)));
  const mat = new THREE.LineBasicMaterial({ color, opacity, ...MATERIAL });
  const line = new THREE.Line(geo, mat);
  line.renderOrder = order;
  return line;
}

function makePointsGeometry(list: Particle[], l: Layout) {
  const pos = new Float32Array(list.length * 3);
  const col = new Float32Array(list.length * 4);
  const c = new THREE.Color();
  list.forEach((p, i) => {
    pos.set([l.wx(p.x), l.wy(p.y), p.z], i * 3);
    c.set(p.color);
    col.set([c.r, c.g, c.b, p.opacity], i * 4);
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 4));
  return geo;
}

function dashedRingGeometry(l: Layout) {
  const n = 126;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    pos.set([Math.cos(a) * HALO.dashed * l.k, Math.sin(a) * HALO.dashed * l.k, 0], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  return geo;
}

type LayersProps = {
  stage: Stage;
  tier: Tier;
  parallax: MutableRefObject<ParallaxState>;
  onReady: () => void;
};

function Layers({ stage, tier, parallax, onReady }: LayersProps) {
  const cfg = TIERS[tier];
  const { size, camera } = useThree();
  const W = size.width;
  const H = size.height;
  const camZ = cameraDistance(H, FOV);
  const k = stage.w / STAGE.w;
  const sc = (z: number) => scaleForDepth(z, camZ);
  const ptScale = camZ / (H / 2); // converts css px to three.js point size

  const [portraitTex, rimTex] = useTexture([
    `/avatars/laith-avatar-${cfg.texture}.webp`,
    `/avatars/laith-rim-${cfg.texture}.webp`,
  ]);
  useMemo(() => {
    portraitTex.colorSpace = THREE.SRGBColorSpace;
    rimTex.colorSpace = THREE.SRGBColorSpace;
    portraitTex.anisotropy = 4;
  }, [portraitTex, rimTex]);
  const fadeTex = useCanvasTexture(drawFade, 4, 256, false);
  const dotTex = useCanvasTexture(drawDot, 64, 64, true);

  const layout = useMemo<Layout>(
    () => ({ wx: (x) => stage.left + x * k - W / 2, wy: (y) => H / 2 - (stage.top + y * k), k }),
    [stage.left, stage.top, k, W, H],
  );

  const particles = useMemo(() => generateParticles(cfg.particles), [cfg.particles]);
  const geos = useMemo(
    () => ({
      back: makePointsGeometry(particles.filter((p) => !p.front), layout),
      front: makePointsGeometry(particles.filter((p) => p.front), layout),
      dashed: dashedRingGeometry(layout),
    }),
    [particles, layout],
  );
  const lines = useMemo(() => {
    const { cx, cy, outer, inner } = PLATFORM;
    return {
      outerBack: makeLine(ellipsePoints(cx, cy, outer.rx, outer.ry, 180, 360), PALETTE.cyan, 0.3, ORDER.back, layout),
      innerBack: makeLine(ellipsePoints(cx, cy, inner.rx, inner.ry, 180, 360), PALETTE.blue, 0.55, ORDER.back, layout),
      outerFront: makeLine(ellipsePoints(cx, cy, outer.rx, outer.ry, 0, 180), PALETTE.cyan, 0.12, ORDER.front, layout),
      innerFront: makeLine(ellipsePoints(cx, cy, inner.rx, inner.ry, 0, 180), PALETTE.blue, 0.16, ORDER.front, layout),
    };
  }, [layout]);

  useEffect(
    () => () => {
      Object.values(geos).forEach((g) => g.dispose());
      Object.values(lines).forEach((l) => {
        l.geometry.dispose();
        (l.material as THREE.Material).dispose();
      });
    },
    [geos, lines],
  );

  const portraitGroup = useRef<THREE.Group>(null);
  const rimGroup = useRef<THREE.Group>(null);
  const haloGroup = useRef<THREE.Group>(null);
  const dashedPoints = useRef<THREE.Points>(null);
  const backDots = useRef<THREE.Points>(null);
  const frontDots = useRef<THREE.Points>(null);
  const glowMat = useRef<THREE.MeshBasicMaterial>(null);
  const start = useRef(-1);
  const frames = useRef(0);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (start.current < 0) start.current = t;
    const te = t - start.current;
    const p = parallax.current;

    // Camera orbits a few degrees around the portrait: pointer + slow idle sway + scroll dolly.
    const ax = p.x * 0.07 + Math.sin(t * 0.21) * 0.012;
    const ay = p.y * 0.04 + Math.sin(t * 0.17) * 0.008;
    const dist = camZ * (1 + p.scroll * 0.12);
    camera.position.set(-Math.sin(ax) * Math.cos(ay) * dist, Math.sin(ay) * dist, Math.cos(ax) * Math.cos(ay) * dist);
    camera.lookAt(0, 0, 0);

    // Entrance: portrait rises, rings open out. (Opacity is faded by the CSS wrapper.)
    const rise = (1 - entrance(te, 0.15, 1.2)) * -28 * k;
    if (portraitGroup.current) portraitGroup.current.position.y = rise;
    if (rimGroup.current) rimGroup.current.position.y = rise;
    if (haloGroup.current) haloGroup.current.scale.setScalar(0.94 + 0.06 * entrance(te, 0, 1.4));

    if (dashedPoints.current) dashedPoints.current.rotation.z = t * 0.04;
    if (glowMat.current) glowMat.current.opacity = 0.16 + 0.12 * (0.5 + 0.5 * Math.sin(t * 1.05)); // ~6 s pulse on the </> logo
    if (backDots.current) backDots.current.position.y = Math.sin(t * 0.4) * 6;
    if (frontDots.current) frontDots.current.position.y = Math.sin(t * 0.5 + 1) * 9;

    frames.current += 1;
    if (frames.current === 2) onReady();
  });

  const haloX = layout.wx(HALO.cx);
  const haloY = layout.wy(HALO.cy);
  const portraitX = layout.wx(STAGE.w / 2);
  const portraitY = layout.wy(STAGE.h / 2);
  const rimW = ((RIM_PAD.srcW + RIM_PAD.x * 2) / RIM_PAD.srcW) * STAGE.w * k;
  const rimH = ((RIM_PAD.srcH + RIM_PAD.y * 2) / RIM_PAD.srcH) * STAGE.h * k;
  const R = HALO.r * k;

  return (
    <>
      {/* platform, back half */}
      <group position={[0, 0, Z.platformBack]} scale={sc(Z.platformBack)}>
        <primitive object={lines.outerBack} />
        <primitive object={lines.innerBack} />
      </group>

      {/* dashed violet orbit (skipped on lite) */}
      {cfg.dashedRing && (
        <group position={[0, 0, Z.dashed]} scale={sc(Z.dashed)}>
          <group position={[haloX, haloY, 0]}>
            <points ref={dashedPoints} geometry={geos.dashed} renderOrder={ORDER.back}>
              <pointsMaterial color={PALETTE.violet} size={2.6 * ptScale} sizeAttenuation map={dotTex} opacity={0.6} {...MATERIAL} />
            </points>
          </group>
        </group>
      )}

      {/* halo rings and bright arcs */}
      <group position={[0, 0, Z.rings]} scale={sc(Z.rings)}>
        <group ref={haloGroup} position={[haloX, haloY, 0]}>
          <mesh renderOrder={ORDER.rings}>
            <torusGeometry args={[R, 0.6, 6, 192]} />
            <meshBasicMaterial color={PALETTE.cyan} opacity={0.32} {...MATERIAL} />
          </mesh>
          <mesh renderOrder={ORDER.rings}>
            <torusGeometry args={[HALO.band * k, 5 * k, 8, 192]} />
            <meshBasicMaterial color={PALETTE.blue} opacity={0.12} {...MATERIAL} />
          </mesh>
          {HALO_ARCS.map((a) => (
            <mesh key={a.from} rotation={[0, 0, -rad(a.to)]} renderOrder={ORDER.rings}>
              <torusGeometry args={[R, 1.5, 8, 48, rad(a.to - a.from)]} />
              <meshBasicMaterial color={PALETTE.cyan} opacity={a.opacity} {...MATERIAL} />
            </mesh>
          ))}
        </group>
      </group>

      {/* blue rim light behind the portrait */}
      <group ref={rimGroup} position={[0, 0, Z.rim]} scale={sc(Z.rim)}>
        <mesh position={[portraitX, portraitY, 0]} renderOrder={ORDER.rim}>
          <planeGeometry args={[rimW, rimH]} />
          <meshBasicMaterial map={rimTex} opacity={0.55} {...MATERIAL} />
        </mesh>
      </group>

      {/* the portrait: a flat 2D cutout, with its bottom edge faded out */}
      <group ref={portraitGroup} position={[0, 0, Z.portrait]}>
        <mesh position={[portraitX, portraitY, 0]} renderOrder={ORDER.portrait}>
          <planeGeometry args={[STAGE.w * k, STAGE.h * k]} />
          <meshBasicMaterial map={portraitTex} alphaMap={fadeTex} {...MATERIAL} />
        </mesh>
        <mesh position={[layout.wx(LOGO.x), layout.wy(LOGO.y), 3]} renderOrder={ORDER.glow}>
          <planeGeometry args={[110 * k, 110 * k]} />
          <meshBasicMaterial ref={glowMat} map={dotTex} color={PALETTE.cyan} opacity={0.2} blending={THREE.AdditiveBlending} {...MATERIAL} />
        </mesh>
      </group>

      {/* platform, front half: crosses in front of the torso */}
      <group position={[0, 0, Z.platformFront]} scale={sc(Z.platformFront)}>
        <primitive object={lines.outerFront} />
        <primitive object={lines.innerFront} />
      </group>

      {/* particles */}
      <points ref={backDots} geometry={geos.back} renderOrder={ORDER.rings}>
        <pointsMaterial vertexColors size={4.5 * ptScale} sizeAttenuation map={dotTex} {...MATERIAL} />
      </points>
      <points ref={frontDots} geometry={geos.front} renderOrder={ORDER.particlesFront}>
        <pointsMaterial vertexColors size={4.5 * ptScale} sizeAttenuation map={dotTex} {...MATERIAL} />
      </points>
    </>
  );
}

type Props = {
  tier: Tier;
  heroRef: RefObject<HTMLElement>;
  anchorRef: RefObject<HTMLElement>;
  parallax: MutableRefObject<ParallaxState>;
  /** False while the hero is off screen or the tab is hidden: rendering pauses. */
  active: boolean;
  onReady: () => void;
  onFail: () => void;
};

export default function HeroScene({ tier, heroRef, anchorRef, parallax, active, onReady, onFail }: Props) {
  const stage = useStage(heroRef, anchorRef);
  const [dpr, setDpr] = useState<[number, number]>(TIERS[tier].dpr);
  useEffect(() => setDpr(TIERS[tier].dpr), [tier]);

  return (
    <Canvas
      flat
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ fov: FOV, near: 10, far: 6000, position: [0, 0, 1700] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onFail();
        });
      }}
    >
      {/* If the frame rate drops, render at 1x instead of failing. */}
      <PerformanceMonitor onDecline={() => setDpr([1, 1])} />
      <Suspense fallback={null}>
        {stage && <Layers stage={stage} tier={tier} parallax={parallax} onReady={onReady} />}
      </Suspense>
    </Canvas>
  );
}
