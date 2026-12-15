import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { LUXURY_EASE, LuxuryReveal } from "@/components/framer-motion-primitives";
import { usePinnedScene } from "@/components/internal";
import { onePlateCopy } from "@/lib/menu-data";
import {
  getPlateTimelineState,
  getProgressForPlateStage,
  PLATE_STAGES,
} from "@/lib/plate-animation";

interface AnimatedThaliBowl {
  id: string;
  label: string;
  stageThreshold: number;
  image: string;
  /** Position on the circular thali stage (% from top-left) */
  xPct: number;
  yPct: number;
  /** Entry offset before settling onto the platter */
  enterX: number;
  enterY: number;
  sizeClass: string;
  isCenter?: boolean;
}

const THALI_BOWLS: readonly AnimatedThaliBowl[] = [
  {
    id: "dal",
    label: "Heirloom Dal",
    stageThreshold: 1,
    image: "/images/diamond/official/food/dal-makhani.webp",
    xPct: 50,
    yPct: 19,
    enterX: 0,
    enterY: -44,
    sizeClass: "h-[24%] w-[24%]",
  },
  {
    id: "chaat",
    label: "Saffron Dahi Vada",
    stageThreshold: 2,
    image: "/images/diamond/official/food/classic-dahi-vada.webp",
    xPct: 22,
    yPct: 37,
    enterX: -48,
    enterY: -18,
    sizeClass: "h-[22%] w-[22%]",
  },
  {
    id: "paneer",
    label: "Paneer Feast",
    stageThreshold: 2,
    image: "/images/diamond/official/food/indian-classics-paneer-feast.webp",
    xPct: 78,
    yPct: 37,
    enterX: 48,
    enterY: -18,
    sizeClass: "h-[22%] w-[22%]",
  },
  {
    id: "regional",
    label: "Regional Rasoi",
    stageThreshold: 3,
    image: "/images/diamond/official/food/gujarat-ni-rasoi-swati.webp",
    xPct: 26,
    yPct: 68,
    enterX: -44,
    enterY: 28,
    sizeClass: "h-[22%] w-[22%]",
  },
  {
    id: "mithai",
    label: "Saffron Rasmalai",
    stageThreshold: 4,
    image: "/images/diamond/official/food/delightful-rasmalai.webp",
    xPct: 74,
    yPct: 68,
    enterX: 44,
    enterY: 28,
    sizeClass: "h-[22%] w-[22%]",
  },
  {
    id: "center-course",
    label: "Signature Centre",
    stageThreshold: 5,
    image: "/images/diamond/official/food/modern-indian-plated-curry.webp",
    xPct: 50,
    yPct: 51,
    enterX: 0,
    enterY: 26,
    sizeClass: "h-[29%] w-[29%]",
    isCenter: true,
  },
] as const;

/**
 * Choreographed interactive SVG + Framer Motion culinary thali assembly.
 * Replaces video playback with tactile, smooth spring-driven dish placement,
 * engraved brass orbital geometry, and stage-synced culinary accents.
 */
function AnimatedThaliStage({ activeStageIndex }: { activeStageIndex: number }) {
  const prefersReducedMotion = useReducedMotion();
  const completionRatio = Math.max(0.08, (activeStageIndex + 1) / PLATE_STAGES.length);
  const isComplete = activeStageIndex >= 5;

  return (
    <div
      data-testid="one-plate-animation-stage"
      className="relative mx-auto aspect-square w-full max-w-[490px] overflow-hidden border border-ink/12 bg-ink p-6 shadow-[0_28px_72px_rgba(22,25,21,0.16)] sm:p-8"
    >
      {/* Subtle Architectural Radial Glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isComplete ? 0.42 : 0.16 + activeStageIndex * 0.04,
          scale: isComplete ? 1.04 : 0.94 + activeStageIndex * 0.02,
        }}
        transition={{ duration: 0.85, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(202,165,94,0.28)_0%,rgba(22,25,21,0)_68%)]"
      />

      {/* Interactive Engraved Brass Platter SVG Geometry */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Outer architectural progress ring */}
        <circle
          cx="200"
          cy="200"
          r="176"
          fill="none"
          stroke="rgba(250,248,243,0.08)"
          strokeWidth="1"
        />
        <motion.circle
          cx="200"
          cy="200"
          r="176"
          fill="none"
          stroke="#C7A35B"
          strokeWidth="1.5"
          strokeLinecap="round"
          transform="rotate(-90 200 200)"
          initial={false}
          animate={{ pathLength: completionRatio }}
          transition={{ duration: 0.72, ease: LUXURY_EASE }}
        />

        {/* Sculptural brushed-brass thali rim */}
        <motion.circle
          cx="200"
          cy="200"
          r="152"
          fill="rgba(250,248,243,0.025)"
          stroke={isComplete ? "rgba(212,179,106,0.65)" : "rgba(212,179,106,0.34)"}
          strokeWidth="1.5"
          animate={{ scale: activeStageIndex === 0 ? 0.985 : 1 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          style={{ transformOrigin: "200px 200px" }}
        />

        {/* Inner ceremonial guide ring */}
        <motion.circle
          cx="200"
          cy="200"
          r="102"
          fill="none"
          stroke="rgba(212,179,106,0.16)"
          strokeWidth="1"
          strokeDasharray="3 7"
          animate={{ rotate: prefersReducedMotion ? 0 : activeStageIndex * 18 }}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          style={{ transformOrigin: "200px 200px" }}
        />

        {/* Delicate crosshairs */}
        <line
          x1="48"
          y1="200"
          x2="352"
          y2="200"
          stroke="rgba(250,248,243,0.05)"
          strokeWidth="1"
        />
        <line
          x1="200"
          y1="48"
          x2="200"
          y2="352"
          stroke="rgba(250,248,243,0.05)"
          strokeWidth="1"
        />
      </svg>

      {/* Center Empty Plate Monogram Mark (visible on Stage 01, fades gently as centre dish arrives) */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: activeStageIndex < 5 ? 0.65 : 0,
          scale: activeStageIndex < 5 ? 1 : 0.85,
        }}
        transition={{ duration: 0.55, ease: LUXURY_EASE }}
        className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center text-center"
      >
        <span className="size-2 rotate-45 bg-gold/70" />
        <span className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/45">
          {activeStageIndex === 0 ? "The Plate" : "In Motion"}
        </span>
      </motion.div>

      {/* Choreographed Real Culinary Dish Bowls */}
      <div className="relative h-full w-full">
        {THALI_BOWLS.map((bowl) => {
          const isPlaced = activeStageIndex >= bowl.stageThreshold;
          const isFreshlyAdded = activeStageIndex === bowl.stageThreshold;

          return (
            <motion.div
              key={bowl.id}
              aria-hidden={!isPlaced}
              initial={false}
              animate={{
                opacity: isPlaced ? 1 : 0,
                scale: isPlaced ? (isFreshlyAdded ? 1.05 : 1) : 0.62,
                x: isPlaced ? 0 : prefersReducedMotion ? 0 : bowl.enterX,
                y: isPlaced ? 0 : prefersReducedMotion ? 0 : bowl.enterY,
                rotate: isPlaced ? 0 : -10,
              }}
              transition={{
                duration: 0.72,
                ease: LUXURY_EASE,
              }}
              style={{
                left: `${bowl.xPct}%`,
                top: `${bowl.yPct}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${bowl.sizeClass}`}
            >
              {/* Active-stage champagne pulse ring */}
              {isFreshlyAdded ? (
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0.75, scale: 0.92 }}
                  animate={{ opacity: 0, scale: 1.24 }}
                  transition={{ duration: 1.1, ease: LUXURY_EASE }}
                  className="pointer-events-none absolute -inset-1.5 rounded-full border border-gold/80"
                />
              ) : null}

              {/* Circular Brushed-Brass Dish Vessel */}
              <div
                className={`relative h-full w-full overflow-hidden rounded-full border-2 bg-ink shadow-[0_14px_30px_rgba(0,0,0,0.55)] transition-colors duration-500 ${
                  isFreshlyAdded || (isComplete && bowl.isCenter)
                    ? "border-gold"
                    : "border-gold/45"
                }`}
              >
                <img
                  src={bowl.image}
                  alt={bowl.label}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Subtle Corner Stage Telemetry */}
      <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-ivory/60">
        <span className="t-num text-gold">
          {String(activeStageIndex + 1).padStart(2, "0")} / 06
        </span>
        <span>{PLATE_STAGES[activeStageIndex]?.label}</span>
      </div>
    </div>
  );
}

export function OnePlateSection() {
  const { ref, pinned, progress } = usePinnedScene();
  const [manualStageIndex, setManualStageIndex] = useState(5);

  const effectiveProgress = pinned ? progress : getProgressForPlateStage(manualStageIndex);
  const timelineState = getPlateTimelineState(effectiveProgress);
  const activeStage = PLATE_STAGES[timelineState.activeStageIndex] ?? PLATE_STAGES[0]!;

  const jumpToStage = (stageIndex: number) => {
    if (!pinned) {
      setManualStageIndex(stageIndex);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const travel = Math.max(0, rect.height - window.innerHeight);
    const targetProgress = getProgressForPlateStage(stageIndex);
    window.scrollTo({
      top: sectionTop + targetProgress * travel,
      behavior: "smooth",
    });
  };

  /* Mobile / Tablet / Reduced-Motion: tactile animated thali stage + 6 interactive steps */
  if (!pinned) {
    return (
      <section
        id="behind-every-plate"
        data-header-theme="light"
        data-testid="one-plate-section"
        data-active-stage={activeStage.number}
        className="bg-[#F4F0E8] py-16 text-ink md:py-24"
      >
        <div className="editorial-grid">
          <LuxuryReveal className="max-w-2xl border-b border-ink/14 pb-7 md:pb-9">
            <p className="eyebrow text-antique-gold">{onePlateCopy.eyebrow}</p>
            <h2 className="menu-plate-title mt-3.5 not-italic text-ink">{onePlateCopy.headline}</h2>
            <p className="t-body mt-4 text-ink/70">{onePlateCopy.supporting}</p>
          </LuxuryReveal>

          <div className="mt-8">
            <AnimatedThaliStage activeStageIndex={timelineState.activeStageIndex} />
          </div>

          <div
            role="tablist"
            aria-label="Stages of preparing a plate"
            className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3"
          >
            {PLATE_STAGES.map((stage) => {
              const isCurrent = stage.index === timelineState.activeStageIndex;
              return (
                <button
                  key={stage.number}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => jumpToStage(stage.index)}
                  className={`min-h-[44px] cursor-pointer border px-3 py-2.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold ${
                    isCurrent
                      ? "border-ink bg-ink text-ivory"
                      : "border-ink/18 bg-transparent text-ink/75 hover:border-antique-gold"
                  }`}
                >
                  <span className="t-num block text-[11px] font-medium tracking-[0.12em] text-gold">
                    {stage.number}
                  </span>
                  <span className="mt-0.5 block text-xs font-medium uppercase tracking-[0.06em]">
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-5 font-display text-2xl not-italic leading-snug text-ink">
            {activeStage.caption}
          </p>

          <p className="mt-8 border-t border-ink/14 pt-6 font-display text-2xl not-italic leading-snug text-ink md:text-3xl">
            {onePlateCopy.closingLine}
          </p>
        </div>
      </section>
    );
  }

  /* Desktop (>= 1024px, motion allowed): 5-col narrative + 7-col scroll-choreographed animated thali */
  return (
    <section
      id="behind-every-plate"
      ref={ref}
      data-header-theme="light"
      data-testid="one-plate-section"
      data-active-stage={activeStage.number}
      className="relative bg-[#F4F0E8] text-ink"
      style={{ height: "280svh" }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden pb-6 pt-24">
        <div className="editorial-grid grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: 5 columns — editorial framing + 6-stage interactive rail */}
          <div className="lg:col-span-5">
            <p className="eyebrow text-antique-gold">{onePlateCopy.eyebrow}</p>
            <h2 className="menu-plate-title mt-3 not-italic text-ink">{onePlateCopy.headline}</h2>

            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-ink/70">
              {onePlateCopy.supporting}
            </p>

            {/* Vertical 6-stage progress rail */}
            <div className="relative mt-7 border-t border-ink/14 pt-4">
              <ol className="space-y-1.5">
                {PLATE_STAGES.map((stage) => {
                  const isActive = stage.index === timelineState.activeStageIndex;
                  const isCompleted = stage.index < timelineState.activeStageIndex;
                  return (
                    <li key={stage.number} className="relative pl-6">
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 left-[3px] top-1.5 w-[2px] transition-colors duration-300 ${
                          isActive
                            ? "bg-gold"
                            : isCompleted
                              ? "bg-ink"
                              : "bg-ink/15"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => jumpToStage(stage.index)}
                        aria-current={isActive ? "step" : undefined}
                        className="group block w-full cursor-pointer py-1.5 text-left transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
                        style={{
                          opacity: isActive ? 1 : isCompleted ? 0.72 : 0.42,
                        }}
                      >
                        <div className="flex items-baseline gap-3">
                          <span
                            className={`t-num shrink-0 transition-colors duration-300 ${
                              isActive
                                ? "font-semibold text-antique-gold"
                                : "text-ink/55 group-hover:text-antique-gold"
                            }`}
                          >
                            {stage.number}
                          </span>
                          <span
                            className={`text-xs uppercase tracking-[0.12em] transition-colors duration-300 ${
                              isActive
                                ? "font-semibold text-ink"
                                : "font-medium text-ink/80 group-hover:text-ink"
                            }`}
                          >
                            {stage.label}
                          </span>
                        </div>
                        <AnimatePresence mode="wait">
                          {isActive ? (
                            <motion.p
                              key={stage.number}
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -3 }}
                              transition={{ duration: 0.24, ease: LUXURY_EASE }}
                              className="mt-1 pl-7 text-xs leading-relaxed text-ink/68"
                            >
                              {stage.caption}
                            </motion.p>
                          ) : null}
                        </AnimatePresence>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* RIGHT: 7 columns — choreographed Framer Motion + SVG culinary thali assembly */}
          <div className="lg:col-span-7">
            <AnimatedThaliStage activeStageIndex={timelineState.activeStageIndex} />

            <div className="mx-auto mt-4 max-w-[490px] border-t border-ink/14 pt-3.5">
              <p
                className="font-display text-lg not-italic leading-snug text-ink transition-[opacity,transform] duration-300 xl:text-[1.22rem]"
                style={{
                  opacity: 0.65 + timelineState.closingOpacity * 0.35,
                  transform: `translateY(${(1 - timelineState.closingOpacity) * 6}px)`,
                }}
              >
                {onePlateCopy.closingLine}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
