import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { WEDDING } from "../data/wedding";
import { useReducedMotion } from "../hooks/useReducedMotion";

const ARCH_PATH =
  "M80 600 V290 C80 215 122 200 142 172 C158 150 184 150 200 104 C216 150 242 150 258 172 C278 200 320 215 320 290 V600 Z";

const ARCH_MASK_URL = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 600'%3E%3Cpath d='M80 600 V290 C80 215 122 200 142 172 C158 150 184 150 200 104 C216 150 242 150 258 172 C278 200 320 215 320 290 V600 Z' fill='%23000'/%3E%3C/svg%3E")`;

const BANDHEJ_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36'%3E%3Cpath d='M18 4 L32 18 L18 32 L4 18 Z' fill='none' stroke='%23e5a93c' stroke-width='1.4' stroke-opacity='0.55'/%3E%3Ccircle cx='18' cy='18' r='2' fill='%23e5a93c' fill-opacity='0.7'/%3E%3Ccircle cx='0' cy='0' r='1.5' fill='%23f29132' fill-opacity='0.6'/%3E%3Ccircle cx='36' cy='0' r='1.5' fill='%23f29132' fill-opacity='0.6'/%3E%3Ccircle cx='0' cy='36' r='1.5' fill='%23f29132' fill-opacity='0.6'/%3E%3Ccircle cx='36' cy='36' r='1.5' fill='%23f29132' fill-opacity='0.6'/%3E%3C/svg%3E")`;

function crenellations(startX, endX, baseY, width, height) {
  const rects = [];
  for (let x = startX; x < endX; x += width * 2) {
    rects.push(<rect key={x} x={x} y={baseY - height} width={width} height={height} />);
  }
  return rects;
}

function domePath(cx, baseY, width, height) {
  return `M${cx - width / 2} ${baseY} Q${cx - width / 2} ${baseY - height} ${cx} ${baseY - height * 1.35} Q${cx + width / 2} ${baseY - height} ${cx + width / 2} ${baseY} Z`;
}

function windowArchPath(cx, topY) {
  return `M${cx - 9} ${topY + 34} V${topY + 12} Q${cx - 9} ${topY} ${cx} ${topY - 7} Q${cx + 9} ${topY} ${cx + 9} ${topY + 12} V${topY + 34} Z`;
}

const LAYER_SVG_CLASS = "absolute inset-0 size-full";

function FarFortSvg() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMax slice"
      className={LAYER_SVG_CLASS}
    >
      <g fill="var(--fort-far)">
        <path d="M0 900 V660 C220 610 420 575 720 560 C1020 575 1220 610 1440 660 V900 Z" />
        <rect x="360" y="520" width="720" height="80" />
        {crenellations(360, 1080, 520, 14, 14)}
        {[360, 520, 880, 1040].map((x) => (
          <g key={x}>
            <rect x={x} y="470" width="60" height="130" />
            <path d={domePath(x + 30, 470, 52, 26)} />
          </g>
        ))}
        <rect x="610" y="430" width="220" height="150" />
        {crenellations(610, 830, 430, 12, 12)}
        <path d={domePath(720, 420, 110, 60)} />
        <path d={domePath(640, 424, 44, 24)} />
        <path d={domePath(800, 424, 44, 24)} />
        <rect x="718" y="318" width="4" height="30" />
      </g>
    </svg>
  );
}

function NearFortSvg() {
  const towers = [250, 560, 880, 1190];
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMax slice"
      className={LAYER_SVG_CLASS}
    >
      <g fill="var(--fort-near)">
        <rect x="0" y="650" width="1440" height="250" />
        {crenellations(0, 1440, 650, 18, 18)}
        {towers.map((x) => (
          <g key={x}>
            <rect x={x - 48} y="540" width="96" height="360" />
            <rect x={x - 58} y="528" width="116" height="16" />
            <rect x={x - 34} y="486" width="6" height="44" />
            <rect x={x + 28} y="486" width="6" height="44" />
            <rect x={x - 44} y="478" width="88" height="10" />
            <path d={domePath(x, 478, 80, 40)} />
            <rect x={x - 2} y="404" width="4" height="24" />
          </g>
        ))}
      </g>
      <g fill="var(--marigold)" opacity="0.9">
        {towers.map((x) => (
          <path key={x} d={windowArchPath(x, 580)} />
        ))}
        {[110, 400, 720, 1040, 1330].map((x) => (
          <path key={x} d={windowArchPath(x, 690)} opacity="0.7" />
        ))}
      </g>
    </svg>
  );
}

function DunesSvg() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMax slice"
      className={LAYER_SVG_CLASS}
    >
      <path
        d="M0 900 V770 C240 715 430 805 720 765 C1000 728 1200 795 1440 740 V900 Z"
        fill="var(--dune-far)"
      />
      <path
        d="M0 900 V835 C300 785 600 872 900 822 C1150 782 1300 832 1440 812 V900 Z"
        fill="var(--dune-near)"
      />
    </svg>
  );
}

function DoorwayArchFrame() {
  const archW = "min(61.3333svh, 100vw)";
  const archH = "min(92svh, 150vw)";
  const tileSize = "calc(min(92svh, 150vw) * 36 / 600)";

  const maskStyle = {
    backgroundColor: "var(--maroon)",
    backgroundImage: BANDHEJ_BG,
    backgroundSize: `${tileSize} ${tileSize}`,
    backgroundPosition: "center bottom",
    WebkitMaskImage: `linear-gradient(#000 0 0), ${ARCH_MASK_URL}`,
    WebkitMaskPosition: "center, center bottom",
    WebkitMaskSize: `100% 100%, ${archW} ${archH}`,
    WebkitMaskRepeat: "no-repeat, no-repeat",
    WebkitMaskComposite: "xor",
    maskImage: `linear-gradient(#000 0 0), ${ARCH_MASK_URL}`,
    maskPosition: "center, center bottom",
    maskSize: `100% 100%, ${archW} ${archH}`,
    maskRepeat: "no-repeat, no-repeat",
    maskComposite: "exclude",
  };

  return (
    <div className="absolute inset-0">
      {/* Single seamless Bandhej wall with exact arch cutout — zero seams, zero SVG pattern bugs */}
      <div className="absolute inset-0" style={maskStyle} />

      {/* Crisp gold arch border, outer arch, keystone diamond & pillars */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{ width: archW, height: archH }}
      >
        <svg
          viewBox="0 0 400 600"
          preserveAspectRatio="xMidYMax meet"
          className="relative z-10 block size-full"
        >
          <path
            d={ARCH_PATH}
            fill="none"
            stroke="var(--saffron)"
            strokeWidth="2"
            transform="translate(200 600) scale(1.14) translate(-200 -600)"
          />
          <path
            d={ARCH_PATH}
            fill="none"
            stroke="var(--marigold)"
            strokeWidth="6"
          />
          <path d="M200 70 L210 84 L200 98 L190 84 Z" fill="var(--marigold)" />
          {[48, 352].map((x) => (
            <g key={x} fill="var(--marigold)">
              <rect x={x - 7} y="300" width="14" height="300" opacity="0.85" />
              <rect x={x - 13} y="288" width="26" height="12" />
              <path d={`M${x} 262 L${x + 10} 276 L${x} 290 L${x - 10} 276 Z`} />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

const ORIGIN_BOTTOM = { transformOrigin: "50% 100%" };

export function DoorwayHero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  const skyScale = useTransform(smooth, [0, 1], [1, 1.2]);
  const sunScale = useTransform(smooth, [0, 1], [1, 1.9]);
  const sunY = useTransform(smooth, [0, 1], ["0%", "-22%"]);
  const farFortScale = useTransform(smooth, [0, 1], [1, 1.35]);
  const farFortY = useTransform(smooth, [0, 1], ["0%", "5%"]);
  const nearFortScale = useTransform(smooth, [0, 1], [1, 1.9]);
  const nearFortY = useTransform(smooth, [0, 1], ["0%", "12%"]);
  const dunesScale = useTransform(smooth, [0, 1], [1, 2.4]);
  const dunesY = useTransform(smooth, [0, 1], ["0%", "26%"]);
  const archScale = useTransform(smooth, [0, 0.2, 0.4, 0.6], [1, 2.2, 6, 15]);
  const archOpacity = useTransform(smooth, [0.45, 0.6], [1, 0]);
  const titleOpacity = useTransform(smooth, [0.1, 0.42], [0, 1]);
  const titleScale = useTransform(smooth, [0.1, 0.6], [0.7, 1]);
  const scrimOpacity = useTransform(smooth, [0.2, 0.55], [0, 0.6]);
  const promptOpacity = useTransform(smooth, [0, 0.05], [1, 0]);

  const layerClass = "absolute inset-0 will-change-transform";

  return (
    <section
      ref={sectionRef}
      aria-label="Invitation"
      className={reduced ? "relative h-svh" : "relative h-[420vh]"}
    >
      <div className="sticky top-0 h-svh overflow-hidden bg-maroon-deep">
        <motion.div
          aria-hidden="true"
          className={layerClass}
          style={
            reduced
              ? { backgroundImage: "var(--gradient-sky)" }
              : { backgroundImage: "var(--gradient-sky)", scale: skyScale }
          }
        />
        <motion.div
          aria-hidden="true"
          className="absolute top-[34%] left-1/2 aspect-square w-[min(52vw,360px)] rounded-full will-change-transform"
          style={{
            backgroundImage: "var(--gradient-sun)",
            boxShadow: "var(--shadow-sun)",
            x: "-50%",
            ...(reduced ? {} : { y: sunY, scale: sunScale }),
          }}
        />
        <motion.div
          aria-hidden="true"
          className={layerClass}
          style={
            reduced
              ? ORIGIN_BOTTOM
              : { ...ORIGIN_BOTTOM, scale: farFortScale, y: farFortY }
          }
        >
          <FarFortSvg />
        </motion.div>
        <motion.div
          aria-hidden="true"
          className={layerClass}
          style={
            reduced
              ? ORIGIN_BOTTOM
              : { ...ORIGIN_BOTTOM, scale: nearFortScale, y: nearFortY }
          }
        >
          <NearFortSvg />
        </motion.div>
        <motion.div
          aria-hidden="true"
          className={layerClass}
          style={
            reduced
              ? ORIGIN_BOTTOM
              : { ...ORIGIN_BOTTOM, scale: dunesScale, y: dunesY }
          }
        >
          <DunesSvg />
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 bg-maroon-deep"
          style={reduced ? { opacity: 0.6 } : { opacity: scrimOpacity }}
        />

        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-cream will-change-transform"
          style={reduced ? {} : { opacity: titleOpacity, scale: titleScale }}
        >
          <p className="text-base font-semibold tracking-[0.35em] text-marigold uppercase sm:text-lg">
            Together with their families
          </p>
          <h1 className="mt-4 text-[clamp(2.75rem,12vw,7.5rem)] leading-none">
            {WEDDING.groom} <span className="text-marigold">&amp;</span>{" "}
            {WEDDING.bride}
          </h1>
          <p className="mt-6 text-2xl font-semibold sm:text-3xl">
            {WEDDING.dateLabel} · {WEDDING.timeLabel}
          </p>
          <p className="mt-2 text-xl italic sm:text-2xl">
            {WEDDING.venue}, {WEDDING.city}
          </p>
        </motion.div>

        {reduced ? null : (
          <>
            <motion.div
              aria-hidden="true"
              className={layerClass}
              style={{
                ...ORIGIN_BOTTOM,
                scale: archScale,
                opacity: archOpacity,
              }}
            >
              <DoorwayArchFrame />
            </motion.div>
            <motion.div
              className="absolute inset-x-0 bottom-8 px-6 text-center text-cream"
              style={{ opacity: promptOpacity }}
            >
              <p className="font-display text-3xl text-marigold sm:text-4xl">
                Shubh Vivah
              </p>
              <p className="mt-1 text-lg sm:text-xl">
                scroll to step through the doorway
              </p>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
