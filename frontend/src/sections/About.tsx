import { useTranslation } from 'react-i18next'
import type { Profile } from '../types/content'
import { useLocalized } from '../lib/locale'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

export function About({ profile }: { profile: Profile }) {
  const { t } = useTranslation()
  const loc = useLocalized()

  const stats = [
    { value: '4+', label: t('about.yearsExp') },
    { value: '500K', label: t('about.dailyRequests') },
    { value: '2', label: t('about.enterpriseClients') },
    { value: '3', label: t('about.languagesSpoken') },
  ]

  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-36">
      <SectionHeading index="01" label={t('about.label')} title={t('about.title')} />

      <div className="grid gap-14 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <p className="text-xl leading-relaxed text-muted md:text-2xl">
            <span className="text-ink">{profile.name}</span> — {loc(profile.summary)}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {profile.languages.map((l) => (
              <span key={l.level} className="rounded-full border border-line px-4 py-1.5 font-mono text-xs text-muted">
                {loc(l.name)} · {l.level}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:col-span-2">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="bg-bg p-6 md:p-8">
              <div className="display text-4xl text-accent md:text-5xl">{s.value}</div>
              <div className="mt-2 text-sm text-muted">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
