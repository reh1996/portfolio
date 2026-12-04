import { Reveal } from "./reveal";

/** Editorial section heading: mono label + huge condensed Anton title. */
export function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-12 md:mb-16">
      <Reveal>
        <span className="mb-3 block font-mono text-sm text-muted">
          _ <span className="uppercase">{label}</span>
        </span>
      </Reveal>
      <Reveal delay={0.07}>
        <h2 className="display text-4xl text-ink sm:text-5xl md:text-6xl">{title}</h2>
      </Reveal>
    </div>
  );
}
