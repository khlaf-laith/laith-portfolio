"use client";

import { useEffect, useState, type FocusEvent } from "react";
import { ChevronLeft, ChevronRight, Github } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import ProjectMockup from "@/components/ui/ProjectMockup";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/profile";

const ROTATION_INTERVAL = 6000;

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setIsReducedMotion(motionPreference.matches);
    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const updatePageVisibility = () => setIsPageVisible(document.visibilityState === "visible");
    updatePageVisibility();
    document.addEventListener("visibilitychange", updatePageVisibility);
    return () => document.removeEventListener("visibilitychange", updatePageVisibility);
  }, []);

  useEffect(() => {
    if (isReducedMotion || isHovered || isFocused || !isPageVisible || projects.length < 2) return;
    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % projects.length);
    }, ROTATION_INTERVAL);
    return () => window.clearInterval(intervalId);
  }, [isFocused, isHovered, isPageVisible, isReducedMotion]);

  const showPrevious = () => {
    setActiveIndex((index) => (index + projects.length - 1) % projects.length);
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % projects.length);
  };
  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    const nextFocus = event.relatedTarget;
    if (!(nextFocus instanceof Node) || !event.currentTarget.contains(nextFocus)) {
      setIsFocused(false);
    }
  };

  return (
    <section id="projects" className="overflow-x-clip py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="Projects" />
      </div>
      <div
        className="relative grid w-full grid-cols-1 items-center justify-items-center px-6 py-10"
        role="region"
        aria-label="Project carousel"
        aria-roledescription="carousel"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={handleBlur}
      >
        {projects.map((project, index) => {
          const circularOffset = (index - activeIndex + projects.length) % projects.length;
          const offset = circularOffset > projects.length / 2
            ? circularOffset - projects.length
            : circularOffset;
          const distance = Math.abs(offset);
          const isActive = offset === 0;

          return (
            <article
              key={project.id}
              id={`project-slide-${project.id}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${projects.length}: ${project.name}`}
              aria-hidden={!isActive}
              className={`w-[min(74vw,600px)] ${isActive ? "relative col-start-1 row-start-1" : "absolute left-1/2 top-1/2"}`}
              style={{
                zIndex: isActive ? projects.length + 1 : projects.length - distance,
                transform: isActive
                  ? undefined
                  : `translate(calc(-50% + ${offset * 48}vw), -50%) scale(${distance === 1 ? 0.84 : 0.72})`,
                opacity: isActive ? 1 : distance === 1 ? 0.42 : 0,
                filter: isActive ? "none" : `blur(${distance === 1 ? 2 : 5}px)`,
                visibility: distance > 1 ? "hidden" : "visible",
                pointerEvents: isActive ? "auto" : "none",
                transition: isReducedMotion
                  ? "none"
                  : "transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 700ms, filter 700ms",
              }}
            >
              <TiltCard
                className={`flex h-full flex-col gap-3 p-4 ${
                  project.flagship ? "border-cyan/50 shadow-glow" : ""
                }`}
                max={5}
              >
                <ProjectMockup variant={project.variant} compact={project.flagship} />
                <div>
                  {project.flagship && (
                    <span className="mb-2 inline-block rounded-full bg-electric px-3 py-1 text-xs font-medium">
                      Flagship project
                    </span>
                  )}
                  <h3 className="font-display text-xl font-semibold">{project.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-soft/80">{project.description}</p>
                </div>
                {project.impact && (
                  <ul className="grid gap-2 sm:grid-cols-3">
                    {project.impact.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-cyan/25 bg-electric/10 px-3 py-2 text-center text-xs font-medium"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {project.features && !project.flagship && (
                  <ul className="list-inside list-disc space-y-1 text-sm text-soft/75 marker:text-cyan">
                    {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                )}
                <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                  {project.tech.map((technology) => (
                    <li key={technology} className="rounded-full border border-cyan/20 bg-navy/60 px-3 py-1 text-xs">
                      {technology}
                    </li>
                  ))}
                </ul>
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex items-center gap-2 text-sm text-cyan hover:underline"
                  >
                    <Github size={16} />
                    View on GitHub
                  </a>
                ) : (
                  <p className="text-sm text-soft/55">Internal system. Source code is not public.</p>
                )}
              </TiltCard>
            </article>
          );
        })}
        <button
          type="button"
          aria-label="Previous project"
          aria-controls={`project-slide-${projects[activeIndex].id}`}
          onClick={showPrevious}
          disabled={projects.length < 2}
          className="glass absolute left-3 top-1/2 z-50 -translate-y-1/2 rounded-full border border-cyan/25 p-3 text-soft transition hover:border-cyan hover:text-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan disabled:opacity-40"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          aria-label="Next project"
          aria-controls={`project-slide-${projects[activeIndex].id}`}
          onClick={showNext}
          disabled={projects.length < 2}
          className="glass absolute right-3 top-1/2 z-50 -translate-y-1/2 rounded-full border border-cyan/25 p-3 text-soft transition hover:border-cyan hover:text-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan disabled:opacity-40"
        >
          <ChevronRight size={22} />
        </button>
      </div>
      <p className="text-center text-sm text-soft/60">
        Project {activeIndex + 1} of {projects.length}
      </p>
    </section>
  );
}
