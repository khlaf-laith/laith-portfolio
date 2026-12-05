import styles from "./hero.module.css";
import { HALO, HALO_ARCS, PLATFORM, PALETTE, STAGE, generateParticles, haloPoint } from "@/lib/hero-geometry";

const PARTICLES = generateParticles(46);

function arcPath(from: number, to: number): string {
  const [x1, y1] = haloPoint(from);
  const [x2, y2] = haloPoint(to);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${HALO.r} ${HALO.r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

const outer = PLATFORM.outer;
const inner = PLATFORM.inner;

/**
 * The approved composition drawn with plain DOM and SVG.
 * It is the first thing painted, the fallback when WebGL is unavailable or reduced
 * motion is requested, and it fades out once the WebGL scene has taken over.
 * Layers sit in separate wrappers so pointer parallax (transform) and the entrance
 * animation (translate / opacity) never fight over the same property.
 */
export default function HeroStaticLayers({ hidden }: { hidden: boolean }) {
  return (
    <div className={`${styles.layers} ${hidden ? styles.layersHidden : ""}`}>
      <div className={styles.shiftBack} aria-hidden="true">
        <svg className={`${styles.svg} ${styles.fadeIn}`} viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} focusable="false">
          <circle cx={HALO.cx} cy={HALO.cy} r={HALO.r} fill="none" stroke={PALETTE.cyan} strokeOpacity=".32" strokeWidth="1.2" />
          <circle cx={HALO.cx} cy={HALO.cy} r={HALO.band} fill="none" stroke={PALETTE.blue} strokeOpacity=".12" strokeWidth="10" />
          <circle cx={HALO.cx} cy={HALO.cy} r={HALO.dashed} fill="none" stroke={PALETTE.violet} strokeOpacity=".4" strokeWidth="1.2" strokeDasharray="2 11" />
          {HALO_ARCS.map((a) => (
            <path key={a.from} d={arcPath(a.from, a.to)} fill="none" stroke={PALETTE.cyan} strokeOpacity={a.opacity} strokeWidth="3" strokeLinecap="round" />
          ))}
          <ellipse cx={PLATFORM.cx} cy={PLATFORM.cy} rx={outer.rx} ry={outer.ry} fill="none" stroke={PALETTE.cyan} strokeOpacity=".3" strokeWidth="1.2" />
          <ellipse cx={PLATFORM.cx} cy={PLATFORM.cy} rx={inner.rx} ry={inner.ry} fill="none" stroke={PALETTE.blue} strokeOpacity=".55" strokeWidth="1.2" />
        </svg>
      </div>

      <div className={styles.shiftRim} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={`${styles.rim} ${styles.fadeIn}`}
          src="/avatars/laith-rim-1402.webp"
          srcSet="/avatars/laith-rim-700.webp 700w, /avatars/laith-rim-1402.webp 1402w"
          sizes="(min-width: 900px) 62vw, 111vw"
          alt=""
          decoding="async"
        />
      </div>

      <div className={styles.shiftPortrait}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={`${styles.portrait} ${styles.riseIn}`}
          src="/avatars/laith-avatar-1402.webp"
          srcSet="/avatars/laith-avatar-700.webp 700w, /avatars/laith-avatar-1402.webp 1402w"
          sizes="(min-width: 900px) 62vw, 111vw"
          width={1402}
          height={1122}
          alt="Laith Khlaf, Informatics Engineer, with arms crossed in a black hoodie with a glowing code symbol"
        />
      </div>

      <div className={styles.shiftFront} aria-hidden="true">
        <svg className={`${styles.svg} ${styles.fadeIn}`} viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} focusable="false">
          <path
            d={`M${PLATFORM.cx - outer.rx} ${PLATFORM.cy} A${outer.rx} ${outer.ry} 0 0 0 ${PLATFORM.cx + outer.rx} ${PLATFORM.cy}`}
            fill="none" stroke={PALETTE.cyan} strokeOpacity=".12" strokeWidth="1.6"
          />
          <path
            d={`M${PLATFORM.cx - inner.rx} ${PLATFORM.cy} A${inner.rx} ${inner.ry} 0 0 0 ${PLATFORM.cx + inner.rx} ${PLATFORM.cy}`}
            fill="none" stroke={PALETTE.blue} strokeOpacity=".16" strokeWidth="1.4"
          />
          {PARTICLES.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={p.size / 2 + 0.4} fill={p.color} fillOpacity={p.opacity} />
          ))}
        </svg>
      </div>
    </div>
  );
}
