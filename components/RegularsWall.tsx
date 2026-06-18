"use client";

import { useEffect, useRef, useState } from "react";
import { REGULARS, REVIEW_COUNT, RATING, type Regular } from "@/lib/regulars";

// deterministic pseudo-random so the wall is identical on every visit
function lcg(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Notch = { x: number; y: number; angle: number; len: number; diag: boolean };

function buildNotches(w: number, h: number): Notch[] {
  const rnd = lcg(1952);
  const notches: Notch[] = [];
  const mobile = w < 640;
  // text exclusion zone (relative)
  const ex = mobile
    ? { x0: 0.04, x1: 0.96, y0: 0.27, y1: 0.7 }
    : { x0: 0.2, x1: 0.8, y0: 0.28, y1: 0.66 };
  const clusterW = mobile ? 34 : 44;
  const clusterH = mobile ? 22 : 28;
  const cols = Math.max(4, Math.floor(w / (clusterW * 1.9)));
  const rows = Math.ceil(REVIEW_COUNT / 5 / cols) + 8;
  const cells: { cx: number; cy: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = ((c + 0.5) / cols) * w + (rnd() - 0.5) * clusterW * 0.7;
      const cy = ((r + 0.5) / rows) * h + (rnd() - 0.5) * clusterH * 0.8;
      const rx = cx / w;
      const ry = cy / h;
      if (rx > ex.x0 && rx < ex.x1 && ry > ex.y0 && ry < ex.y1) continue;
      if (ry < 0.06 || ry > 0.97) continue;
      cells.push({ cx, cy });
    }
  }
  // oldest-first: fill left-to-right, top-to-bottom like writing on the wall
  cells.sort((a, b) => a.cy - b.cy || a.cx - b.cx);
  let made = 0;
  for (const cell of cells) {
    if (made >= REVIEW_COUNT) break;
    const inCluster = Math.min(5, REVIEW_COUNT - made);
    for (let i = 0; i < inCluster; i++) {
      const diag = i === 4;
      notches.push({
        x: diag ? cell.cx - clusterW * 0.42 : cell.cx + (i - 1.5) * (clusterW / 4.6),
        y: cell.cy,
        angle: diag ? 0.62 + (rnd() - 0.5) * 0.1 : (rnd() - 0.5) * 0.14,
        len: (diag ? clusterW * 0.95 : clusterH * 0.78) * (0.92 + rnd() * 0.16),
        diag,
      });
      made++;
    }
  }
  return notches;
}

export default function RegularsWall() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const notchesRef = useRef<Notch[]>([]);
  const progressRef = useRef(0);
  const embersRef = useRef<Map<number, number>>(new Map());
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState<Regular | null>(null);
  const [shown, setShown] = useState(0); // progress mirrored into state for plaques
  const [mobile, setMobile] = useState(false);
  const reducedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const apply = () => setMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = mq.matches;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0;
    let hgt = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let lastDrawn = -1;
    let lastIdle = performance.now();

    const size = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width;
      hgt = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(hgt * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${hgt}px`;
      notchesRef.current = buildNotches(w, hgt);
      lastDrawn = -1;
    };

    const onScroll = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      progressRef.current = reducedRef.current ? 1 : p;
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - last < 33) return; // ~30fps
      last = now;
      const notches = notchesRef.current;
      const p = progressRef.current;
      const burned = Math.round(p * notches.length);
      const embers = embersRef.current;

      // idle: a regular walks in every ~8s
      if (!reducedRef.current && burned > 10 && now - lastIdle > 8000) {
        lastIdle = now;
        const idx = Math.floor((now % 100000) / 100000 * burned);
        embers.set(idx, now);
      }
      // new burns get embers
      if (burned > lastDrawn && lastDrawn >= 0 && !reducedRef.current) {
        for (let i = Math.max(0, lastDrawn); i < burned; i++) embers.set(i, now);
      }
      if (burned === lastDrawn && embers.size === 0) return;
      lastDrawn = burned;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, hgt);
      for (let i = 0; i < burned; i++) {
        const n = notches[i];
        if (!n) break;
        const ember = embers.get(i);
        let glow = 0;
        if (ember !== undefined) {
          const t = (now - ember) / 900;
          if (t >= 1) embers.delete(i);
          else glow = 1 - t;
        }
        ctx.save();
        ctx.translate(n.x, n.y);
        ctx.rotate(n.angle);
        ctx.lineCap = "round";
        if (glow > 0) {
          ctx.strokeStyle = `rgba(255, 170, 60, ${0.85 * glow})`;
          ctx.lineWidth = 3.4;
          ctx.shadowColor = "rgba(255, 150, 40, 0.9)";
          ctx.shadowBlur = 14 * glow;
        } else {
          ctx.strokeStyle = "rgba(16, 9, 4, 0.78)";
          ctx.lineWidth = 2.6;
          ctx.shadowColor = "rgba(0,0,0,0.5)";
          ctx.shadowBlur = 1;
        }
        ctx.beginPath();
        if (n.diag) {
          ctx.moveTo(-n.len / 2, n.len * 0.32);
          ctx.lineTo(n.len / 2, -n.len * 0.32);
        } else {
          ctx.moveTo(0, -n.len / 2);
          ctx.lineTo(0, n.len / 2);
        }
        ctx.stroke();
        ctx.restore();
      }
      const c = Math.round(p * REVIEW_COUNT);
      setCount((prev) => (prev === c ? prev : c));
      setShown((prev) => (Math.abs(prev - p) > 0.01 ? p : prev));
    };

    size();
    onScroll();
    window.addEventListener("resize", size);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} id="wall" className="relative" style={{ height: "300svh" }}>
      <div className="wood sticky top-0 overflow-hidden" style={{ height: "100svh" }}>
        <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />
        {/* soft scrim behind the statement */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(72% 46% at 50% 47%, rgba(26,16,8,0.82) 30%, rgba(26,16,8,0.35) 65%, transparent 100%)",
          }}
        />

        {/* name plates of verified regulars */}
        {REGULARS.map((r, i) => {
          // small screens: keep plaques in the top and bottom bands, clear of the statement
          const pos = mobile
            ? [
                { x: 6, y: 14 },
                { x: 94, y: 21 },
                { x: 6, y: 79 },
                { x: 94, y: 86 },
              ][i] ?? { x: r.x, y: r.y }
            : { x: r.x, y: r.y };
          return (
          <button
            key={r.name}
            onClick={() => setOpen(open?.name === r.name ? null : r)}
            className="plaque absolute z-10 px-3 py-2 text-sm transition-all duration-700 cursor-pointer"
            style={{
              ...(pos.x > 50 ? { right: `${100 - pos.x}%` } : { left: `${pos.x}%` }),
              top: `${pos.y}%`,
              opacity: shown >= r.at ? 1 : 0,
              transform: shown >= r.at ? "none" : "translateY(8px)",
              pointerEvents: shown >= r.at ? "auto" : "none",
              minHeight: 44,
              minWidth: 44,
            }}
            aria-label={`Review by ${r.name}, ${r.stars} stars`}
          >
            {r.name.toLowerCase()}
            <span className="ml-2 tracking-tight" aria-hidden="true">
              {"★".repeat(r.stars)}
              <span style={{ opacity: 0.35 }}>{"★".repeat(5 - r.stars)}</span>
            </span>
          </button>
          );
        })}

        {/* the statement */}
        <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-5 text-center">
          <p className="stamp reveal" style={{ "--d": "0.1s" } as React.CSSProperties}>
            Obal&rsquo;s Inn &middot; Broad St, Bloomfield &middot; since 1952
          </p>
          <h1
            className="display reveal mt-6 text-[clamp(2.4rem,8.5vw,5.2rem)] leading-[1.08]"
            style={{ "--d": "0.25s" } as React.CSSProperties}
          >
            The corner that
            <br />
            knows your name.
          </h1>
          <p
            className="reveal mt-6 max-w-xl text-[clamp(1rem,2.4vw,1.15rem)] text-[rgba(244,236,221,0.85)]"
            style={{ "--d": "0.4s" } as React.CSSProperties}
          >
            Good food and drink on Broad Street for seventy-four years. Every mark on
            this wall is a real review from a regular who came back.
          </p>
          <div
            className="reveal mt-9 flex flex-wrap items-center justify-center gap-4"
            style={{ "--d": "0.55s" } as React.CSSProperties}
          >
            <a href="tel:+19734291943" className="btn-brass">
              Call the bar
            </a>
            <a href="#tonight" className="btn-ghost">
              Tonight&rsquo;s setup
            </a>
          </div>
        </div>

        {/* live tally readout */}
        <div className="absolute bottom-6 left-5 z-10 font-mono text-[0.78rem] tracking-wide text-[rgba(244,236,221,0.75)] sm:left-8">
          <span className="text-[var(--accent)]" style={{ fontFamily: "var(--font-head)", fontWeight: 600 }}>
            {count}
          </span>
          <span style={{ fontFamily: "var(--font-head)" }}>
            {" "}/ {REVIEW_COUNT} regulars on the wall &middot; {RATING}&#9733;
          </span>
        </div>
        <div className="absolute bottom-6 right-5 z-10 hidden text-[0.78rem] text-[rgba(244,236,221,0.55)] sm:right-8 sm:block" style={{ fontFamily: "var(--font-head)" }}>
          keep scrolling, the wall fills in
        </div>

        {/* lifted chalkboard tag */}
        {open && (
          <div
            className="chalk-tag absolute left-1/2 z-20 w-[min(92vw,430px)] -translate-x-1/2 px-5 py-4"
            style={{ bottom: "14svh" }}
            role="dialog"
            aria-label={`Review from ${open.name}`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="plaque px-2 py-0.5 text-sm">{open.name.toLowerCase()}</span>
              <span className="text-[var(--accent)] text-sm" aria-hidden="true">
                {"★".repeat(open.stars)}
                <span style={{ opacity: 0.3 }}>{"★".repeat(5 - open.stars)}</span>
              </span>
            </div>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-[rgba(244,236,221,0.9)]">
              &ldquo;{open.snippet}&rdquo;
            </p>
            <button
              onClick={() => setOpen(null)}
              className="mt-3 min-h-[44px] px-2 text-[0.8rem] uppercase tracking-[0.18em] text-[rgba(244,236,221,0.55)] hover:text-[var(--accent)]"
              style={{ fontFamily: "var(--font-head)" }}
            >
              close
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
