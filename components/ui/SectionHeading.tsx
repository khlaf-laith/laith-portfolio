export default function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mb-10 max-w-2xl">
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <div className="mt-3 h-px w-24 bg-gradient-to-r from-cyan to-transparent" />
      {intro && <p className="mt-4 text-soft/70">{intro}</p>}
    </header>
  );
}
