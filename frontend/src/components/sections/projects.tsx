"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";
import type { Project } from "@/lib/types";
import { useLocalized } from "@/lib/locale";
import { SectionHeading } from "../ui/section-heading";
import { Reveal } from "../ui/reveal";
import { GlowCard } from "../ui/glow-card";

export function Projects({ items }: { items: Project[] }) {
  const { t } = useTranslation();
  const loc = useLocalized();
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <SectionHeading label={t("projects.label")} title={t("projects.title")} />

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((p, i) => {
          const open = openSlug === p.slug;
          return (
            <Reveal key={p.slug} delay={Math.min(i * 0.05, 0.2)} className={open ? "md:col-span-2" : ""}>
              <GlowCard as="article" className="flex h-full flex-col p-6 md:p-7">
                <div className="mb-3 flex items-start justify-between gap-4">
                  <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-muted">
                    {p.client ? `${p.client} · ${t("projects.clientProject")}` : t("projects.personalProject")}
                  </span>
                  {p.period && <span className="font-mono text-xs text-muted">{p.period}</span>}
                </div>

                <h3 className="font-display text-xl font-semibold text-ink md:text-2xl">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">{loc(p.description)}</p>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="mt-4 space-y-2 border-t border-line pt-4">
                        {p.highlights.map((h, hi) => (
                          <li key={hi} className="flex gap-3 text-sm leading-relaxed text-muted">
                            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent-2" aria-hidden />
                            {loc(h)}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((tech) => (
                    <span key={tech} className="rounded-full bg-bg px-2.5 py-0.5 font-mono text-xs text-muted">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={() => setOpenSlug(open ? null : p.slug)}
                    aria-expanded={open}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-2"
                  >
                    {t("projects.caseStudy")}
                    <motion.span animate={{ rotate: open ? 180 : 0 }} aria-hidden className="text-xs">
                      ▾
                    </motion.span>
                  </button>
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {t("projects.viewRepo")} ↗
                    </a>
                  )}
                </div>
              </GlowCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
