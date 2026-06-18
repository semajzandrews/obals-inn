"use client";

import { useEffect, useState } from "react";

const HOURS: { day: string; open: string; note?: string }[] = [
  { day: "Monday", open: "5:00 PM – 2:00 AM" },
  { day: "Tuesday", open: "11:00 AM – 2:00 AM" },
  { day: "Wednesday", open: "11:00 AM – 2:00 AM", note: "smoker + live music" },
  { day: "Thursday", open: "11:00 AM – 2:00 AM", note: "ribs night" },
  { day: "Friday", open: "11:00 AM – 2:00 AM" },
  { day: "Saturday", open: "11:00 AM – 2:00 AM" },
  { day: "Sunday", open: "11:00 AM – 2:00 AM", note: "brunch 11 AM – 3 PM" },
];

function openNow(d: Date): boolean {
  const day = d.getDay(); // 0 sun
  const mins = d.getHours() * 60 + d.getMinutes();
  // before 2 AM counts as last night's session; every night runs till 2 AM
  if (mins < 120) return true;
  const openAt = day === 1 ? 17 * 60 : 11 * 60; // monday 5 PM, else 11 AM
  return mins >= openAt;
}

export default function Visit() {
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const now = new Date();
    setStatus(openNow(now) ? "Open now, pouring till 2:00 AM" : "Opens at 11:00 AM (5:00 PM Mondays)");
  }, []);

  return (
    <section id="visit" className="greenroom relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-2 sm:gap-16">
        <div>
          <p className="stamp reveal">Visit</p>
          <h2 className="display reveal mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-[1.12]">
            The door&rsquo;s right on Broad.
          </h2>
          <p className="reveal mt-5 text-[1.02rem] text-[rgba(244,236,221,0.88)]">
            439 Broad St, Bloomfield, NJ 07003
          </p>
          {status && (
            <p className="reveal mt-2 text-[0.9rem] text-[var(--accent)]" style={{ fontFamily: "var(--font-head)", fontWeight: 600 }} suppressHydrationWarning>
              {status}
            </p>
          )}
          <div className="reveal mt-8 space-y-0 border-t border-[rgba(244,236,221,0.18)]">
            {HOURS.map((h) => (
              <div key={h.day} className="flex items-baseline justify-between gap-3 border-b border-[rgba(244,236,221,0.12)] py-3 text-[0.93rem]">
                <span className="head w-24 shrink-0">{h.day}</span>
                <span className="text-right text-[rgba(244,236,221,0.85)]">
                  {h.open}
                  {h.note && (
                    <span className="ml-2 text-[0.78rem] uppercase tracking-[0.12em] text-[var(--accent)]" style={{ fontFamily: "var(--font-head)" }}>
                      {h.note}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
          <div className="reveal mt-9 flex flex-wrap gap-4">
            <a href="tel:+19734291943" className="btn-brass">
              Call (973) 429-1943
            </a>
            <a
              href="https://maps.google.com/?q=Obal's+Inn+439+Broad+St+Bloomfield+NJ"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              Get directions
            </a>
          </div>
        </div>
        <div className="reveal overflow-hidden rounded-[3px] border border-[rgba(244,236,221,0.15)]" style={{ "--d": "0.2s", minHeight: 380 } as React.CSSProperties}>
          <iframe
            title="Map to Obal's Inn, 439 Broad St, Bloomfield NJ"
            src="https://maps.google.com/maps?q=Obal%27s%20Inn%20439%20Broad%20St%20Bloomfield%20NJ%2007003&t=&z=16&ie=UTF8&iwloc=&output=embed"
            className="h-full min-h-[380px] w-full"
            style={{ border: 0, filter: "sepia(0.18) saturate(0.85)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
