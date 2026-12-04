"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";

/** Card with pointer-tracked border glow and hover lift (see .glow-card CSS). */
export function GlowCard({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={onMouseMove}
      className={`glow-card rounded-2xl border border-line bg-surface ${className}`}
    >
      {children}
    </Tag>
  );
}
