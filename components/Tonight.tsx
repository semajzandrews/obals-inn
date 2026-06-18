const SETUP = [
  {
    label: "On the screens",
    copy:
      "Whatever the season demands. Multiple TVs around the room, the game always on, and a crowd that actually watches. Pool table in back, darts on the wall, shuffleboard is free.",
  },
  {
    label: "Out of the kitchen",
    copy:
      "The ribs are the main event. Wednesday and Thursday they come off the smoker falling off the bone, the kind NJ.com tipped a cap to. Burgers on newsprint, fries in the basket, and a Sunday brunch from 11 to 3 that out-eats half the diners in town.",
  },
  {
    label: "Behind the taps",
    copy:
      "Cold drafts, honest pours, and bartenders the reviews thank by first name. Tall drinks, fair prices, nobody rushing you out.",
  },
];

export default function Tonight() {
  return (
    <section id="tonight" className="greenroom relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="stamp reveal">Tonight&rsquo;s setup</p>
        <h2 className="display reveal mt-5 max-w-2xl text-[clamp(1.9rem,5vw,3.2rem)] leading-[1.12]">
          Wednesday is the smoker. Thursday is ribs. Every night is the game.
        </h2>
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:mt-16 sm:grid-cols-3">
          {SETUP.map((s, i) => (
            <div
              key={s.label}
              className="reveal border-t border-[rgba(244,236,221,0.18)] pt-6"
              style={{ "--d": `${0.1 + i * 0.12}s` } as React.CSSProperties}
            >
              <h3 className="head text-[1.05rem] text-[var(--accent)]">{s.label}</h3>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-[rgba(244,236,221,0.88)]">
                {s.copy}
              </p>
            </div>
          ))}
        </div>

        <figure className="reveal mt-14 sm:mt-20">
          <img
            src="/img/burger.jpg"
            alt="A burger and a basket of fries served on newsprint at Obal's Inn"
            width={1280}
            height={960}
            loading="lazy"
            className="w-full rounded-[3px] object-cover sm:max-h-[560px]"
            style={{ filter: "saturate(0.95) sepia(0.08) contrast(1.02)" }}
          />
          <figcaption className="mt-3 text-[0.8rem] tracking-wide text-[rgba(244,236,221,0.6)]" style={{ fontFamily: "var(--font-head)" }}>
            From the kitchen at 439 Broad. The bar&rsquo;s own photo.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
