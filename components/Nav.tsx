"use client";

import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(26, 20, 14, 0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(200,162,74,0.18)" : "1px solid transparent",
      }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8" aria-label="Main">
        <a href="#wall" className="display flex min-h-[44px] items-center text-xl text-[var(--cream)]">
          obal&rsquo;s inn
          <span className="ml-2 align-middle text-[0.6rem] not-italic tracking-[0.25em] text-[var(--accent)]" style={{ fontFamily: "var(--font-head)" }}>
            EST 1952
          </span>
        </a>
        <div className="hidden items-center gap-7 text-[0.85rem] text-[rgba(244,236,221,0.8)] sm:flex" style={{ fontFamily: "var(--font-head)", fontWeight: 500 }}>
          <a href="#tonight" className="py-3 transition-colors hover:text-[var(--accent)]">Tonight</a>
          <a href="#corner" className="py-3 transition-colors hover:text-[var(--accent)]">The Corner</a>
          <a href="#visit" className="py-3 transition-colors hover:text-[var(--accent)]">Visit</a>
        </div>
        <a href="tel:+19734291943" className="btn-brass !min-h-[44px] !px-4 !py-2 text-sm">
          (973) 429-1943
        </a>
      </nav>
    </header>
  );
}
