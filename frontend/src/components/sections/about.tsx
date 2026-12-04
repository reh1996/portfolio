"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { GitHubStats, Profile } from "@/lib/types";
import { api } from "@/lib/api";
import { useLocalized } from "@/lib/locale";
import { SectionHeading } from "../ui/section-heading";
import { Reveal } from "../ui/reveal";
import { GlowCard } from "../ui/glow-card";

export function About({ profile }: { profile: Profile }) {
  const { t } = useTranslation();
  const loc = useLocalized();
  const [gh, setGh] = useState<GitHubStats | null>(null);

  useEffect(() => {
    let cancelled = false;
    api
      .githubStats()
      .then((s) => {
        if (!cancelled) setGh(s);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <SectionHeading label={t("about.label")} title={t("about.title")} />

      <div className="grid gap-4 md:grid-cols-6">
        {/* Summary — large tile */}
        <Reveal className="md:col-span-4">
          <GlowCard className="h-full p-7 md:p-8">
            <h3 className="mb-3 font-mono text-xs tracking-wider text-accent uppercase">
              {t("about.summaryTitle")}
            </h3>
            <p className="text-base leading-relaxed text-muted md:text-lg">{loc(profile.summary)}</p>
          </GlowCard>
        </Reveal>

        {/* Stats — stacked tile */}
        <Reveal delay={0.08} className="md:col-span-2">
          <GlowCard className="flex h-full flex-col justify-between gap-5 p-7">
            {[
              { value: "4+", label: t("about.statsYears") },
              { value: "2", label: t("about.statsClients") },
              { value: "500K", label: t("about.statsRequests") },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl font-semibold text-ink">
                  <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
                    {s.value}
                  </span>
                </div>
                <div className="mt-0.5 text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </GlowCard>
        </Reveal>

        {/* Location & permit */}
        <Reveal delay={0.05} className="md:col-span-2">
          <GlowCard className="h-full p-7">
            <h3 className="mb-3 font-mono text-xs tracking-wider text-accent uppercase">
              {t("about.location")}
            </h3>
            <p className="font-display text-xl font-medium text-ink">{t("about.locationValue")}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t("about.permit")}</p>
          </GlowCard>
        </Reveal>

        {/* Current focus */}
        <Reveal delay={0.1} className="md:col-span-2">
          <GlowCard className="h-full p-7">
            <h3 className="mb-3 font-mono text-xs tracking-wider text-accent uppercase">
              {t("about.focus")}
            </h3>
            <p className="text-sm leading-relaxed text-muted">{t("about.focusValue")}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {profile.keywords.slice(0, 5).map((k) => (
                <span key={k} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-muted">
                  {k}
                </span>
              ))}
            </div>
          </GlowCard>
        </Reveal>

        {/* Languages + GitHub */}
        <Reveal delay={0.15} className="md:col-span-2">
          <GlowCard className="flex h-full flex-col justify-between p-7">
            <div>
              <h3 className="mb-3 font-mono text-xs tracking-wider text-accent uppercase">
                {t("about.langTitle")}
              </h3>
              <ul className="space-y-1.5 text-sm text-muted">
                {profile.languages.map((l) => (
                  <li key={l.level} className="flex justify-between">
                    <span>{loc(l.name)}</span>
                    <span className="font-mono text-xs">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-accent transition-colors hover:text-accent-2"
            >
              {t("about.githubCta")}
              {gh && (
                <span className="font-mono text-xs text-muted">
                  · {gh.public_repos} {t("about.repos")}
                </span>
              )}
              <span aria-hidden>↗</span>
            </a>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
