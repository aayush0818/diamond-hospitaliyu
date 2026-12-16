import { Link } from "@tanstack/react-router";
import { AnimatePresence, animate, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SegmentedChapterSelect } from "@/components/editorial-controls";
import { LUXURY_EASE, LuxuryReveal } from "@/components/framer-motion-primitives";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import { onePlateCopy } from "@/lib/menu-data";
import {
  getPlateTimelineState,
  getProgressForPlateStage,
  PLATE_STAGES,
} from "@/lib/plate-animation";
import { useClientReducedMotion } from "@/lib/use-hydrated";

interface PlatedDishSpec {
  id: string;
  label: string;
  src: string;
  alt: string;
  start: number;
  end: number;
  seatX: number;
  seatY: number;
  size: number;
  fromX: number;
  fromY: number;
  fromRotate: number;
  vesselStyle: "katori" | "centerpiece" | "flatbread";
}

const PLATED_DISHES: readonly PlatedDishSpec[] = [
  {
    id: "kaju-curry",
    label: "Kaju Curry",
    src: DRIVE_PHOTOS.foodIndianKajuCurry,
    alt: "Rich slow-simmered Indian cashew and herb curry",
    start: 0.13,
    end: 0.25,
    seatX: 28,
    seatY: 31,
    size: 25.5,
    fromX: -195,
    fromY: -65,
    fromRotate: -16,
    vesselStyle: "katori",
  },
  {
    id: "shahi-paneer",
    label: "Shahi Paneer",
    src: DRIVE_PHOTOS.foodIndianPaneerRich,
    alt: "Creamy saffron-gold paneer gravy garnished with coriander",
    start: 0.2,
    end: 0.32,
    seatX: 50,
    seatY: 22.5,
    size: 23.5,
    fromX: -110,
    fromY: -185,
    fromRotate: -12,
    vesselStyle: "katori",
  },
  {
    id: "spiced-shorba",
    label: "Tomato Shorba",
    src: DRIVE_PHOTOS.foodArtisanTomatoSoup,
    alt: "Warm spiced ruby tomato shorba with crisp garnish",
    start: 0.33,
    end: 0.45,
    seatX: 72,
    seatY: 31,
    size: 25.5,
    fromX: 195,
    fromY: -70,
    fromRotate: 16,
    vesselStyle: "katori",
  },
  {
    id: "oriental-wok",
    label: "Oriental Wok",
    src: DRIVE_PHOTOS.foodOrientalWok,
    alt: "High-flame wok-tossed Oriental greens and mushrooms",
    start: 0.4,
    end: 0.51,
    seatX: 75.5,
    seatY: 54.5,
    size: 25,
    fromX: 205,
    fromY: 55,
    fromRotate: 14,
    vesselStyle: "katori",
  },
  {
    id: "masala-farsan",
    label: "Artisan Chaat",
    src: DRIVE_PHOTOS.foodGlobalMasalaCrunch,
    alt: "Spiced crisp farsan and herb chaat bowl",
    start: 0.52,
    end: 0.63,
    seatX: 24.5,
    seatY: 54.5,
    size: 25,
    fromX: -205,
    fromY: 60,
    fromRotate: -15,
    vesselStyle: "katori",
  },
  {
    id: "hakka-noodles",
    label: "Wok Noodles",
    src: DRIVE_PHOTOS.foodOrientalHakkaNoodles,
    alt: "Aromatic wok-tossed Oriental noodles with crisp bell peppers",
    start: 0.58,
    end: 0.69,
    seatX: 35,
    seatY: 74,
    size: 23,
    fromX: -150,
    fromY: 175,
    fromRotate: -11,
    vesselStyle: "katori",
  },
  {
    id: "spiced-broth",
    label: "Spiced Rasam",
    src: DRIVE_PHOTOS.foodArtisanSpicedShorba,
    alt: "Aromatic spiced Indian broth with crisp dumplings",
    start: 0.7,
    end: 0.81,
    seatX: 65,
    seatY: 74,
    size: 23,
    fromX: 155,
    fromY: 175,
    fromRotate: 12,
    vesselStyle: "katori",
  },
  {
    id: "nut-mithai",
    label: "Signature Mithai",
    src: DRIVE_PHOTOS.sweetAffairNutMithai,
    alt: "Handcrafted roasted-nut Diamond Sweet Affair artisan mithai centerpiece",
    start: 0.76,
    end: 0.88,
    seatX: 50,
    seatY: 50.5,
    size: 26,
    fromX: 0,
    fromY: -175,
    fromRotate: 10,
    vesselStyle: "centerpiece",
  },
];

function clamp01(value: number): number {
  return value <= 0 ? 0 : value >= 1 ? 1 : value;
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function ScrollFillingPlateStage({
  progress,
  activeStageIndex,
  completionGlow,
  compact = false,
}: {
  progress: number;
  activeStageIndex: number;
  completionGlow: number;
  compact?: boolean | undefined;
}) {
  const clamped = clamp01(progress);
  const currentStage = PLATE_STAGES[activeStageIndex] ?? PLATE_STAGES[0]!;
  const stageProgressPercent = Math.round(Math.min(100, Math.max(4, clamped * 100)));

  let platedCount = 0;
  const dishStates = PLATED_DISHES.map((dish) => {
    const rawT = clamp01((clamped - dish.start) / Math.max(0.001, dish.end - dish.start));
    const eased = easeOutCubic(rawT);
    if (rawT >= 0.35) platedCount += 1;

    const arcLift = Math.sin(eased * Math.PI) * 18;
    const tx = (1 - eased) * dish.fromX;
    const ty = (1 - eased) * dish.fromY - arcLift;
    const scale = 0.74 + eased * 0.26 + Math.sin(eased * Math.PI) * 0.05;
    const rotate = (1 - eased) * dish.fromRotate;
    const opacity = clamp01(rawT * 2.4);
    const shadowSpread = 6 + (1 - eased) * 18;
    const shadowOpacity = 0.42 * opacity;

    return {
      dish,
      rawT,
      tx,
      ty,
      scale,
      rotate,
      opacity,
      shadowSpread,
      shadowOpacity,
    };
  });

  const thaliRotate = completionGlow * 6;
  const sheenAngle = -35 + clamped * 110;

  return (
    <div
      data-testid="one-plate-animation-stage"
      data-plated-count={platedCount}
      className={`relative mx-auto w-full ${
        compact ? "max-w-[min(78vw,308px)] sm:max-w-[360px]" : "max-w-[500px]"
      }`}
    >
      <div className="mb-2.5 flex items-baseline justify-between text-[10.5px] font-medium uppercase tracking-[0.18em] text-ink/58">
        <span className="t-num text-antique-gold">STAGE {currentStage.number} / 06</span>
        <span>{currentStage.label}</span>
      </div>

      <div className="relative aspect-square w-full overflow-hidden bg-[#141713] shadow-[0_24px_64px_rgba(22,25,21,0.16)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 48%, rgba(212, 175, 102, ${
              0.14 + completionGlow * 0.14
            }) 0%, rgba(34, 38, 32, 0.72) 48%, rgba(16, 18, 15, 0.98) 84%)`,
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-gold/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-1/2 h-px -translate-y-1/2 bg-gold/[0.08]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-10 left-1/2 w-px -translate-x-1/2 bg-gold/[0.08]"
        />

        {/* Circular brass-rimmed thali and katori vessels */}
        <div
          className="absolute inset-[9%] will-change-transform"
          style={{ transform: `rotate(${thaliRotate.toFixed(2)}deg)` }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[2%] rounded-full"
            style={{
              boxShadow: `0 26px 56px rgba(0,0,0,0.72), 0 0 ${Math.round(
                24 + completionGlow * 36,
              )}px rgba(202, 162, 92, ${(0.08 + completionGlow * 0.22).toFixed(3)})`,
            }}
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full p-[3.2%]"
            style={{
              background: `conic-gradient(from ${sheenAngle.toFixed(
                1,
              )}deg, #8f6d34 0deg, #e7c985 52deg, #9d793c 118deg, #d7b269 190deg, #7f5f2b 260deg, #ecd194 315deg, #8f6d34 360deg)`,
            }}
          >
            <div
              className="relative h-full w-full rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 46% 42%, #f5efe3 0%, #eae1cf 58%, #d7cab2 88%, #c2b296 100%)",
                boxShadow:
                  "inset 0 8px 22px rgba(45,35,20,0.28), inset 0 -4px 14px rgba(255,250,240,0.65)",
              }}
            >
              <div className="pointer-events-none absolute inset-[5.5%] rounded-full border border-[#a98543]/40" />
              <div className="pointer-events-none absolute inset-[9.5%] rounded-full border border-[#8e6d33]/18" />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center transition-opacity duration-300"
                style={{ opacity: Math.max(0, 0.55 - clamped * 2.1) }}
              >
                <span className="h-px w-10 bg-antique-gold/45" />
                <span className="mt-2.5 font-display text-[11px] uppercase tracking-[0.28em] text-ink/45">
                  Diamond
                </span>
                <span className="mt-0.5 text-[9px] uppercase tracking-[0.22em] text-ink/32">
                  Est. 1981
                </span>
              </div>
            </div>
          </div>

          <div className="absolute inset-0">
            {dishStates.map(
              ({ dish, rawT, tx, ty, scale, rotate, opacity, shadowSpread, shadowOpacity }) => {
                const isVisible = rawT > 0.002;
                return (
                  <div
                    key={dish.id}
                    data-plate-dish={dish.id}
                    data-seated={rawT >= 0.9 ? "true" : "false"}
                    className="pointer-events-none absolute will-change-transform"
                    style={{
                      left: `${dish.seatX}%`,
                      top: `${dish.seatY}%`,
                      width: `${dish.size}%`,
                      height: `${dish.size}%`,
                      marginLeft: `${-dish.size / 2}%`,
                      marginTop: `${-dish.size / 2}%`,
                      opacity: isVisible ? opacity : 0,
                      transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(
                        3,
                      )}) rotate(${rotate.toFixed(2)}deg)`,
                      zIndex: dish.vesselStyle === "centerpiece" ? 20 : 10,
                    }}
                  >
                    <div
                      className="relative h-full w-full rounded-full p-[6.5%]"
                      style={{
                        background:
                          dish.vesselStyle === "centerpiece"
                            ? "linear-gradient(135deg, #f1d99a 0%, #b3893f 48%, #e6c67c 100%)"
                            : "linear-gradient(145deg, #e8ca85 0%, #9b7533 52%, #d8b56c 100%)",
                        boxShadow: `0 ${Math.round(shadowSpread * 0.65)}px ${Math.round(
                          shadowSpread * 1.45,
                        )}px rgba(22, 18, 12, ${shadowOpacity.toFixed(2)}), 0 2px 6px rgba(22, 18, 12, ${(
                          shadowOpacity * 0.8
                        ).toFixed(2)})`,
                      }}
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-full bg-ink ring-1 ring-ink/30">
                        <img
                          src={dish.src}
                          alt={dish.alt}
                          loading="eager"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full scale-[1.56] object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_3px_9px_rgba(18,14,10,0.48)]"
                        />
                      </div>
                    </div>
                  </div>
                );
              },
            )}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-4 bottom-3.5 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-ivory/68">
          <span>
            {platedCount === 0 && clamped < 0.14
              ? "EMPTY THALI · READY AT PASS"
              : platedCount === PLATED_DISHES.length
                ? "ROYAL THALI · COMPLETE"
                : "PLATING IN PROGRESS"}
          </span>
          <span className="t-num text-gold">
            {String(platedCount).padStart(2, "0")} / {String(PLATED_DISHES.length).padStart(2, "0")}{" "}
            DISHES
          </span>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-ivory/15"
        >
          <div
            className="h-full bg-gold transition-[width] duration-100 ease-out"
            style={{ width: `${stageProgressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Compact optional craft interaction for "One Plate, Many Hands" across all viewports.
 * Replaces any multi-screen sticky scroll lock with smooth click/keyboard/step Framer Motion plating.
 */
export function OnePlateSection() {
  const reducedMotion = useClientReducedMotion();
  const [stageIndex, setStageIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [animatedProgress, setAnimatedProgress] = useState(() => getProgressForPlateStage(0));
  const progressRef = useRef(animatedProgress);
  progressRef.current = animatedProgress;

  const targetProgress = getProgressForPlateStage(stageIndex);
  const activeStage = PLATE_STAGES[stageIndex] ?? PLATE_STAGES[0]!;
  const timelineState = getPlateTimelineState(animatedProgress);

  useEffect(() => {
    if (reducedMotion) {
      setAnimatedProgress(targetProgress);
      return;
    }
    const controls = animate(progressRef.current, targetProgress, {
      duration: 0.62,
      ease: LUXURY_EASE,
      onUpdate: (latest) => setAnimatedProgress(latest),
    });
    return () => controls.stop();
  }, [stageIndex, targetProgress, reducedMotion]);

  useEffect(() => {
    if (!isAutoPlaying || reducedMotion) return;
    const timer = window.setInterval(() => {
      setStageIndex((prev) => {
        if (prev >= PLATE_STAGES.length - 1) {
          setIsAutoPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, reducedMotion]);

  const stepStage = (delta: number) => {
    setIsAutoPlaying(false);
    setStageIndex((prev) => (prev + delta + PLATE_STAGES.length) % PLATE_STAGES.length);
  };

  const selectStage = (idx: number) => {
    setIsAutoPlaying(false);
    setStageIndex(idx);
  };

  const togglePlaySequence = () => {
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
      return;
    }
    if (stageIndex >= PLATE_STAGES.length - 1) {
      setStageIndex(0);
    }
    setIsAutoPlaying(true);
  };

  return (
    <section
      id="behind-every-plate"
      data-header-theme="light"
      data-testid="one-plate-section"
      data-active-stage={activeStage.number}
      className="border-t border-ink/10 bg-linen py-12 text-ink md:py-20 lg:py-24"
    >
      <div className="editorial-grid">
        {/* Mobile & Tablet (< lg): Compact Interactive Stage Selector + Direct Next Action */}
        <div className="lg:hidden">
          <LuxuryReveal className="max-w-2xl border-b border-ink/10 pb-5">
            <p className="eyebrow text-antique-gold">{onePlateCopy.eyebrow}</p>
            <h2 className="menu-plate-title mt-2.5 not-italic text-ink">{onePlateCopy.headline}</h2>
            <p className="t-body mt-2.5 text-ink/72">{onePlateCopy.supporting}</p>
          </LuxuryReveal>

          <div className="mt-5">
            <SegmentedChapterSelect
              items={PLATE_STAGES.map((stage) => ({
                id: String(stage.index),
                prefix: stage.number,
                label: stage.label,
              }))}
              activeId={String(stageIndex)}
              onSelect={(id) => selectStage(Number(id))}
              tone="light"
              layoutId="one-plate-mobile-tab"
              ariaLabel="Stages of preparing a plate"
            />
          </div>

          <div className="mt-6">
            <ScrollFillingPlateStage
              progress={animatedProgress}
              activeStageIndex={stageIndex}
              completionGlow={timelineState.completionGlow}
              compact
            />
          </div>

          <div className="mt-5 flex items-start justify-between gap-4 border-t border-ink/12 pt-4">
            <div className="min-w-0 flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={activeStage.number}
                  initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.24, ease: LUXURY_EASE }}
                  className="font-display text-lg not-italic leading-snug text-ink md:text-2xl"
                >
                  {activeStage.caption}
                </motion.p>
              </AnimatePresence>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-ink/55">
                {onePlateCopy.closingLine}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => stepStage(-1)}
                aria-label="Previous preparation stage"
                className="inline-flex size-11 cursor-pointer items-center justify-center border border-ink/20 text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepStage(1)}
                aria-label="Next preparation stage"
                className="inline-flex size-11 cursor-pointer items-center justify-center border border-ink/20 text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
            <a
              href="#menu-discovery"
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-ink/30 pb-0.5 text-[11px] font-medium uppercase tracking-[0.15em] text-ink"
            >
              <span>Browse cuisines &amp; themes</span>
            </a>
            <Link
              to="/contact"
              search={{ occasion: "Private Tasting & Menu Consultation" }}
              className="t-button inline-flex min-h-[44px] items-center gap-2 bg-ink px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory"
            >
              <span>Book a tasting</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Desktop (>= lg): Single-Viewport Interactive 5/7 Craft Spread (No 320svh mandatory pin) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-antique-gold">{onePlateCopy.eyebrow}</p>
            <h2 className="menu-plate-title mt-3 not-italic text-ink">{onePlateCopy.headline}</h2>

            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-ink/70">
              {onePlateCopy.supporting}
            </p>

            <div className="mt-6 border-t border-ink/14 pt-4">
              <ol className="space-y-1.5">
                {PLATE_STAGES.map((stage) => {
                  const isActive = stage.index === stageIndex;
                  const isCompleted = stage.index < stageIndex;
                  return (
                    <li key={stage.number} className="relative pl-6">
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 left-[3px] top-1.5 w-[2px] transition-colors duration-300 ${
                          isActive ? "bg-gold" : isCompleted ? "bg-ink" : "bg-ink/15"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => selectStage(stage.index)}
                        aria-current={isActive ? "step" : undefined}
                        className="group block w-full cursor-pointer py-1.5 text-left transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
                        style={{ opacity: isActive ? 1 : isCompleted ? 0.78 : 0.54 }}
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
                              initial={reducedMotion ? false : { opacity: 0, y: 5 }}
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

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-4">
                {!reducedMotion ? (
                  <button
                    type="button"
                    onClick={togglePlaySequence}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 border border-ink/20 bg-ivory px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                  >
                    {isAutoPlaying ? (
                      <>
                        <Pause className="size-3.5 text-antique-gold" aria-hidden="true" />
                        <span>Pause sequence</span>
                      </>
                    ) : (
                      <>
                        <Play className="size-3.5 text-antique-gold" aria-hidden="true" />
                        <span>Play full sequence</span>
                      </>
                    )}
                  </button>
                ) : null}

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepStage(-1)}
                    aria-label="Previous preparation stage"
                    className="inline-flex size-[42px] cursor-pointer items-center justify-center border border-ink/20 text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                  >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepStage(1)}
                    aria-label="Next preparation stage"
                    className="inline-flex size-[42px] cursor-pointer items-center justify-center border border-ink/20 text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                  >
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>

                <Link
                  to="/contact"
                  search={{ occasion: "Private Tasting & Menu Consultation" }}
                  className="ml-auto inline-flex min-h-[42px] items-center gap-2 border-b border-ink/30 pb-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                >
                  <span>Book a tasting</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ScrollFillingPlateStage
              progress={animatedProgress}
              activeStageIndex={stageIndex}
              completionGlow={timelineState.completionGlow}
            />

            <div className="mx-auto mt-4 max-w-[500px] border-t border-ink/14 pt-3.5">
              <p className="font-display text-lg not-italic leading-snug text-ink xl:text-[1.22rem]">
                {onePlateCopy.closingLine}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
