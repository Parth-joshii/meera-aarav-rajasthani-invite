import { WEDDING } from "../data/wedding";
import { MarigoldFlower } from "./RajasthaniMotifs";

export function FooterSection() {
  return (
    <footer className="relative z-10 bg-maroon px-6 py-16 text-center text-cream">
      <div className="flex items-center justify-center gap-3" aria-hidden="true">
        <MarigoldFlower className="size-6" />
        <MarigoldFlower className="size-9" />
        <MarigoldFlower className="size-6" />
      </div>
      <p className="mt-5 font-display text-4xl text-marigold sm:text-5xl">
        Padharo Mhare Des
      </p>
      <p className="mt-3 text-2xl">
        {WEDDING.groom} &amp; {WEDDING.bride}
      </p>
      <p className="mt-1 text-lg italic">
        {WEDDING.dateLabel} · {WEDDING.city}
      </p>
    </footer>
  );
}
