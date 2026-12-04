/** Infinite horizontal technology ticker, duplicated for a seamless loop.
 * Decorative duplication is aria-hidden; the first pass stays readable. */
export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="marquee-mask relative flex overflow-hidden py-2 select-none">
      <div className="animate-marquee flex shrink-0 items-center whitespace-nowrap">
        {[0, 1].map((pass) => (
          <span key={pass} className="flex items-center" aria-hidden={pass === 1}>
            {items.map((item) => (
              <span
                key={`${pass}-${item}`}
                className="mx-3 flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 font-mono text-sm text-muted"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                {item}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
