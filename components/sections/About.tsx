import { GraduationCap, Briefcase, Trophy } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile, education } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading title="About me" />
      <TiltCard className="p-6 sm:p-10" max={5}>
        <div>
          <p className="max-w-prose leading-relaxed text-soft/85">{profile.bio}</p>
          <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            <li className="flex gap-3"><GraduationCap className="mt-0.5 shrink-0 text-cyan" size={18} /><span>{education.degree}, {education.school.split(",")[0]} ({education.period})</span></li>
            <li className="flex gap-3"><Briefcase className="mt-0.5 shrink-0 text-cyan" size={18} /><span>IT Specialist & Web Developer, Don Bosco Center (May 2024 – Present)</span></li>
          </ul>
          <div className="mt-6 flex gap-3 rounded-xl border border-cyan/25 bg-electric/10 p-4 text-sm">
            <Trophy className="mt-0.5 shrink-0 text-cyan" size={18} />
            <p>{profile.achievement}</p>
          </div>
        </div>
      </TiltCard>
    </section>
  );
}
