import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { CELEBRATIONS } from "../data/wedding";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { SectionHeader } from "./RajasthaniMotifs";

function CelebrationCard({ event }) {
  return (
    <article
      className={`flex size-full flex-col items-center justify-end rounded-t-full rounded-b-2xl border-2 border-marigold px-5 pt-16 pb-8 text-center ${
        event.darkText ? "text-maroon-deep" : "text-cream"
      }`}
      style={{
        backgroundImage: `var(--gradient-${event.id})`,
        boxShadow: "var(--shadow-elegant)",
      }}
    >
      <h3 className="text-4xl">{event.name}</h3>
      <p className="mt-3 text-lg font-bold">{event.date}</p>
      <p className="text-lg font-semibold">{event.time}</p>
      <p className="mt-3 text-lg leading-snug">{event.text}</p>
    </article>
  );
}

const PANEL_WIDTH_STYLE = { "--panel-w": "min(64vw, 280px, 40svh)" };

export function CelebrationsSection() {
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const rotateY = useTransform(
    useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.5 }),
    [0.04, 0.96],
    [0, -288]
  );

  if (reduced) {
    return (
      <section className="px-6 py-24">
        <SectionHeader kicker="Five days of joy" title="The Celebrations" />
        <div className="mx-auto mt-14 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {CELEBRATIONS.map((event) => (
            <div key={event.id} className="mx-auto h-96 w-64">
              <CelebrationCard event={event} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative h-[480vh]">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-between overflow-hidden px-6 py-8 sm:py-12">
        <SectionHeader kicker="Five days of joy" title="The Celebrations" />
        <div
          className="relative h-[calc(var(--panel-w)*1.5)] w-(--panel-w)"
          style={{ ...PANEL_WIDTH_STYLE, perspective: "1200px" }}
        >
          <div
            className="absolute inset-0"
            style={{
              transformStyle: "preserve-3d",
              transform: "translateZ(calc(var(--panel-w) * -1.05))",
            }}
          >
            <motion.div
              className="absolute inset-0 will-change-transform"
              style={{ transformStyle: "preserve-3d", rotateY }}
            >
              {CELEBRATIONS.map((event, idx) => (
                <div
                  key={event.id}
                  className="absolute inset-0"
                  style={{
                    transform: `rotateY(${idx * 72}deg) translateZ(calc(var(--panel-w) * 1.05))`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <CelebrationCard event={event} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        <p className="text-center text-lg italic text-muted-foreground">
          Keep scrolling to turn the ring
        </p>
      </div>
    </section>
  );
}
