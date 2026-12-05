/** Small pure helpers for pointer parallax and camera motion. Unit-tested. */

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Frame-rate independent smoothing toward a target. */
export function damp(current: number, target: number, lambda: number, dt: number): number {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

/** Pointer position inside a rect, mapped to -1..1 (y: -1 top, +1 bottom). */
export function normalizePointer(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
): { x: number; y: number } {
  if (rect.width <= 0 || rect.height <= 0) return { x: 0, y: 0 };
  return {
    x: clamp(((clientX - rect.left) / rect.width) * 2 - 1, -1, 1),
    y: clamp(((clientY - rect.top) / rect.height) * 2 - 1, -1, 1),
  };
}

/** 0 when the hero top is at the viewport top, 1 once it has scrolled fully out. */
export function scrollProgress(rectTop: number, rectHeight: number): number {
  if (rectHeight <= 0) return 0;
  return clamp(-rectTop / rectHeight, 0, 1);
}

/** Distance at which a perspective camera shows exactly `heightPx` at z = 0. */
export function cameraDistance(heightPx: number, fovDeg: number): number {
  return heightPx / 2 / Math.tan((fovDeg * Math.PI) / 360);
}

/** Scale that keeps a layer at depth z the same apparent size as at z = 0. */
export function scaleForDepth(z: number, camDistance: number): number {
  return (camDistance - z) / camDistance;
}

/**
 * Orbit position on a sphere around the origin. Positive ax moves the camera to
 * the left, so the portrait appears to turn toward a pointer on the right.
 */
export function orbitPosition(ax: number, ay: number, distance: number): [number, number, number] {
  return [
    -Math.sin(ax) * Math.cos(ay) * distance,
    Math.sin(ay) * distance,
    Math.cos(ax) * Math.cos(ay) * distance,
  ];
}

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

/** Eased 0..1 progress of an entrance that starts at `delay` and lasts `duration` seconds. */
export function entrance(elapsed: number, delay: number, duration: number): number {
  return easeOutCubic((elapsed - delay) / duration);
}
