"use client";

import { useTranslation } from "react-i18next";
import type { SkillCategory } from "@/lib/types";
import { useLocalized } from "@/lib/locale";
import { SectionHeading } from "../ui/section-heading";
import { Reveal } from "../ui/reveal";
import { Marquee } from "../ui/marquee";

export function Stack({ items, keywords }: { items: SkillCategory[]; keywords: string[] }) {
  const { t } = useTranslation();
  const loc = useLocalized();

  return (
    <section id="stack" className="scroll-mt-24 py-20 md:py-28">
      <Reveal>
        <Marquee items={keywords} />
      </Reveal>

      <div className="mx-auto mt-16 max-w-6xl px-6 md:mt-24">
        <SectionHeading label={t("stack.label")} title={t("stack.title")} />

        <div className="border-t border-line">
          {items.map((cat, i) => (
            <Reveal key={loc(cat.category)} delay={Math.min(i * 0.04, 0.2)}>
              <div className="grid gap-3 border-b border-line py-7 md:grid-cols-4 md:gap-6 md:py-9">
                <h3 className="display text-lg text-muted md:col-span-1">{loc(cat.category)}</h3>
                <ul className="flex flex-wrap gap-x-7 gap-y-2 md:col-span-3">
                  {cat.items.map((item) => (
                    <li key={item} className="text-lg text-ink md:text-xl">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
