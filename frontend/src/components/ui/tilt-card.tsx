"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { usePointerFine } from "@/lib/hooks";

/** Subtle 3D tilt toward the pointer (Aceternity-style, restrained). */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const pointerFine = usePointerFine();
  const enabled = pointerFine && !reduced;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [4, -4]), { stiffness: 180, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-4, 4]), { stiffness: 180, damping: 20 });

  const onMouseMove = (e: MouseEvent) => {
    if (!enabled) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={reset}
      style={
        enabled
          ? { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", perspective: 800 }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
