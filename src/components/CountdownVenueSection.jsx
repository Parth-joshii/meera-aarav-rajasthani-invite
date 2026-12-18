import { useEffect, useState } from "react";
import { getCountdown, WEDDING } from "../data/wedding";
import { DiyaIcon, SectionHeader } from "./RajasthaniMotifs";

const COUNTDOWN_UNITS = ["days", "hours", "minutes", "seconds"];

export function CountdownVenueSection() {
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    const target = new Date(WEDDING.dateIso);
    const tick = () => setCountdown(getCountdown(target, new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="px-6 py-24 sm:py-32">
      <SectionHeader kicker="Counting the days" title="Until the pheras" />
      <div
        role="timer"
        aria-label="Time left until the wedding"
        className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6"
      >
        {COUNTDOWN_UNITS.map((unit) => (
          <div
            key={unit}
            className="flex flex-col items-center rounded-t-full rounded-b-xl border-2 border-marigold bg-maroon px-3 pt-14 pb-6 text-cream"
            style={{ boxShadow: "var(--shadow-elegant)" }}
          >
            <span
              data-testid={`countdown-${unit}`}
              className="font-display text-5xl text-marigold tabular-nums sm:text-6xl"
            >
              {countdown ? String(countdown[unit]).padStart(2, "0") : "--"}
            </span>
            <span className="mt-2 text-base font-semibold tracking-[0.2em] uppercase">
              {unit}
            </span>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
        <div className="rounded-2xl border-2 border-secondary bg-card p-8 text-card-foreground">
          <h3 className="text-3xl text-primary">The venue</h3>
          <p className="mt-3 text-xl">
            {WEDDING.venue}
            <br />
            {WEDDING.city}
          </p>
          <p className="mt-3 text-xl font-semibold">
            {WEDDING.dateLabel}, {WEDDING.timeLabel}
          </p>
        </div>

        <div className="rounded-2xl border-2 border-secondary bg-card p-8 text-card-foreground">
          <h3 className="flex items-center gap-3 text-3xl text-primary">
            <DiyaIcon className="size-9 shrink-0" />
            Dress code
          </h3>
          <p className="mt-3 text-xl">
            Come in your festive best. Bandhej, leheriya, safa and jutti are all
            welcome — the more colour, the better.
          </p>
        </div>
      </div>
    </section>
  );
}
