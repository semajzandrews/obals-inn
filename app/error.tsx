"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="wood relative flex flex-col items-center justify-center px-5 text-center" style={{ minHeight: "100svh" }}>
      <p className="stamp">Spilled one</p>
      <h1 className="display mt-5 text-[clamp(2rem,6vw,3.4rem)]">
        Something went sideways.
      </h1>
      <p className="mt-4 max-w-md text-[rgba(244,236,221,0.85)]">
        Give it another pour. If it keeps up, call the bar instead, a human answers.
      </p>
      <div className="mt-8 flex gap-4">
        <button onClick={reset} className="btn-brass cursor-pointer">
          Try again
        </button>
        <a href="tel:+19734291943" className="btn-ghost">
          Call (973) 429-1943
        </a>
      </div>
    </main>
  );
}
