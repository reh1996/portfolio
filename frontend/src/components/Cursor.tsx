import { useEffect, useRef } from 'react'

/**
 * Custom cursor: a small accent dot plus a trailing ring that
 * scales up over interactive elements. Desktop (fine pointer) only.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.documentElement.classList.add('custom-cursor-active')

    const dot = dotRef.current!
    const ring = ringRef.current!
    let x = -100
    let y = -100
    let rx = -100
    let ry = -100
    let raf = 0

    const onMove = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      dot.style.transform = `translate(${x - 3}px, ${y - 3}px)`
    }

    const loop = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`
      raf = requestAnimationFrame(loop)
    }

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a, button, [data-cursor="hover"]')
      ring.classList.toggle('cursor-ring-hover', !!target)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    raf = requestAnimationFrame(loop)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[200] hidden [@media(pointer:fine)]:block" aria-hidden>
      <div ref={dotRef} className="absolute h-1.5 w-1.5 rounded-full bg-accent" />
      <div
        ref={ringRef}
        className="absolute h-9 w-9 rounded-full border border-ink/30 transition-[width,height,border-color,background-color] duration-300 [&.cursor-ring-hover]:scale-150 [&.cursor-ring-hover]:border-accent/60 [&.cursor-ring-hover]:bg-accent/10"
      />
    </div>
  )
}
