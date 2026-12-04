import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { GitHubRepo, GitHubStats as Stats } from '../types/content'
import { api } from '../lib/api'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

export function GitHub({ profileUrl }: { profileUrl: string }) {
  const { t } = useTranslation()
  const [repos, setRepos] = useState<GitHubRepo[] | null>(null)
  const [stats, setStats] = useState<Stats | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    Promise.all([api.githubRepos(), api.githubStats()])
      .then(([r, s]) => {
        if (cancelled) return
        setRepos(r.slice(0, 6))
        setStats(s)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section id="github" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-36">
      <SectionHeading index="05" label={t('github.label')} title={t('github.title')} />

      {failed && (
        <Reveal>
          <p className="text-muted">
            {t('github.unavailable')}{' '}
            <a href={profileUrl} target="_blank" rel="noreferrer" className="link-underline text-accent">
              {t('github.viewProfile')} ↗
            </a>
          </p>
        </Reveal>
      )}

      {stats && (
        <Reveal className="mb-10 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {[
            { value: stats.public_repos, label: t('github.repos') },
            { value: stats.followers, label: t('github.followers') },
            { value: stats.total_stars, label: t('github.stars') },
          ].map((s) => (
            <div key={s.label} className="bg-bg p-6 text-center md:p-8">
              <div className="display text-3xl text-accent md:text-5xl">{s.value}</div>
              <div className="mt-2 text-xs text-muted md:text-sm">{s.label}</div>
            </div>
          ))}
        </Reveal>
      )}

      {repos && repos.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, i) => (
            <Reveal key={repo.name} delay={Math.min(i * 0.06, 0.3)}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface/50 p-6 transition-colors hover:border-accent/40 hover:bg-surface"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-semibold text-ink transition-colors group-hover:text-accent">
                      {repo.name}
                    </h3>
                    <span className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" aria-hidden>
                      ↗
                    </span>
                  </div>
                  {repo.description && <p className="mt-2 line-clamp-2 text-sm text-muted">{repo.description}</p>}
                </div>
                <div className="mt-5 flex items-center gap-4 font-mono text-xs text-muted">
                  {repo.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-accent/70" />
                      {repo.language}
                    </span>
                  )}
                  <span>★ {repo.stargazers_count}</span>
                  <span>⑂ {repo.forks_count}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      )}

      {(stats || repos) && (
        <Reveal className="mt-10">
          <a href={profileUrl} target="_blank" rel="noreferrer" className="link-underline font-mono text-sm text-accent">
            {t('github.viewProfile')} ↗
          </a>
        </Reveal>
      )}
    </section>
  )
}
