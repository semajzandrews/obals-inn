"use client";

import { useEffect, useRef } from "react";

// Branding-iron cursor: a small brass tip that leaves a faint ember trail.
// Desktop pointer only, reduced-motion safe, pure canvas overlay.
export default function EmberCursor() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const size = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    };
    size();
    const trail: { x: number; y: number; t: number }[] = [];
    let mx = -100;
    let my = -100;
    let raf = 0;
    let last = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      trail.push({ x: mx, y: my, t: performance.now() });
      if (trail.length > 26) trail.shift();
    };
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - last < 33) return;
      last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      while (trail.length && now - trail[0].t > 650) trail.shift();
      for (const p of trail) {
        const a = 1 - (now - p.t) / 650;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6 + 2.2 * a, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 158, 54, ${0.16 * a})`;
        ctx.fill();
      }
      if (mx > 0) {
        ctx.beginPath();
        ctx.arc(mx, my, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(200, 162, 74, 0.95)";
        ctx.shadowColor = "rgba(255, 150, 40, 0.8)";
        ctx.shadowBlur = 9;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", size);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", size);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] h-full w-full"
    />
  );
}
