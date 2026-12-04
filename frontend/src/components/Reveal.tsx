import { motion, type Variants } from 'framer-motion'

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035, delayChildren: 0.1 } },
}

const letter: Variants = {
  hidden: { y: '110%', rotate: 4 },
  visible: {
    y: 0,
    rotate: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

/** Splits text into letters that slide up from a clipped container. */
const motionTags = {
  h1: motion.create('h1'),
  h2: motion.create('h2'),
  span: motion.create('span'),
  p: motion.create('p'),
} as const

export function SplitText({ text, className = '', as: Tag = 'span' }: { text: string; className?: string; as?: 'h1' | 'h2' | 'span' | 'p' }) {
  const MotionTag = motionTags[Tag]
  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10%' }}
      aria-label={text}
    >
      {text.split(' ').map((word, wi) => (
        <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom whitespace-pre" aria-hidden>
          {[...word].map((ch, ci) => (
            <motion.span key={ci} className="inline-block" variants={letter}>
              {ch}
            </motion.span>
          ))}
          {wi < text.split(' ').length - 1 ? ' ' : ''}
        </span>
      ))}
    </MotionTag>
  )
}

/** Fade + rise reveal for blocks of content. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  y = 32,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
