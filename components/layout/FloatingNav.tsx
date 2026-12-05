"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./nav.module.css";
import { navItems } from "@/data/profile";
import { handleSectionLinkClick } from "@/lib/scroll-to-section";

/** Volunteering has no nav item of its own: it lives inside Education. */
const SECTION_TO_NAV: Record<string, string> = { volunteering: "education" };
const OBSERVED = [...navItems.map((n) => n.id), "volunteering"];

export default function FloatingNav() {
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigateToSection = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    handleSectionLinkClick(event, id);
    if (event.defaultPrevented) setOpen(false);
  };

  // Active section follows the viewport centre.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(SECTION_TO_NAV[e.target.id] ?? e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    OBSERVED.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Scrolled state + reading-progress line, written straight to CSS (no re-render per scroll event).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      headerRef.current?.style.setProperty("--progress", p.toFixed(4));
      setScrolled(window.scrollY > 40);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Close the mobile menu with Escape or a click outside it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const links = navItems.map((n) => (
    <li key={n.id}>
      <a
        href={`#${n.id}`}
        className={styles.link}
        aria-current={active === n.id ? "page" : undefined}
        onClick={(event) => navigateToSection(event, n.id)}
      >
        {n.label}
      </a>
    </li>
  ));

  return (
    <header ref={headerRef} className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <a
        href="#home"
        className={styles.brand}
        aria-label="Laith Khlaf, back to top"
        onClick={(event) => navigateToSection(event, "home")}
      >
        LK<span> /&gt;</span>
      </a>

      <nav aria-label="Main" className={styles.pill}>
        <ul className={styles.list}>{links}</ul>
        <span className={styles.progress} aria-hidden="true" />
      </nav>

      <button
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" focusable="false">
          {open ? (
            <path d="M2 1l14 10M16 1L2 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          ) : (
            <path d="M1 1h16M1 6h16M1 11h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          )}
        </svg>
      </button>

      <nav id="mobile-menu" aria-label="Main (mobile)" className={`${styles.mobileMenu} ${open ? styles.mobileOpen : ""}`} hidden={!open}>
        <ul>{links}</ul>
      </nav>
    </header>
  );
}
