"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { clamp, damp, normalizePointer, scrollProgress } from "@/lib/parallax";

export type RenderTier = "static" | "lite" | "medium" | "full";

export type Capabilities = {
  /** True once the browser has been inspected (false during SSR and first paint). */
  checked: boolean;
  reducedMotion: boolean;
  webgl: boolean;
  tier: RenderTier;
};

const INITIAL: Capabilities = { checked: false, reducedMotion: false, webgl: false, tier: "static" };

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function pickTier(width: number): RenderTier {
  if (width < 768) return "lite";
  if (width < 1100) return "medium";
  return "full";
}

/** Decides how much 3D this device should get. Starts "static" so SSR and first paint match. */
export function useHeroCapabilities(): Capabilities {
  const [caps, setCaps] = useState<Capabilities>(INITIAL);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compute = () => {
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
      const webgl = hasWebGL();
      const reducedMotion = motion.matches;
      setCaps({
        checked: true,
        reducedMotion,
        webgl,
        tier: webgl && !reducedMotion && !saveData ? pickTier(window.innerWidth) : "static",
      });
    };
    compute();
    motion.addEventListener("change", compute);
    window.addEventListener("resize", compute);
    return () => {
      motion.removeEventListener("change", compute);
      window.removeEventListener("resize", compute);
    };
  }, []);

  return caps;
}

/** True while the element intersects the viewport. */
export function useInView(ref: RefObject<Element>, rootMargin = "0px"): boolean {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

/** True while the browser tab is visible. */
export function usePageVisible(): boolean {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const onChange = () => setVisible(document.visibilityState !== "hidden");
    onChange();
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);
  return visible;
}

export type ParallaxState = { x: number; y: number; scroll: number };

/**
 * Smoothed pointer + scroll state for the hero.
 * - Writes --px / --py (-1..1) and --scroll (0..1) on the hero element for CSS layers.
 * - Returns a mutable ref the WebGL scene reads every frame.
 * Pointer tracking is mouse/pen only; touch devices get scroll-based depth instead.
 * The animation loop only runs while values are still settling.
 */
export function useHeroParallax(heroRef: RefObject<HTMLElement>, enabled: boolean) {
  const state = useRef<ParallaxState>({ x: 0, y: 0, scroll: 0 });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const reset = () => {
      state.current = { x: 0, y: 0, scroll: 0 };
      hero.style.setProperty("--px", "0");
      hero.style.setProperty("--py", "0");
      hero.style.setProperty("--scroll", "0");
    };
    if (!enabled) {
      reset();
      return;
    }

    const target = { x: 0, y: 0, scroll: 0 };
    let raf = 0;
    let last = 0;

    const write = () => {
      const s = state.current;
      hero.style.setProperty("--px", s.x.toFixed(4));
      hero.style.setProperty("--py", s.y.toFixed(4));
      hero.style.setProperty("--scroll", s.scroll.toFixed(4));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const s = state.current;
      s.x = damp(s.x, target.x, 5, dt);
      s.y = damp(s.y, target.y, 5, dt);
      s.scroll = damp(s.scroll, target.scroll, 8, dt);
      write();
      const settled =
        Math.abs(s.x - target.x) < 0.0005 && Math.abs(s.y - target.y) < 0.0005 && Math.abs(s.scroll - target.scroll) < 0.0005;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const p = normalizePointer(e.clientX, e.clientY, hero.getBoundingClientRect());
      target.x = p.x;
      target.y = p.y;
      wake();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      wake();
    };
    const onScroll = () => {
      const r = hero.getBoundingClientRect();
      target.scroll = clamp(scrollProgress(r.top, r.height), 0, 1);
      wake();
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [heroRef, enabled]);

  return state;
}
