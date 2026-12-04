"use client";

import { useTranslation } from "react-i18next";

const year = new Date().getFullYear();

export function Footer({ github, linkedin, email }: { github: string; linkedin: string; email: string }) {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {year} Rehan Ali Syed. {t("footer.rights")}
        </p>
        <p className="font-mono text-xs">{t("footer.builtWith")}</p>
        <div className="flex gap-5">
          <a href={github} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
            GitHub
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
            LinkedIn
          </a>
          <a href={`mailto:${email}`} className="transition-colors hover:text-ink">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
