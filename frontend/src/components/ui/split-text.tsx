"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { EASE } from "@/lib/motion";

const line: Variants = {
  hidden: {},
  visible: (delay: number) => ({
    transition: { staggerChildren: 0.045, delayChildren: delay },
  }),
};

const letter: Variants = {
  hidden: { y: "115%", rotate: 3 },
  visible: {
    y: 0,
    rotate: 0,
    transition: { duration: 0.85, ease: EASE },
  },
};

/**
 * Masked staggered text reveal: each word's letters rise out of a
 * clipped container. Screen readers get the plain string via aria-label.
 */
export function SplitText({
  text,
  className = "",
  delay = 0,
  once = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      // Remount when the text changes (e.g. language switch) so every
      // letter re-enters through the reveal instead of keeping stale
      // hidden/visible animation state.
      key={text}
      className={className}
      variants={line}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-8% 0px" }}
      aria-label={text}
      role="text"
    >
      {text.split(" ").map((word, wi) => (
        <span
          key={wi}
          className="inline-block overflow-hidden pb-[0.06em] align-bottom whitespace-pre"
          aria-hidden
        >
          {[...word].map((ch, ci) => (
            <motion.span key={ci} className="inline-block will-change-transform" variants={letter}>
              {ch}
            </motion.span>
          ))}
          {wi < text.split(" ").length - 1 ? " " : ""}
        </span>
      ))}
    </motion.span>
  );
}
