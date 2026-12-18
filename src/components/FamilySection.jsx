import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { FAMILY_MEMBERS } from "../data/wedding";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { SectionHeader } from "./RajasthaniMotifs";

function FamilyCard({ person, dir, reduced }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 22,
    mass: 0.5,
  });

  const stops = [0, 0.38, 0.62, 1];
  const rotateX = useTransform(smooth, stops, [38, 0, 0, -38]);
  const rotateY = useTransform(smooth, stops, [-28 * dir, 0, 0, 28 * dir]);
  const z = useTransform(smooth, stops, [-160, 0, 0, -160]);

  return (
    <div ref={cardRef} style={{ perspective: "1100px" }}>
      <motion.article
        className="relative mx-auto flex w-full max-w-sm flex-col items-center rounded-t-full rounded-b-2xl border-2 border-secondary bg-card px-8 pt-24 pb-12 text-center text-card-foreground will-change-transform"
        style={{
          transformStyle: "preserve-3d",
          boxShadow: "var(--shadow-elegant)",
          ...(reduced ? {} : { rotateX, rotateY, z }),
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-t-full rounded-b-xl border border-primary/40"
        />
        <span
          aria-hidden="true"
          className="flex size-24 items-center justify-center rounded-full border-4 border-maroon bg-secondary font-display text-5xl text-maroon-deep"
          style={{ transform: "translateZ(70px)" }}
        >
          {person.name.charAt(0)}
        </span>
        <p
          className="mt-6 text-base font-semibold tracking-[0.3em] text-accent uppercase"
          style={{ transform: "translateZ(25px)" }}
        >
          {person.role}
        </p>
        <h3
          className="mt-2 text-5xl text-primary"
          style={{ transform: "translateZ(45px)" }}
        >
          {person.name}
        </h3>
        <p className="mt-4 text-xl" style={{ transform: "translateZ(15px)" }}>
          {person.family}
        </p>
        <p
          className="text-xl italic text-muted-foreground"
          style={{ transform: "translateZ(15px)" }}
        >
          {person.home}
        </p>
      </motion.article>
    </div>
  );
}

export function FamilySection() {
  const reduced = useReducedMotion();
  const [groom, bride] = FAMILY_MEMBERS;

  return (
    <section className="px-6 py-24 sm:py-32">
      <SectionHeader
        kicker="With joy in our hearts"
        title="Two families, one celebration"
      />
      <p className="mx-auto mt-8 max-w-2xl text-center text-xl sm:text-2xl">
        With the blessings of our elders, the Rathore and Shekhawat families
        invite you to share in the wedding of Aarav and Meera. Come as you are,
        bring your laughter, and celebrate with us beside the lakes of Udaipur.
      </p>
      <div className="mx-auto mt-16 grid max-w-4xl gap-14 md:grid-cols-2 md:gap-10">
        <FamilyCard person={groom} dir={1} reduced={reduced} />
        <FamilyCard person={bride} dir={-1} reduced={reduced} />
      </div>
    </section>
  );
}
