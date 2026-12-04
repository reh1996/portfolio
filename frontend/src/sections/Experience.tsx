import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useScroll, useSpring } from 'framer-motion'
import type { Experience as Exp } from '../types/content'
import { useLocalized } from '../lib/locale'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

function formatPeriod(start: string, end: string, present: string, lang: string) {
  const fmt = (ym: string) => {
    const [y, m] = ym.split('-')
    if (!m) return y
    const date = new Date(Number(y), Number(m) - 1)
    return date.toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', { month: 'short', year: 'numeric' })
  }
  return `${fmt(start)} — ${end ? fmt(end) : present}`
}

export function Experience({ items }: { items: Exp[] }) {
  const { t, i18n } = useTranslation()
  const loc = useLocalized()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 })

  return (
    <section id="experience" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-36">
      <SectionHeading index="02" label={t('experience.label')} title={t('experience.title')} />

      <div ref={ref} className="relative">
        {/* animated timeline spine */}
        <div className="absolute top-0 bottom-0 left-0 hidden w-px bg-line md:block">
          <motion.div className="h-full w-px origin-top bg-accent" style={{ scaleY: progress }} />
        </div>

        <div className="space-y-20 md:pl-14">
          {items.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 0.05}>
              <article className="group relative">
                <span className="absolute top-2 -left-[3.85rem] hidden h-3 w-3 rounded-full border-2 border-accent bg-bg transition-colors group-hover:bg-accent md:block" />
                <div className="flex flex-col justify-between gap-2 md:flex-row md:items-baseline">
                  <h3 className="display text-2xl text-ink md:text-3xl">{exp.company}</h3>
                  <span className="font-mono text-sm text-muted">
                    {formatPeriod(exp.start, exp.end, t('experience.present'), i18n.language)}
                  </span>
                </div>
                <p className="mt-1 text-accent">{loc(exp.role)} · <span className="text-muted">{exp.location}</span></p>

                <ul className="mt-5 max-w-3xl space-y-2.5">
                  {exp.highlights.map((h, hi) => (
                    <li key={hi} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                      {loc(h)}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-surface px-3 py-1 font-mono text-xs text-muted transition-colors group-hover:text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
