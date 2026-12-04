import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Magnetic } from './Magnetic'

const sections = ['about', 'experience', 'projects', 'skills', 'contact'] as const

export function Nav() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  const location = useLocation()
  const onHome = location.pathname === '/'

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(latest > prev && latest > 160 && !open)
  })

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const toggleLang = () => {
    void i18n.changeLanguage(i18n.language.startsWith('de') ? 'en' : 'de')
  }

  const anchor = (id: string) => (onHome ? `#${id}` : `/#${id}`)

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-md"
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <Link to="/" className="font-display text-xl font-bold tracking-tight">
            RS<span className="text-accent">.</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {sections.map((s) => (
              <a key={s} href={anchor(s)} className="link-underline text-sm text-muted transition-colors hover:text-ink">
                {t(`nav.${s}`)}
              </a>
            ))}
            <Link to="/blog" className="link-underline text-sm text-muted transition-colors hover:text-ink">
              {t('nav.blog')}
            </Link>
            <Magnetic>
              <button
                onClick={toggleLang}
                className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
                aria-label="Toggle language"
              >
                {i18n.language.startsWith('de') ? 'EN' : 'DE'}
              </button>
            </Magnetic>
          </div>

          {/* Mobile hamburger */}
          <button
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }} className="h-px w-6 bg-ink" />
            <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -4 : 0 }} className="h-px w-6 bg-ink" />
          </button>
        </nav>
      </motion.header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg px-8 md:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 36px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col gap-6">
              {sections.map((s, i) => (
                <motion.a
                  key={s}
                  href={anchor(s)}
                  onClick={() => setOpen(false)}
                  className="display text-4xl text-ink"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  <span className="mr-3 font-mono text-sm text-accent">0{i + 1}</span>
                  {t(`nav.${s}`)}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 flex items-center gap-4"
              >
                <Link to="/blog" onClick={() => setOpen(false)} className="text-muted">
                  {t('nav.blog')}
                </Link>
                <button
                  onClick={toggleLang}
                  className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink"
                >
                  {i18n.language.startsWith('de') ? 'EN' : 'DE'}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
