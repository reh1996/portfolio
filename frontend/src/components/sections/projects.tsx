"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";
import type { Project } from "@/lib/types";
import { useLocalized } from "@/lib/locale";
import { SectionHeading } from "../ui/section-heading";
import { Reveal } from "../ui/reveal";
import { HoverPill } from "../ui/hover-pill";

export function Projects({ items }: { items: Project[] }) {
  const { t } = useTranslation();
  const loc = useLocalized();
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <SectionHeading label={t("projects.label")} title={t("projects.title")} />

      <HoverPill label={openSlug ? "Close" : "Open"}>
        <div className="border-t border-line">
          {items.map((p, i) => {
          const open = openSlug === p.slug;
          return (
            <Reveal key={p.slug}>
              <article className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenSlug(open ? null : p.slug)}
                  aria-expanded={open}
                  className="group flex w-full items-baseline gap-5 py-7 text-left md:gap-8 md:py-9"
                >
                  <span className="shrink-0 font-mono text-sm text-accent">
                    _0{i + 1}.
                  </span>
                  <div className="flex-1">
                    <h3
                      className={`display text-2xl transition-colors sm:text-3xl md:text-4xl ${
                        open ? "text-accent" : "text-ink group-hover:text-accent"
                      }`}
                    >
                      {p.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted">
                      {p.client ? `${p.client} · ${t("projects.clientProject")}` : t("projects.personalProject")}
                      {p.period ? ` · ${p.period}` : ""}
                    </p>
                  </div>
                  <motion.span
                    animate={{ rotate: open ? 45 : 0 }}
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
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-9 md:grid-cols-2 md:pl-[4.1rem]">
                        <div>
                          <p className="text-ink">{loc(p.description)}</p>
                          <ul className="mt-4 space-y-2">
                            {p.highlights.map((h, hi) => (
                              <li key={hi} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                                <span className="text-accent mt-0.5 shrink-0 font-mono" aria-hidden>
                                  —
                                </span>
                                {loc(h)}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex flex-col items-start justify-between gap-5">
                          <div className="flex flex-wrap gap-2">
                            {p.tech.map((tech) => (
                              <span key={tech} className="rounded-full bg-line/40 px-3 py-1 font-mono text-xs text-ink">
                                {tech}
                              </span>
                            ))}
                          </div>
                          {p.repo && (
                            <a
                              href={p.repo}
                              target="_blank"
                              rel="noreferrer"
                              className="text-accent text-sm transition-opacity hover:opacity-80"
                            >
                              {t("projects.viewRepo")} ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          );
        })}
        </div>
      </HoverPill>
    </section>
  );
}
