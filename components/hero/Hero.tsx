"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import styles from "./hero.module.css";
import { profile } from "@/data/profile";
import HeroStaticLayers from "./HeroStaticLayers";
import HeroPanels from "./HeroPanels";
import HeroSceneBoundary from "./HeroSceneBoundary";
import { useHeroCapabilities, useHeroParallax, useInView, usePageVisible } from "./hooks";
import { handleSectionLinkClick } from "@/lib/scroll-to-section";

/** The WebGL scene is a separate chunk: it never blocks the text, buttons or portrait. */
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const caps = useHeroCapabilities();
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [mountScene, setMountScene] = useState(false);

  const inView = useInView(heroRef);
  const pageVisible = usePageVisible();
  const tier = failed ? "static" : caps.tier;
  const wantsScene = tier !== "static";

  // Pointer/scroll parallax also drives the CSS layers, so it runs without WebGL too.
  const parallax = useHeroParallax(heroRef, caps.checked && !caps.reducedMotion);

  // Start the 3D scene a moment after first paint so text and portrait appear first.
  useEffect(() => {
    if (!wantsScene) {
      setMountScene(false);
      setReady(false);
      return;
    }
    const id = window.setTimeout(() => setMountScene(true), 150);
    return () => window.clearTimeout(id);
  }, [wantsScene]);

  const sceneVisible = mountScene && wantsScene;

  return (
    <section id="home" ref={heroRef} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.glowViolet} aria-hidden="true" />
      <div className={styles.floor} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      {sceneVisible && (
        <div className={`${styles.canvasWrap} ${ready ? styles.canvasReady : ""}`} aria-hidden="true">
          <HeroSceneBoundary onError={() => setFailed(true)}>
            <HeroScene
              tier={tier as "lite" | "medium" | "full"}
              heroRef={heroRef}
              anchorRef={boxRef}
              parallax={parallax}
              active={inView && pageVisible}
              onReady={() => setReady(true)}
              onFail={() => setFailed(true)}
            />
          </HeroSceneBoundary>
        </div>
      )}

      <div ref={boxRef} className={styles.box}>
        <HeroStaticLayers hidden={ready && wantsScene} />
        <HeroPanels />
      </div>

      <div className={styles.content}>
        <p className={`${styles.badge} ${styles.rise}`} style={{ "--d": "0.35s" } as React.CSSProperties}>
          <span className={styles.badgeDot} aria-hidden="true" />
          {profile.badge}
        </p>
        <h1 id="hero-title" className={`${styles.title} ${styles.rise}`} style={{ "--d": "0.45s" } as React.CSSProperties}>
          <span className={styles.titleWord}>LAITH</span> <span className={styles.titleWord}>KHLAF</span>
        </h1>
        <div className={`${styles.rule} ${styles.rise}`} style={{ "--d": "0.6s" } as React.CSSProperties} aria-hidden="true">
          <span />
        </div>
        <p className={`${styles.tagline} ${styles.rise}`} style={{ "--d": "0.7s" } as React.CSSProperties}>{profile.tagline}</p>
        <p className={`${styles.slogan} ${styles.rise}`} style={{ "--d": "0.78s" } as React.CSSProperties}>{profile.support}</p>
        <p className={`${styles.role} ${styles.rise}`} style={{ "--d": "0.86s" } as React.CSSProperties}>
          Informatics Engineer | Full-Stack Developer | IT Specialist
        </p>
        <div className={`${styles.actions} ${styles.rise}`} style={{ "--d": "0.98s" } as React.CSSProperties}>
          <a href="#projects" className={styles.btnPrimary} onClick={(event) => handleSectionLinkClick(event, "projects")}>
            View My Work <span className={styles.arrow} aria-hidden="true">→</span>
          </a>
          <a href="#contact" className={styles.btnGhost} onClick={(event) => handleSectionLinkClick(event, "contact")}>
            Get In Touch
          </a>
          <a href="/Laith_Khlaf_CV.pdf" download="Laith_Khlaf_CV.pdf" className={styles.btnLink}>
            Download CV <span className={styles.arrow} aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className={styles.cue} aria-hidden="true"><span>Scroll</span><i /></div>
      <div className={styles.index} aria-hidden="true">01 / 07</div>
    </section>
  );
}
