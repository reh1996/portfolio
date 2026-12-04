"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/** Thin neon scroll-progress indicator pinned under the header. */
export function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  if (reduced) return null;

  return (
    <motion.div
      className="bg-accent fixed inset-x-0 top-0 z-[60] h-0.5 origin-left will-change-transform"
      style={{ scaleX }}
      aria-hidden
    />
  );
}
