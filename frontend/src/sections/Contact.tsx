import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import type { Profile } from '../types/content'
import { api } from '../lib/api'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { Magnetic } from '../components/Magnetic'

type Status = 'idle' | 'sending' | 'success' | 'rate_limited' | 'error'

const inputCls =
  'w-full rounded-xl border border-line bg-surface/60 px-4 py-3.5 text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-accent/60'

export function Contact({ profile }: { profile: Profile }) {
  const { t } = useTranslation()
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    try {
      await api.contact({
        name: String(data.get('name') ?? ''),
        email: String(data.get('email') ?? ''),
        subject: String(data.get('subject') ?? ''),
        message: String(data.get('message') ?? ''),
      })
      setStatus('success')
      form.reset()
    } catch (err) {
      setStatus(err instanceof Error && err.message === 'rate_limited' ? 'rate_limited' : 'error')
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-36">
      <SectionHeading index="07" label={t('contact.label')} title={t('contact.title')} />

      <div className="grid gap-14 md:grid-cols-2">
        <Reveal>
          <p className="max-w-md text-lg leading-relaxed text-muted">{t('contact.subtitle')}</p>
          <div className="mt-10 space-y-4">
            <p className="text-sm text-muted">
              {t('contact.orEmail')}{' '}
              <a href={`mailto:${profile.email}`} className="link-underline text-accent">
                {profile.email}
              </a>
            </p>
            <div className="flex gap-5 font-mono text-sm">
              <a href={profile.github} target="_blank" rel="noreferrer" className="link-underline text-muted hover:text-ink">
                GitHub ↗
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-underline text-muted hover:text-ink">
                LinkedIn ↗
              </a>
            </div>
            <p className="font-mono text-xs text-muted/70">{profile.location}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="name" required placeholder={t('contact.name')} className={inputCls} autoComplete="name" />
              <input
                name="email"
                type="email"
                required
                placeholder={t('contact.email')}
                className={inputCls}
                autoComplete="email"
              />
            </div>
            <input name="subject" placeholder={t('contact.subject')} className={inputCls} />
            <textarea
              name="message"
              required
              minLength={10}
              rows={5}
              placeholder={t('contact.message')}
              className={`${inputCls} resize-none`}
            />
            <div className="flex items-center gap-5">
              <Magnetic>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="rounded-full bg-accent px-8 py-3.5 font-display text-sm font-semibold text-bg transition-transform hover:scale-[1.03] disabled:opacity-60"
                >
                  {status === 'sending' ? t('contact.sending') : t('contact.send')}
                </button>
              </Magnetic>
              {status === 'success' && (
                <motion.span initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="text-sm text-accent">
                  {t('contact.success')}
                </motion.span>
              )}
              {status === 'rate_limited' && <span className="text-sm text-amber-400">{t('contact.rateLimited')}</span>}
              {status === 'error' && <span className="text-sm text-red-400">{t('contact.error')}</span>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
