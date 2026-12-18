import { useId } from "react";

export function BandhaniDivider() {
  const patternId = useId();
  return (
    <div aria-hidden="true" className="relative z-10 bg-maroon">
      <svg className="block h-12 w-full" role="presentation">
        <defs>
          <pattern
            id={patternId}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 4 L44 24 L24 44 L4 24 Z"
              fill="none"
              stroke="var(--marigold)"
              strokeWidth="2"
            />
            <path d="M24 14 L34 24 L24 34 L14 24 Z" fill="var(--pink)" />
            <circle cx="24" cy="24" r="3" fill="var(--cream)" />
            <circle cx="0" cy="24" r="3" fill="var(--saffron)" />
            <circle cx="48" cy="24" r="3" fill="var(--saffron)" />
            <circle cx="0" cy="0" r="2" fill="var(--cream)" />
            <circle cx="48" cy="0" r="2" fill="var(--cream)" />
            <circle cx="0" cy="48" r="2" fill="var(--cream)" />
            <circle cx="48" cy="48" r="2" fill="var(--cream)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

const PETAL_ANGLES = Array.from({ length: 12 }, (_, idx) => idx * 30);

export function MarigoldFlower({ className = "" }) {
  return (
    <svg viewBox="-24 -24 48 48" aria-hidden="true" className={className}>
      {PETAL_ANGLES.map((angle) => (
        <circle
          key={`outer-${angle}`}
          cx="0"
          cy="-13"
          r="7"
          fill="var(--saffron)"
          transform={`rotate(${angle})`}
        />
      ))}
      {PETAL_ANGLES.map((angle) => (
        <circle
          key={`inner-${angle}`}
          cx="0"
          cy="-7"
          r="5"
          fill="var(--marigold)"
          transform={`rotate(${angle + 15})`}
        />
      ))}
      <circle r="5" fill="var(--saffron)" />
    </svg>
  );
}

export function DiyaIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path
        d="M24 4 C30 12 30 18 24 22 C18 18 18 12 24 4 Z"
        fill="var(--saffron)"
      />
      <path
        d="M24 10 C27 14 27 18 24 20 C21 18 21 14 24 10 Z"
        fill="var(--cream)"
      />
      <path
        d="M4 24 H44 C42 36 34 42 24 42 C14 42 6 36 4 24 Z"
        fill="var(--maroon)"
      />
      <path
        d="M4 24 H44"
        stroke="var(--marigold)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="24" cy="33" r="2.5" fill="var(--marigold)" />
      <circle cx="15" cy="31" r="1.8" fill="var(--marigold)" />
      <circle cx="33" cy="31" r="1.8" fill="var(--marigold)" />
    </svg>
  );
}

export function SectionHeader({ title, kicker }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {kicker ? (
        <p className="mb-3 text-base font-semibold tracking-[0.3em] text-accent uppercase">
          {kicker}
        </p>
      ) : null}
      <h2 className="text-4xl text-primary sm:text-5xl md:text-6xl">{title}</h2>
      <div className="mt-5 flex items-center justify-center gap-3">
        <span className="h-px w-16 bg-secondary" />
        <MarigoldFlower className="size-7" />
        <span className="h-px w-16 bg-secondary" />
      </div>
    </div>
  );
}
