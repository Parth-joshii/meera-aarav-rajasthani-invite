import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const MANDALA_RINGS = [
  { r: 18, n: 8, len: 26, w: 9 },
  { r: 50, n: 12, len: 30, w: 11 },
  { r: 86, n: 16, len: 32, w: 12 },
  { r: 124, n: 24, len: 30, w: 10 },
  { r: 160, n: 32, len: 32, w: 9 },
];

const MANDALA_COLORS = [
  "var(--mandala-1)",
  "var(--mandala-2)",
  "var(--mandala-3)",
  "var(--mandala-4)",
];

function petalPath(r, len, w) {
  return `M0 ${-r} C${w} ${-r - len * 0.3} ${w * 0.6} ${-r - len * 0.8} 0 ${-r - len} C${-w * 0.6} ${-r - len * 0.8} ${-w} ${-r - len * 0.3} 0 ${-r} Z`;
}

function MandalaSvg() {
  return (
    <svg viewBox="-200 -200 400 400" className="size-full" role="presentation">
      <g
        fill="currentColor"
        fillOpacity="0.3"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        {MANDALA_RINGS.map((ring) =>
          Array.from({ length: ring.n }, (_, idx) => (
            <path
              key={`${ring.r}-${idx}`}
              d={petalPath(ring.r, ring.len, ring.w)}
              transform={`rotate(${(360 / ring.n) * idx})`}
            />
          ))
        )}
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        {[16, 48, 84, 122, 158, 194].map((radius) => (
          <circle key={radius} r={radius} />
        ))}
      </g>
      <circle r="7" fill="currentColor" />
    </svg>
  );
}

export function BackgroundMandala() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    mass: 0.5,
  });

  const rotate = useTransform(smoothProgress, [0, 1], [0, 300]);
  const scale = useTransform(smoothProgress, [0, 1], [0.9, 1.5]);

  const opacities = [
    useTransform(smoothProgress, [0, 0.36, 0.48], [1, 1, 0]),
    useTransform(smoothProgress, [0.36, 0.48, 0.62, 0.72], [0, 1, 1, 0]),
    useTransform(smoothProgress, [0.62, 0.72, 0.82, 0.9], [0, 1, 1, 0]),
    useTransform(smoothProgress, [0.82, 0.9, 1], [0, 1, 1]),
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.13]"
    >
      <motion.div
        className="absolute top-1/2 left-1/2 size-[130vmax] will-change-transform"
        style={
          reduced
            ? { x: "-50%", y: "-50%" }
            : { x: "-50%", y: "-50%", rotate, scale }
        }
      >
        {MANDALA_COLORS.map((color, idx) => {
          const opacity = opacities[idx];
          if (reduced && idx > 0) return null;
          return (
            <motion.div
              key={color}
              className="absolute inset-0"
              style={reduced || !opacity ? { color } : { color, opacity }}
            >
              <MandalaSvg />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
