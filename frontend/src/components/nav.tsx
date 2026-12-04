"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";
import { ThemeToggle } from "./theme-toggle";
import { ScrollProgress } from "./ui/scroll-progress";
import { useMounted, useScrolled } from "@/lib/hooks";

const sections = ["about", "stack", "experience", "projects", "education", "contact"] as const;

export function Nav({ email }: { email: string }) {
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
      <ScrollProgress />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled && !open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="display text-xl text-ink">
            Rehan<span className="text-accent">.</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t("a11y.toggleLanguage")}
              className="flex h-10 items-center rounded border border-line px-3 font-mono text-xs text-muted transition-colors hover:border-muted hover:text-ink"
            >
              {langLabel}
            </button>
            <ThemeToggle />
            <button
              type="button"
              className="z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded border border-line transition-colors hover:border-muted"
              onClick={() => setOpen(!open)}
              aria-label={open ? t("a11y.closeMenu") : t("a11y.openMenu")}
              aria-expanded={open}
            >
              <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 3.5 : 0 }} className="h-px w-5 bg-ink" />
              <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -3.5 : 0 }} className="h-px w-5 bg-ink" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg px-8 md:px-[12vw]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav className="flex flex-col">
              {sections.map((s, i) => (
                <motion.a
                  key={s}
                  href={`#${s}`}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-4 border-b border-line py-4"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.05 }}
                >
                  <span className="font-mono text-sm text-accent">_0{i + 1}.</span>
                  <span className="display text-3xl text-ink transition-colors group-hover:text-accent sm:text-4xl md:text-5xl">
                    {t(`nav.${s}`)}
                  </span>
                </motion.a>
              ))}
            </nav>
            <motion.a
              href={`mailto:${email}`}
              className="mt-10 font-mono text-sm text-muted transition-colors hover:text-accent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              {email}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vertical email rail (desktop) */}
      <a
        href={`mailto:${email}`}
        className="rail-text fixed right-5 bottom-28 z-30 hidden font-mono text-xs tracking-widest text-muted transition-colors hover:text-accent lg:block"
      >
        {email}
      </a>
    </>
  );
}
