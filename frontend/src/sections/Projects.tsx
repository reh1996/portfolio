import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import type { Project } from '../types/content'
import { useLocalized } from '../lib/locale'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

export function Projects({ items }: { items: Project[] }) {
  const { t } = useTranslation()
  const loc = useLocalized()
  const [openSlug, setOpenSlug] = useState<string | null>(null)

  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-36">
      <SectionHeading index="03" label={t('projects.label')} title={t('projects.title')} />

      <div className="border-t border-line">
        {items.map((p, i) => {
          const open = openSlug === p.slug
          return (
            <Reveal key={p.slug} delay={Math.min(i * 0.04, 0.2)}>
              <article className="border-b border-line">
                <button
                  onClick={() => setOpenSlug(open ? null : p.slug)}
                  className="group flex w-full items-center gap-6 py-7 text-left md:gap-10 md:py-9"
                  aria-expanded={open}
                >
                  <span className="font-mono text-sm text-muted transition-colors group-hover:text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1">
                    <h3
                      className={`display text-2xl transition-all duration-300 sm:text-3xl md:text-4xl ${
                        open ? 'text-accent' : 'text-ink group-hover:translate-x-2 group-hover:text-accent'
                      }`}
                    >
                      {p.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {p.client ? `${p.client} · ${t('projects.clientProject')}` : t('projects.personalProject')}
                      {p.period ? ` · ${p.period}` : ''}
                    </p>
                  </div>
                  <motion.span
                    animate={{ rotate: open ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-2xl text-muted transition-colors group-hover:text-accent"
                    aria-hidden
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-10 md:grid-cols-2 md:pl-[4.5rem]">
                        <div>
                          <p className="text-lg text-ink">{loc(p.description)}</p>
                          <ul className="mt-4 space-y-2">
                            {p.highlights.map((h, hi) => (
                              <li key={hi} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                                {loc(h)}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex flex-col items-start justify-between gap-6">
                          <div className="flex flex-wrap gap-2">
                            {p.tech.map((tech) => (
                              <span key={tech} className="rounded-full bg-surface px-3 py-1 font-mono text-xs text-muted">
                                {tech}
                              </span>
                            ))}
                          </div>
                          {p.repo && (
                            <a
                              href={p.repo}
                              target="_blank"
                              rel="noreferrer"
                              className="link-underline font-mono text-sm text-accent"
                            >
                              {t('projects.viewRepo')} ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
