import { HeartHandshake } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { volunteering } from "@/data/profile";

export default function Volunteering() {
  return (
    <section id="volunteering" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading title="Volunteering and community" intro="Ongoing community work alongside my engineering career." />
      <div className="grid gap-5 md:grid-cols-3">
        {volunteering.map((v) => (
          <article key={v.org} className="glass flex flex-col rounded-2xl p-6">
            <HeartHandshake className="text-cyan" />
            <h3 className="mt-3 font-display text-lg font-semibold">{v.org}</h3>
            <p className="text-sm text-soft/65">{v.place} · {v.period}</p>
            <p className="mt-3 text-sm leading-relaxed text-soft/85">{v.text}</p>
            <p className="mt-auto pt-4 text-sm text-cyan">{v.hours}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
