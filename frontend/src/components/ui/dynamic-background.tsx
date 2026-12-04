"use client";

import { useEffect, useRef } from "react";

/**
 * Site-wide dynamic background: a canvas dot field that breathes in a
 * slow wave and glows neon around the pointer (desktop).
 *
 * Performance: single rAF loop drawing ~1.5k rects, DPR-aware, paused
 * when the tab is hidden, fully static under prefers-reduced-motion.
 */
export function DynamicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointerFine = window.matchMedia("(pointer: fine)").matches;

    const SPACING = 30;
    const RADIUS = 160; // pointer glow radius
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;
    let mouseX = -9999;
    let mouseY = -9999;

    // Theme colors, re-read when the html class changes (theme toggle).
    let dotRGB = "222, 222, 222";
    let accentRGB = "244, 67, 54";
    let baseAlpha = 0.16;

    const hexToRGB = (hex: string) => {
      const h = hex.replace("#", "");
      const n = parseInt(h.length === 3 ? [...h].map((c) => c + c).join("") : h, 16);
      return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
    };

    const readTheme = () => {
      const styles = getComputedStyle(document.documentElement);
      const ink = styles.getPropertyValue("--ink").trim();
      const accent = styles.getPropertyValue("--accent").trim();
      if (ink.startsWith("#")) dotRGB = hexToRGB(ink);
      if (accent.startsWith("#")) accentRGB = hexToRGB(accent);
      baseAlpha = document.documentElement.classList.contains("dark") ? 0.16 : 0.22;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.0006;

      for (let x = SPACING / 2; x < width; x += SPACING) {
        for (let y = SPACING / 2; y < height; y += SPACING) {
          // ambient wave: dots gently pulse across the field
          const wave = reduced ? 0 : (Math.sin(x * 0.012 + y * 0.01 + t * 2.2) + 1) / 2;
          let alpha = baseAlpha * (0.35 + wave * 0.65);
          let size = 1.4 + wave * 0.8;
          let color = dotRGB;

          // pointer proximity: brighten and tint toward neon
          if (pointerFine && !reduced) {
            const dx = x - mouseX;
            const dy = y - mouseY;
            const dist = Math.hypot(dx, dy);
            if (dist < RADIUS) {
              const p = 1 - dist / RADIUS;
              const boost = p * p;
              alpha = Math.min(1, alpha + boost * 0.9);
              size += boost * 1.6;
              color = accentRGB;
            }
          }

          ctx.fillStyle = `rgba(${color}, ${alpha})`;
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
    };

    const loop = (time: number) => {
      if (!running) return;
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const onMouseLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reduced) raf = requestAnimationFrame(loop);
      else cancelAnimationFrame(raf);
    };

    readTheme();
    resize();

    const themeObserver = new MutationObserver(readTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("resize", resize);
    if (pointerFine) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onMouseLeave);
    }

    if (reduced) {
      draw(0); // single static frame
    } else {
      document.addEventListener("visibilitychange", onVisibility);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-10"
      aria-hidden
    />
  );
}
