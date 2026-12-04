"use client";

import { useTranslation } from "react-i18next";
import { Spotlight } from "../ui/spotlight";
import { Stagger } from "../ui/reveal";

export function Hero() {
  const { t } = useTranslation();

  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <Spotlight />

      <div className="relative mx-auto max-w-6xl px-6">
        <Stagger className="flex max-w-3xl flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-4 py-1.5 text-sm text-muted backdrop-blur">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            {t("hero.badge")}
          </span>

          <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl">
            {t("hero.titleA")}{" "}
            <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
              {t("hero.titleB")}
            </span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-muted">{t("hero.subtitle")}</p>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-accent px-6 py-3 font-display text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5 hover:shadow-accent/40"
            >
              {t("hero.cta")}
            </a>
            <a
              href="/resume.pdf"
              download="Rehan-Ali-Syed-CV.pdf"
              className="rounded-full border border-line bg-surface px-6 py-3 font-display text-sm font-semibold text-ink transition-colors hover:border-accent/60"
            >
              {t("hero.downloadCv")}
            </a>
          </div>
        </Stagger>
      </div>
    </section>
  );
}
