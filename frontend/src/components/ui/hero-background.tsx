"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Ambient hero decoration: sparse pulsing cross marks. Decoration only —
 * hidden from assistive tech, static under reduced motion.
 */
export function HeroBackground() {
  const reduced = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* sparse cross marks */}
      {[
        { top: "18%", left: "68%" },
        { top: "40%", left: "88%" },
        { top: "72%", left: "78%" },
        { top: "10%", left: "40%" },
      ].map((m, i) => (
        <motion.span
          key={i}
          className="absolute font-mono text-lg text-line select-none"
          style={m}
          animate={reduced ? undefined : { opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
        >
          +
        </motion.span>
      ))}
    </div>
  );
}
