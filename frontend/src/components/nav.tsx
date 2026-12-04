"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";
import { ThemeToggle } from "./theme-toggle";
import { useMounted, useScrolled } from "@/lib/hooks";

const sections = ["about", "stack", "experience", "projects", "education", "contact"] as const;

export function Nav() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const mounted = useMounted();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleLang = () => {
    void i18n.changeLanguage(i18n.language?.startsWith("de") ? "en" : "de");
  };
  const langLabel = mounted && i18n.language?.startsWith("de") ? "EN" : "DE";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <a href="#top" className="font-display text-lg font-semibold tracking-tight text-ink">
            Rehan<span className="text-accent"> Ali Syed</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {sections.map((s) => (
              <a
                key={s}
                href={`#${s}`}
                className="rounded-full px-3.5 py-1.5 text-sm text-muted transition-colors hover:bg-surface hover:text-ink"
              >
                {t(`nav.${s}`)}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t("a11y.toggleLanguage")}
              className="flex h-9 items-center rounded-full border border-line px-3 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
            >
              {langLabel}
            </button>
            <ThemeToggle />
            <button
              type="button"
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-line md:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? t("a11y.closeMenu") : t("a11y.openMenu")}
              aria-expanded={open}
            >
              <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 3.5 : 0 }} className="h-px w-4 bg-ink" />
              <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -3.5 : 0 }} className="h-px w-4 bg-ink" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-bg px-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {sections.map((s, i) => (
              <motion.a
                key={s}
                href={`#${s}`}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 font-display text-2xl font-medium text-ink hover:bg-surface"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 + i * 0.05 }}
              >
                <span className="mr-3 font-mono text-sm text-accent">0{i + 1}</span>
                {t(`nav.${s}`)}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
