"use client";

import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { EASE } from "@/lib/motion";
import { SplitText } from "../ui/split-text";
import { NumberTicker } from "../ui/number-ticker";
import { HeroBackground } from "../ui/hero-background";
import { Magnetic } from "../ui/magnetic";
import { Reveal } from "../ui/reveal";

export function Hero() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  const stats = [
    { value: "4+", label: t("hero.statsYears") },
    { value: "2", label: t("hero.statsClients") },
    { value: "500K", label: t("hero.statsRequests") },
  ];

  const rise = (delay: number) => ({
    initial: reduced ? undefined : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  });

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-20">
      <HeroBackground />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          style={reduced ? undefined : { y: titleY, opacity: fade }}
          className="flex max-w-3xl flex-col items-start gap-7 will-change-transform"
        >
          <h1 className="display text-[clamp(2.75rem,7.5vw,5.5rem)] text-ink">
            <SplitText text={t("hero.titleA")} className="block" delay={0.1} />
            <SplitText text={t("hero.titleB")} className="block" delay={0.28} />
          </h1>

          <motion.p {...rise(0.75)} className="max-w-xl text-lg leading-relaxed text-muted">
            {t("hero.subtitle")}
          </motion.p>

          <motion.div {...rise(0.9)} className="flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#contact"
                className="bg-accent-fill flex h-12 items-center rounded px-8 font-display text-lg tracking-wide text-[#212121] uppercase transition-transform hover:-translate-y-0.5"
              >
                {t("hero.cta")}
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                href="/resume.pdf"
                download="Rehan-Ali-Syed-Resume.pdf"
                className="flex h-12 items-center rounded border border-line px-8 text-base text-ink transition-colors hover:border-muted"
              >
                {t("hero.downloadCv")}
              </a>
            </Magnetic>
          </motion.div>

          <motion.p {...rise(1.05)} className="flex items-center gap-2.5 text-sm text-muted">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="bg-accent absolute h-full w-full animate-ping rounded-full opacity-60" />
              <span className="bg-accent relative h-2 w-2 rounded-full" />
            </span>
            {t("hero.badge")}
          </motion.p>
        </motion.div>

        {/* Count-up stats row */}
        <Reveal delay={0.25}>
          <div className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-line pt-8 md:mt-20">
            {stats.map((s) => (
              <div key={s.label}>
                <NumberTicker value={s.value} className="display text-accent text-3xl md:text-5xl" />
                <div className="mt-1.5 text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
