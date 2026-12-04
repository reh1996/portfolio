import { Reveal } from './Reveal'

/** Numbered section label + large display title, shared by all sections. */
export function SectionHeading({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <div className="mb-14 md:mb-20">
      <Reveal>
        <div className="mb-4 flex items-center gap-3 font-mono text-sm text-accent">
          <span>{index}</span>
          <span className="h-px w-10 bg-accent/40" />
          <span className="uppercase tracking-[0.2em]">{label}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="display text-4xl text-ink sm:text-5xl md:text-6xl">{title}</h2>
      </Reveal>
    </div>
  )
}
