"use client";

import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { Experience as Exp } from "@/lib/types";
import { useLocalized } from "@/lib/locale";
import { SectionHeading } from "../ui/section-heading";
import { Reveal } from "../ui/reveal";

function formatPeriod(start: string, end: string, present: string, lang: string) {
  const fmt = (ym: string) => {
    const [y, m] = ym.split("-");
    if (!m) return y;
    return new Date(Number(y), Number(m) - 1).toLocaleDateString(
      lang === "de" ? "de-DE" : "en-GB",
      { month: "short", year: "numeric" },
    );
  };
  return `${fmt(start)} - ${end ? fmt(end) : present}`;
}

export function Experience({ items }: { items: Exp[] }) {
  const { t, i18n } = useTranslation();
  const loc = useLocalized();
  const [openCompany, setOpenCompany] = useState<string | null>(items[0]?.company ?? null);
  const reduced = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <SectionHeading label={t("experience.label")} title={t("experience.title")} />

      <div ref={listRef} className="relative border-t border-line md:pl-10">
        {/* scroll-linked timeline spine */}
        <div className="absolute top-0 bottom-0 left-0 hidden w-px bg-line md:block" aria-hidden>
          <motion.div
            className="bg-accent h-full w-px origin-top will-change-transform"
            style={{ scaleY: reduced ? 1 : progress }}
          />
        </div>
        {items.map((exp) => {
          const open = openCompany === exp.company;
          return (
            <Reveal key={exp.company}>
              <article className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenCompany(open ? null : exp.company)}
                  aria-expanded={open}
                  className="group flex w-full flex-col gap-1 py-7 text-left md:flex-row md:items-baseline md:justify-between md:py-9"
                >
                  <div>
                    <h3
                      className={`display text-2xl transition-colors md:text-3xl ${
                        open ? "text-accent" : "text-ink group-hover:text-accent"
                      }`}
                    >
                      {exp.company}
                    </h3>
                    <p className="mt-1 text-muted">
                      {loc(exp.role)} · {exp.location}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-sm text-muted">
                    {formatPeriod(exp.start, exp.end, t("experience.present"), i18n.language)}
                  </span>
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
                      <div className="pb-9">
                        <ul className="max-w-3xl space-y-2.5">
                          {exp.highlights.map((h, hi) => (
                            <li key={hi} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                              <span className="text-accent mt-0.5 shrink-0 font-mono" aria-hidden>
                                —
                              </span>
                              {loc(h)}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {exp.tech.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-line/40 px-3 py-1 font-mono text-xs text-ink"
                            >
                              {tech}
                            </span>
                          ))}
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
    </section>
  );
}
