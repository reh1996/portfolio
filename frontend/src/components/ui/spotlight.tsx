"use client";

import { motion, useReducedMotion } from "motion/react";

/** Soft animated spotlight that slowly drifts across the hero.
 * Pure decoration: pointer-events none, aria hidden. */
export function Spotlight() {
  const reduced = useReducedMotion();
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute -top-1/3 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, var(--glow), transparent 70%)",
        }}
        animate={
          reduced
            ? undefined
            : { x: ["-55%", "-40%", "-60%", "-55%"], y: ["0%", "6%", "-4%", "0%"] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute top-0 right-[8%] h-80 w-80 rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--accent-2) 14%, transparent), transparent 70%)",
        }}
      />
    </div>
  );
}
