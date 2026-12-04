"use client";

import { useTranslation } from "react-i18next";
import { Stagger } from "../ui/reveal";
import { Reveal } from "../ui/reveal";

/** Sparse decorative cross marks, as in the reference's background points. */
function Decor() {
  const marks = [
    { top: "18%", left: "68%" },
    { top: "38%", left: "88%" },
    { top: "70%", left: "76%" },
    { top: "12%", left: "42%" },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
      {marks.map((m, i) => (
        <span key={i} className="absolute font-mono text-lg text-line select-none" style={m}>
          +
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  const { t } = useTranslation();

  const stats = [
    { value: "4+", label: t("hero.statsYears") },
    { value: "2", label: t("hero.statsClients") },
    { value: "500K", label: t("hero.statsRequests") },
  ];

  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-20">
      <Decor />

      <div className="relative mx-auto max-w-6xl px-6">
        <Stagger className="flex max-w-3xl flex-col items-start gap-7">
          <h1 className="display text-[clamp(3.4rem,11vw,8.5rem)] text-ink">
            {t("hero.titleA")}
            <br />
            {t("hero.titleB")}
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-muted">{t("hero.subtitle")}</p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="bg-accent-fill flex h-12 items-center rounded px-8 font-display text-lg tracking-wide text-[#212121] uppercase transition-transform hover:-translate-y-0.5"
            >
              {t("hero.cta")}
            </a>
            <a
              href="/resume.pdf"
              download="Rehan-Ali-Syed-Resume.pdf"
              className="flex h-12 items-center rounded border border-line px-8 text-base text-ink transition-colors hover:border-muted"
            >
              {t("hero.downloadCv")}
            </a>
          </div>

          <p className="flex items-center gap-2.5 text-sm text-muted">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="bg-accent absolute h-full w-full animate-ping rounded-full opacity-60" />
              <span className="bg-accent relative h-2 w-2 rounded-full" />
            </span>
            {t("hero.badge")}
          </p>
        </Stagger>

        {/* Stats row */}
        <Reveal delay={0.3}>
          <div className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-line pt-8 md:mt-20">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="display text-3xl text-accent md:text-5xl">{s.value}</div>
                <div className="mt-1.5 text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
