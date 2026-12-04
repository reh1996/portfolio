/** Signature neon strip: infinite ticker with dark condensed text on green. */
export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="bg-accent-fill relative flex overflow-hidden py-3 select-none">
      <div className="animate-marquee flex shrink-0 items-center whitespace-nowrap">
        {[0, 1].map((pass) => (
          <span key={pass} className="flex items-center" aria-hidden={pass === 1}>
            {items.map((item) => (
              <span
                key={`${pass}-${item}`}
                className="flex items-center font-display text-xl tracking-wide text-[#212121] uppercase"
              >
                <span className="px-5">{item}</span>
                <span aria-hidden>✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
