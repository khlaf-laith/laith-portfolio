/**
 * Hero scene geometry, shared by the static (DOM/SVG) layers and the WebGL scene.
 * All values are in "stage units": the portrait box measured as 900 wide, in the
 * same coordinates as the approved Phase 2 concept. y grows downward.
 */

/** Source portrait is 1402x1122; the box keeps that aspect ratio. */
export const PORTRAIT_ASPECT = 1402 / 1122;
export const STAGE = { w: 900, h: 900 / PORTRAIT_ASPECT } as const;

export const HALO = { cx: 459, cy: 180, r: 330, band: 312, dashed: 378 } as const;

/** Bright arc segments on the halo, in degrees (y-down, clockwise positive). */
export const HALO_ARCS = [
  { from: -60, to: -20, opacity: 1 },
  { from: 150, to: 175, opacity: 0.7 },
] as const;

export const PLATFORM = {
  cx: 459,
  cy: 610,
  outer: { rx: 560, ry: 84 },
  inner: { rx: 430, ry: 62 },
} as const;

/** Position of the glowing </> symbol on the hoodie. */
export const LOGO = { x: 626, y: 549 } as const;

/** The blurred rim-glow image is padded by this many source pixels on every side. */
export const RIM_PAD = { x: 80, y: 80, srcW: 1402, srcH: 1122 } as const;

export const PALETTE = {
  midnight: "#080A12",
  graphite: "#111522",
  cyan: "#54DFFF",
  blue: "#087CFF",
  violet: "#786BFF",
  soft: "#F1F3FA",
} as const;

export type Particle = {
  x: number;
  y: number;
  /** Depth in px: negative is behind the portrait, positive in front. */
  z: number;
  size: number;
  opacity: number;
  color: string;
  front: boolean;
};

/** Small seeded generator so server and client agree and tests are repeatable. */
export function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** Keeps particles off the face and out of the first panel's space. */
function isReserved(x: number, y: number): boolean {
  const onFace = x > 340 && x < 580 && y > -10 && y < 380;
  const underPanelA = x < 190 && y > -40 && y < 150;
  return onFace || underPanelA;
}

export function generateParticles(count: number, seed = 11): Particle[] {
  const rand = seededRandom(seed);
  const frontCount = Math.max(0, Math.round(count * 0.22));
  const out: Particle[] = [];
  let guard = 0;
  while (out.length < count && guard++ < count * 40) {
    const x = 20 + rand() * 880;
    const y = -110 + rand() * 780;
    const pick = rand();
    const sizeRoll = rand();
    const opacityRoll = rand();
    const zRoll = rand();
    if (isReserved(x, y)) continue;
    const front = out.length >= count - frontCount;
    out.push({
      x: Math.round(x),
      y: Math.round(y),
      z: front ? 40 + zRoll * 240 : -300 + zRoll * 300,
      size: 1 + sizeRoll * 2.2,
      opacity: front ? 0.35 : 0.2 + opacityRoll * 0.5,
      color: pick < 0.78 ? PALETTE.cyan : pick < 0.9 ? PALETTE.blue : PALETTE.violet,
      front,
    });
  }
  return out;
}

/** Points on an ellipse arc, angles in degrees (y-down parameterisation). */
export function ellipsePoints(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fromDeg: number,
  toDeg: number,
  steps = 96,
): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i++) {
    const a = ((fromDeg + ((toDeg - fromDeg) * i) / steps) * Math.PI) / 180;
    pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
  }
  return pts;
}

/** Point on the halo circle at an angle in degrees. */
export function haloPoint(angleDeg: number, radius: number = HALO.r): [number, number] {
  const a = (angleDeg * Math.PI) / 180;
  return [HALO.cx + radius * Math.cos(a), HALO.cy + radius * Math.sin(a)];
}
