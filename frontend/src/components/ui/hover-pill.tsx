"use client";

import { useState, type ReactNode, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { usePointerFine } from "@/lib/hooks";

/**
 * Cursor-following pill shown while hovering a list (awwwards-style).
 * Wrap a list container; the pill trails the pointer on desktop only.
 */
export function HoverPill({ label, children }: { label: string; children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const pointerFine = usePointerFine();
  const enabled = pointerFine && !reduced;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 24, mass: 0.4 });

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <div
      className="relative"
      onMouseMove={onMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {enabled && (
        <AnimatePresence>
          {visible && (
            <motion.span
              className="bg-accent-fill pointer-events-none absolute top-0 left-0 z-20 flex h-16 w-16 -translate-1/2 items-center justify-center rounded-full font-display text-xs tracking-wide text-[#212121] uppercase will-change-transform"
              style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
