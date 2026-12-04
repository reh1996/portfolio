"use client";

import { useTranslation } from "react-i18next";
import type { Profile } from "@/lib/types";
import { useLocalized } from "@/lib/locale";
import { Reveal } from "../ui/reveal";
import { Card } from "../ui/card";
import { TiltCard } from "../ui/tilt-card";

export function About({ profile }: { profile: Profile }) {
  const { t } = useTranslation();
  const loc = useLocalized();

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      {/* Big editorial statement */}
      <Reveal>
        <p className="max-w-4xl text-2xl leading-snug text-ink sm:text-3xl md:text-4xl">
          {t("about.statement")}
        </p>
      </Reveal>

      <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-2">
        <Reveal>
          <span className="mb-3 block font-mono text-sm text-muted">_ {t("about.thisIsMe")}</span>
          <h2 className="display mb-6 text-4xl text-ink md:text-5xl">{t("about.hiIm")}</h2>
          <p className="max-w-lg leading-relaxed text-muted">{loc(profile.summary)}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <TiltCard>
            <Card className="p-6 md:p-8">
            <h3 className="display mb-5 text-xl text-ink">{t("about.facts")}</h3>
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between gap-6 border-b border-line pb-4">
                <dt className="text-muted">{t("about.location")}</dt>
                <dd className="text-right text-ink">{t("about.locationValue")}</dd>
              </div>
              <div className="border-b border-line pb-4">
                <dd className="text-ink">{t("about.permit")}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-line pb-4">
                <dt className="text-muted">{t("about.langTitle")}</dt>
                <dd className="text-right text-ink">
                  {profile.languages.map((l) => `${loc(l.name)} (${l.level.split(" ")[0]})`).join(" · ")}
                </dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-muted">GitHub</dt>
                <dd>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent transition-opacity hover:opacity-80"
                  >
                    {t("about.githubCta")} ↗
                  </a>
                </dd>
              </div>
            </dl>
            </Card>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
