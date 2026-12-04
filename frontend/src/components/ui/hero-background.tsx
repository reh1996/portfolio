"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Ambient hero background: faint dot matrix with a slowly drifting
 * neon glow and sparse cross marks. Decoration only — transform/opacity
 * animations, hidden from assistive tech, static under reduced motion.
 */
export function HeroBackground() {
  const reduced = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* drifting neon glow */}
      <motion.div
        className="absolute -top-32 left-[45%] h-[30rem] w-[30rem] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--accent) 9%, transparent), transparent 70%)",
        }}
        animate={
          reduced
            ? undefined
            : { x: ["0%", "14%", "-8%", "0%"], y: ["0%", "10%", "4%", "0%"] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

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
