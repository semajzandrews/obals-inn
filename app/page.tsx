import Nav from "@/components/Nav";
import RegularsWall from "@/components/RegularsWall";
import Tonight from "@/components/Tonight";
import Corner from "@/components/Corner";
import Visit from "@/components/Visit";
import SmoothScroll from "@/components/SmoothScroll";
import EmberCursor from "@/components/EmberCursor";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <EmberCursor />
      <Nav />
      <main>
        <RegularsWall />
        <Tonight />
        <Corner />
        <Visit />
      </main>
      <footer className="wood relative border-t border-[rgba(200,162,74,0.2)] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="display text-lg">obal&rsquo;s inn</p>
          <p className="text-[0.85rem] text-[rgba(244,236,221,0.7)]">
            Run by the Janes family since 1982 &middot; Broad Street, Bloomfield since 1952
          </p>
          <a href="tel:+19734291943" className="flex min-h-[44px] items-center text-[0.85rem] text-[var(--accent)]" style={{ fontFamily: "var(--font-head)", fontWeight: 600 }}>
            (973) 429-1943
          </a>
        </div>
        <div className="mx-auto mt-6 max-w-6xl border-t border-[rgba(200,162,74,0.12)] pt-4 text-[0.72rem] text-[rgba(244,236,221,0.4)]">
          <a href="https://bysemaj.com" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center transition-colors hover:text-[var(--accent)]">
            built by bysemaj.com
          </a>
        </div>
      </footer>
    </>
  );
}
