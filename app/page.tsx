import FloatingNav from "@/components/layout/FloatingNav";
import Hero from "@/components/hero/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Volunteering from "@/components/sections/Volunteering";
import Contact from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cyan focus:text-midnight focus:px-4 focus:py-2">Skip to content</a>
      <FloatingNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Volunteering />
        <Contact />
      </main>
      <footer className="border-t border-cyan/10 py-8 text-center text-sm text-soft/70">
        © {new Date().getFullYear()} Laith Khlaf. Build. Innovate. Grow.
      </footer>
    </>
  );
}
