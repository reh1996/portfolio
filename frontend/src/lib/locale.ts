"use client";

import { useTranslation } from "react-i18next";
import type { L } from "./types";

/** Picks the current language's variant from a bilingual string. */
export function useLocalized() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith("de") ? "de" : "en";
  return (l: L | undefined): string => (l ? l[lang] || l.en : "");
}
