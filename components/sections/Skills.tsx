import { LayoutTemplate, Server, Code2, Database, BarChart3, PenTool, Wrench, GitBranch } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/profile";

const icon: Record<string, React.ReactNode> = {
  layout: <LayoutTemplate />, server: <Server />, code: <Code2 />, database: <Database />,
  chart: <BarChart3 />, pen: <PenTool />, wrench: <Wrench />, git: <GitBranch />,
};

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading title="Skills" intro="The tools and disciplines I use day to day, grouped by area." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g) => (
          <TiltCard key={g.title} className="p-5" max={12}>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-electric/20 text-cyan [&>svg]:h-5 [&>svg]:w-5">{icon[g.icon]}</div>
            <h3 className="font-display text-base font-semibold">{g.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-full border border-cyan/20 bg-navy/60 px-3 py-1 text-xs text-soft/90">{s}</li>
              ))}
            </ul>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
