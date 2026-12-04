"use client";

import { useTranslation } from "react-i18next";
import type { SkillCategory } from "@/lib/types";
import { useLocalized } from "@/lib/locale";
import { SectionHeading } from "../ui/section-heading";
import { Reveal } from "../ui/reveal";
import { Marquee } from "../ui/marquee";
import { GlowCard } from "../ui/glow-card";

export function Stack({ items, keywords }: { items: SkillCategory[]; keywords: string[] }) {
  const { t } = useTranslation();
  const loc = useLocalized();

  return (
    <section id="stack" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label={t("stack.label")} title={t("stack.title")} />
      </div>

      <Reveal>
        <Marquee items={keywords} />
      </Reveal>

      <div className="mx-auto mt-10 grid max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((cat, i) => (
          <Reveal key={loc(cat.category)} delay={Math.min(i * 0.05, 0.25)}>
            <GlowCard className="h-full p-6">
              <h3 className="mb-3.5 font-mono text-xs tracking-wider text-accent uppercase">
                {loc(cat.category)}
              </h3>
              <ul className="space-y-1.5">
                {cat.items.map((item) => (
                  <li key={item} className="text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
