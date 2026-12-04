import { useTranslation } from 'react-i18next'
import type { SkillCategory } from '../types/content'
import { useLocalized } from '../lib/locale'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

export function Skills({ items }: { items: SkillCategory[] }) {
  const { t } = useTranslation()
  const loc = useLocalized()

  return (
    <section id="skills" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-36">
      <SectionHeading index="04" label={t('skills.label')} title={t('skills.title')} />

      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {items.map((cat, i) => (
          <Reveal key={loc(cat.category)} delay={Math.min(i * 0.06, 0.3)} className="group bg-bg p-7 transition-colors hover:bg-surface">
            <h3 className="mb-4 font-mono text-xs tracking-[0.18em] text-accent uppercase">{loc(cat.category)}</h3>
            <ul className="space-y-1.5">
              {cat.items.map((item) => (
                <li key={item} className="text-[15px] text-muted transition-colors group-hover:text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
