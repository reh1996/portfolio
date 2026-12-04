import { useTranslation } from 'react-i18next'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { Profile } from '../types/content'
import { SplitText } from '../components/Reveal'
import { Magnetic } from '../components/Magnetic'
import { Marquee } from '../components/Marquee'

export function Hero({ profile }: { profile: Profile }) {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const [firstName, ...rest] = profile.name.split(' ')
  const lastName = rest.join(' ')

  return (
    <section ref={ref} className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-28">
      {/* ambient accent glow */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-accent/[0.07] blur-[120px]" />

      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-7xl px-6 pb-10 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mb-8 flex items-center gap-3"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-sm text-muted">{t('hero.available')}</span>
          <span className="hidden font-mono text-sm text-muted sm:inline">· {profile.location}</span>
        </motion.div>

        <h1 className="display text-[clamp(3.2rem,12vw,10.5rem)] uppercase">
          <SplitText text={firstName} className="block" />
          <SplitText text={lastName} className="text-outline block" />
        </h1>

        <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="max-w-md text-lg text-muted"
          >
            {t('hero.role')} — <span className="text-ink">Go</span>, <span className="text-ink">React</span>{' '}
            &amp; <span className="text-ink">TypeScript</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-display text-sm font-semibold text-bg transition-transform hover:scale-[1.03]"
              >
                {t('hero.viewWork')}
                <span aria-hidden>↓</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/resume.pdf"
                download="Rehan-Ali-Syed-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {t('hero.downloadResume')}
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
      >
        <Marquee items={profile.keywords} />
      </motion.div>
    </section>
  )
}
