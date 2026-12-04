import { Reveal } from "./reveal";

/** Shared section heading: mono label pill + display title. */
export function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-12 md:mb-16">
      <Reveal>
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs tracking-wider text-accent uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          {label}
        </span>
      </Reveal>
      <Reveal delay={0.07}>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
