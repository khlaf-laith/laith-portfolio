import { Award, GraduationCap, Languages } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import { certificate, education, languages } from "@/data/profile";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading title="Education, certificate and languages" />
      <div className="grid gap-5 md:grid-cols-3">
        <TiltCard className="p-6" max={8}>
          <GraduationCap className="text-cyan" />
          <h3 className="mt-3 font-display text-lg font-semibold">{education.degree}</h3>
          <p className="mt-1 text-sm text-soft/75">{education.school}</p>
          <p className="mt-2 text-sm text-cyan">{education.period}</p>
        </TiltCard>
        <TiltCard className="p-6" max={8}>
          <Award className="text-cyan" />
          <h3 className="mt-3 font-display text-lg font-semibold">{certificate.name}</h3>
          <p className="mt-1 text-sm text-soft/75">Provider: {certificate.provider}</p>
        </TiltCard>
        <TiltCard className="p-6" max={8}>
          <Languages className="text-cyan" />
          <h3 className="mt-3 font-display text-lg font-semibold">Languages</h3>
          <dl className="mt-2 space-y-2 text-sm">
            {languages.map((l) => (
              <div key={l.name} className="flex justify-between gap-4"><dt className="font-medium">{l.name}</dt><dd className="text-right text-soft/75">{l.level}</dd></div>
            ))}
          </dl>
        </TiltCard>
      </div>
    </section>
  );
}
