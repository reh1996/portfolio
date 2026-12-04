"use client";

import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { Experience as Exp } from "@/lib/types";
import { useLocalized } from "@/lib/locale";
import { SectionHeading } from "../ui/section-heading";
import { Reveal } from "../ui/reveal";
import { GlowCard } from "../ui/glow-card";

function formatPeriod(start: string, end: string, present: string, lang: string) {
  const fmt = (ym: string) => {
    const [y, m] = ym.split("-");
    if (!m) return y;
    return new Date(Number(y), Number(m) - 1).toLocaleDateString(
      lang === "de" ? "de-DE" : "en-GB",
      { month: "short", year: "numeric" },
    );
  };
  return `${fmt(start)} — ${end ? fmt(end) : present}`;
}

export function Experience({ items }: { items: Exp[] }) {
  const { t, i18n } = useTranslation();
  const loc = useLocalized();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <SectionHeading label={t("experience.label")} title={t("experience.title")} />

      <div ref={ref} className="relative">
        {/* timeline spine with scroll-linked gradient fill */}
        <div className="absolute top-1 bottom-1 left-[7px] w-px bg-line md:left-[9px]" aria-hidden>
          <motion.div
            className="h-full w-px origin-top bg-gradient-to-b from-accent to-accent-2"
            style={{ scaleY: reduced ? 1 : progress }}
          />
        </div>

        <div className="space-y-10 pl-9 md:pl-14">
          {items.map((exp, i) => (
            <Reveal key={exp.company} delay={Math.min(i * 0.05, 0.15)}>
              <article className="relative">
                <span
                  className="absolute top-7 -left-[34px] h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg md:-left-[54px] md:h-[19px] md:w-[19px] md:border-[3px]"
                  aria-hidden
                />
                <GlowCard className="p-6 md:p-8">
                  <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
                    <h3 className="font-display text-xl font-semibold text-ink md:text-2xl">
                      {exp.company}
                    </h3>
                    <span className="font-mono text-xs text-muted md:text-sm">
                      {formatPeriod(exp.start, exp.end, t("experience.present"), i18n.language)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-accent md:text-base">
                    {loc(exp.role)} · <span className="text-muted">{exp.location}</span>
                  </p>

                  <ul className="mt-5 space-y-2">
                    {exp.highlights.map((h, hi) => (
                      <li key={hi} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent-2" aria-hidden />
                        {loc(h)}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
