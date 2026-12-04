import { Reveal } from "./reveal";
import { SplitText } from "./split-text";

/** Editorial section heading: mono label + masked Anton title reveal. */
export function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-12 md:mb-16">
      <Reveal>
        <span className="mb-3 block font-mono text-sm text-muted">
          _ <span className="uppercase">{label}</span>
        </span>
      </Reveal>
      <h2 className="display text-4xl text-ink sm:text-5xl md:text-6xl">
        <SplitText text={title} />
      </h2>
    </div>
  );
}
