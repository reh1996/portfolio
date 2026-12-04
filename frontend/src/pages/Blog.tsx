import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SplitText } from '../components/Reveal'

export function Blog() {
  const { t } = useTranslation()
  return (
    <main className="mx-auto flex min-h-svh max-w-7xl flex-col items-start justify-center px-6 md:px-10">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mb-4 font-mono text-sm tracking-[0.2em] text-accent uppercase"
      >
        {t('blog.comingSoon')}
      </motion.p>
      <h1 className="display text-6xl uppercase md:text-8xl">
        <SplitText text={t('blog.title')} />
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 max-w-md text-lg text-muted"
      >
        {t('blog.description')}
      </motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          ← {t('blog.backHome')}
        </Link>
      </motion.div>
    </main>
  )
}
