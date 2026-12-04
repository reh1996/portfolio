import { useTranslation } from 'react-i18next'

const year = new Date().getFullYear()

export function Footer({ github, linkedin, email }: { github?: string; linkedin?: string; email?: string }) {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row md:px-10">
        <p>
          © {year} Rehan Ali Syed. {t('footer.rights')}
        </p>
        <p className="font-mono text-xs">{t('footer.builtWith')}</p>
        <div className="flex gap-5">
          {github && (
            <a href={github} target="_blank" rel="noreferrer" className="link-underline hover:text-ink">
              GitHub
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noreferrer" className="link-underline hover:text-ink">
              LinkedIn
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} className="link-underline hover:text-ink">
              Email
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
