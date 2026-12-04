"use client";

import { useTranslation } from "react-i18next";
import type { Education as Edu } from "@/lib/types";
import { useLocalized } from "@/lib/locale";
import { SectionHeading } from "../ui/section-heading";
import { Reveal } from "../ui/reveal";
import { Card } from "../ui/card";
import { TiltCard } from "../ui/tilt-card";

export function Education({ items }: { items: Edu[] }) {
  const { t } = useTranslation();
  const loc = useLocalized();

  return (
    <section id="education" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <SectionHeading label={t("education.label")} title={t("education.title")} />

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((edu, i) => (
          <Reveal key={edu.institution} delay={i * 0.08}>
            <TiltCard className="h-full">
              <Card className="h-full p-6 md:p-8">
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <h3 className="display text-xl text-ink md:text-2xl">{loc(edu.degree)}</h3>
                <span className="shrink-0 font-mono text-xs text-muted">
                  {edu.start}-{edu.end}
                </span>
              </div>
              <p className="text-accent">{edu.institution}</p>
              <p className="mt-0.5 text-sm text-muted">{edu.location}</p>
              {edu.thesis && (
                <p className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-muted">
                  <span className="font-mono text-xs text-ink uppercase">{t("education.thesis")}: </span>
                  {loc(edu.thesis)}
                </p>
              )}
              </Card>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
