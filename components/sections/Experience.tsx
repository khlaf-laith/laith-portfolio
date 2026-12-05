import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading title="Experience" />
      <div className="relative border-l border-cyan/30 pl-8">
        <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-cyan shadow-glow" />
        <div className="glass rounded-2xl p-6 sm:p-8">
          <p className="text-sm text-cyan">{experience.period}</p>
          <h3 className="mt-1 font-display text-xl font-semibold">{experience.role}</h3>
          <p className="text-soft/70">{experience.org} · {experience.place}</p>
          <ul className="mt-6 space-y-3">
            {experience.items.map((it) => (
              <li key={it.text} className={`flex gap-3 rounded-lg p-2 text-sm leading-relaxed ${it.highlight ? "border border-cyan/25 bg-electric/10" : ""}`}>
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />{it.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
