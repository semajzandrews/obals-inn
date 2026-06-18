const MOMENTS = [
  {
    year: "1952",
    copy: "Stanley and Madelyn Obal open the doors at 439 Broad. The sign says Good Food & Drink. It still does.",
  },
  {
    year: "1982",
    copy: "The Janes family takes the keys and never lets go. Same corner, same name over the door.",
  },
  {
    year: "2021",
    copy:
      "A closing notice goes up in February. Two weeks of regulars refusing to accept it later, the lights are back on. That fall, when Hurricane Ida floods the place, the neighborhood raises over $10,000 to fix it. Twice in one year, this bar was saved by the people on this wall.",
  },
];

export default function Corner() {
  return (
    <section id="corner" className="wood relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-12 sm:grid-cols-[1.1fr_0.9fr] sm:gap-16">
        <div>
          <p className="stamp reveal">The corner</p>
          <h2 className="display reveal mt-5 text-[clamp(1.9rem,5vw,3.2rem)] leading-[1.12]">
            Some bars have customers. This one has a rescue record.
          </h2>
          <div className="mt-10 space-y-8">
            {MOMENTS.map((m, i) => (
              <div
                key={m.year}
                className="reveal flex gap-5"
                style={{ "--d": `${0.1 + i * 0.12}s` } as React.CSSProperties}
              >
                <span className="plaque h-fit shrink-0 px-2.5 py-1 text-sm">{m.year}</span>
                <p className="text-[0.97rem] leading-relaxed text-[rgba(244,236,221,0.88)]">
                  {m.copy}
                </p>
              </div>
            ))}
          </div>
          <p className="reveal mt-10 max-w-md border-l-2 border-[var(--accent)] pl-5 text-[1.05rem] italic leading-relaxed text-[rgba(244,236,221,0.92)]" style={{ fontFamily: "var(--font-display)" }}>
            Talk at the bar runs from town affairs to sports to herb gardening. Sit
            down once and they&rsquo;ll remember your pour.
          </p>
        </div>
        <figure className="reveal sm:sticky sm:top-24" style={{ "--d": "0.2s" } as React.CSSProperties}>
          <img
            src="/img/storefront.jpg"
            alt="The green shingled storefront of Obal's Inn on Broad Street, with its hand painted Good Food and Drink sign and lantern"
            width={508}
            height={1100}
            loading="lazy"
            className="mx-auto max-h-[640px] rounded-[3px] object-cover"
            style={{ filter: "saturate(1.02) contrast(1.02)" }}
          />
          <figcaption className="mt-3 text-[0.8rem] tracking-wide text-[rgba(244,236,221,0.6)]" style={{ fontFamily: "var(--font-head)" }}>
            The door&rsquo;s right on Broad. Green shingles, stone, the lantern&rsquo;s on.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
