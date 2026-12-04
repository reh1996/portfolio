import { useTranslation } from 'react-i18next'
import type { Education as Edu } from '../types/content'
import { useLocalized } from '../lib/locale'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

export function Education({ items }: { items: Edu[] }) {
  const { t } = useTranslation()
  const loc = useLocalized()

  return (
    <section id="education" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-36">
      <SectionHeading index="06" label={t('education.label')} title={t('education.title')} />

      <div className="grid gap-6 md:grid-cols-2">
        {items.map((edu, i) => (
          <Reveal key={edu.institution} delay={i * 0.1}>
            <article className="h-full rounded-2xl border border-line bg-surface/50 p-8 transition-colors hover:border-accent/40">
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h3 className="display text-xl text-ink md:text-2xl">{loc(edu.degree)}</h3>
                <span className="shrink-0 font-mono text-sm text-muted">
                  {edu.start}–{edu.end}
                </span>
              </div>
              <p className="text-accent">{edu.institution}</p>
              <p className="mt-1 text-sm text-muted">{edu.location}</p>
              {edu.thesis && (
                <p className="mt-5 border-t border-line pt-5 text-sm leading-relaxed text-muted">
                  <span className="font-mono text-xs tracking-wider text-ink uppercase">{t('education.thesis')}: </span>
                  {loc(edu.thesis)}
                </p>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
