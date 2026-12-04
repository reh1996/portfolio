/** Infinite horizontal ticker of keywords, duplicated for a seamless loop. */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items]
  return (
    <div className="relative flex overflow-hidden border-y border-line py-4 select-none">
      <div className="animate-marquee flex shrink-0 items-center whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center font-display text-lg font-medium text-muted">
            <span className="px-6">{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
          </span>
        ))}
      </div>
    </div>
  )
}
