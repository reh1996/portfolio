import type { ReactNode } from "react";

/** Flat card: dark surface, subtle 1px border, 8px radius. No shadows. */
export function Card({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
}) {
  return (
    <Tag
      className={`rounded-lg border border-line bg-surface transition-colors duration-300 hover:border-muted/60 ${className}`}
    >
      {children}
    </Tag>
  );
}
