import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useRef, useState } from "react";
import { LUXURY_EASE, LuxuryReveal } from "@/components/framer-motion-primitives";
import { usePinnedScene } from "@/components/internal";
import { MobileSegmentTabs } from "@/components/mobile-editorial-deck";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import { onePlateCopy } from "@/lib/menu-data";
import {
  getPlateTimelineState,
  getProgressForPlateStage,
  PLATE_STAGES,
} from "@/lib/plate-animation";

interface PlatedDishSpec {
  id: string;
  label: string;
  src: string;
  alt: string;
  /** Scroll progress window [start, end] during which this dish glides onto the plate. */
  start: number;
  end: number;
  /** Seated position inside the 100x100 square plate stage (%). */
  seatX: number;
  seatY: number;
  /** Diameter of the circular brass katori (% of plate container width). */
  size: number;
  /** Entry offset vector (px) from which the chef's hand brings the vessel in. */
  fromX: number;
  fromY: number;
  /** Subtle starting tilt (deg) that resolves to 0 on landing. */
  fromRotate: number;
  /** Whether this is the centerpiece focal plate or an outer rim katori. */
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

/** Smooth cubic ease-out for graceful hand-placed settling onto the brass thali. */
function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

/**
 * Pure scroll-scrubbed overhead royal thali plating choreography.
 * Starts as a completely empty hand-hammered brass & stoneware thali at progress = 0,
 * then smoothly glides 8 authentic culinary vessels onto the plate as the visitor scrolls.
 * Fully continuous, 60fps GPU-transformed, and cleanly reversible when scrolling upward.
 */
function ScrollFillingPlateStage({
  progress,
  activeStageIndex,
  completionGlow,
  compact = false,
}: {
  progress: number;
  activeStageIndex: number;
  completionGlow: number;
  compact?: boolean;
}) {
  const clamped = clamp01(progress);
  const currentStage = PLATE_STAGES[activeStageIndex] ?? PLATE_STAGES[0]!;
  const stageProgressPercent = Math.round(Math.min(100, Math.max(4, clamped * 100)));

  let platedCount = 0;
  const dishStates = PLATED_DISHES.map((dish) => {
    const rawT = clamp01((clamped - dish.start) / Math.max(0.001, dish.end - dish.start));
    const eased = easeOutCubic(rawT);
    if (rawT >= 0.35) platedCount += 1;

    // Gentle arc lift while moving in, settling flush onto the stoneware surface at rawT = 1.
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
      eased,
      tx,
      ty,
      scale,
      rotate,
      opacity,
      shadowSpread,
      shadowOpacity,
    };
  });

  // Gentle completion presentation turn + warm brass sheen sweep across the full thali
  const thaliRotate = completionGlow * 6;
  const sheenAngle = -35 + clamped * 110;

  return (
    <div
      data-testid="one-plate-animation-stage"
      data-plated-count={platedCount}
      className={`relative mx-auto w-full ${
        compact ? "max-w-[min(80vw,312px)] sm:max-w-[360px]" : "max-w-[520px]"
      }`}
    >
      {/* Top architectural progress hairline */}
      <div className="mb-3 flex items-baseline justify-between text-[10.5px] font-medium uppercase tracking-[0.18em] text-ink/58">
        <span className="t-num text-antique-gold">
          STAGE {currentStage.number} / 06
        </span>
        <span>{currentStage.label}</span>
      </div>

      {/* Seamless overhead dark slate pass where the empty plate progressively fills on scroll */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#141713] shadow-[0_28px_72px_rgba(22,25,21,0.18)]">
        {/* Warm studio spotlight radial gradient on dark slate pass */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 48%, rgba(212, 175, 102, ${
              0.14 + completionGlow * 0.14
            }) 0%, rgba(34, 38, 32, 0.72) 48%, rgba(16, 18, 15, 0.98) 84%)`,
          }}
        />

        {/* Subtle architectural culinary pass compass hairlines */}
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

        {/* Centered handcrafted brass-rimmed Royal Thali */}
        <div
          className="absolute inset-[9%] will-change-transform"
          style={{
            transform: `rotate(${thaliRotate.toFixed(2)}deg)`,
          }}
        >
          {/* Grounded plate contact shadow on dark slate */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[2%] rounded-full"
            style={{
              boxShadow: `0 26px 56px rgba(0,0,0,0.72), 0 0 ${Math.round(
                24 + completionGlow * 36,
              )}px rgba(202, 162, 92, ${(0.08 + completionGlow * 0.22).toFixed(3)})`,
            }}
          />

          {/* Outer hammered brushed-brass thali rim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full p-[3.2%]"
            style={{
              background: `conic-gradient(from ${sheenAngle.toFixed(
                1,
              )}deg, #8f6d34 0deg, #e7c985 52deg, #9d793c 118deg, #d7b269 190deg, #7f5f2b 260deg, #ecd194 315deg, #8f6d34 360deg)`,
            }}
          >
            {/* Inner stoneware & warm champagne-ivory recessed plate well */}
            <div
              className="relative h-full w-full rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 46% 42%, #f5efe3 0%, #eae1cf 58%, #d7cab2 88%, #c2b296 100%)",
                boxShadow:
                  "inset 0 8px 22px rgba(45,35,20,0.28), inset 0 -4px 14px rgba(255,250,240,0.65)",
              }}
            >
              {/* Engraved concentric fine brass shoulder ring */}
              <div
                className="pointer-events-none absolute inset-[5.5%] rounded-full border border-[#a98543]/40"
              />
              <div
                className="pointer-events-none absolute inset-[9.5%] rounded-full border border-[#8e6d33]/18"
              />

              {/* Quiet engraved crest watermark visible when the plate is empty */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center transition-opacity duration-300"
                style={{
                  opacity: Math.max(0, 0.55 - clamped * 2.1),
                }}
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

          {/* 8 authentic culinary vessels gliding onto the plate continuously with scroll */}
          <div className="absolute inset-0">
            {dishStates.map(({ dish, rawT, tx, ty, scale, rotate, opacity, shadowSpread, shadowOpacity }) => {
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
                  {/* Realistic hammered-brass katori rim + contact shadow */}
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
                      {/* Subtle concave inner rim shadow so the food sits naturally inside the katori */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_3px_9px_rgba(18,14,10,0.48)]"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Subtle bottom-corner culinary progress readout */}
        <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-ivory/68">
          <span>
            {platedCount === 0 && clamped < 0.14
              ? "EMPTY THALI · READY AT PASS"
              : platedCount === PLATED_DISHES.length
                ? "ROYAL THALI · COMPLETE"
                : "PLATING IN PROGRESS"}
          </span>
          <span className="t-num text-gold">
            {String(platedCount).padStart(2, "0")} / {String(PLATED_DISHES.length).padStart(2, "0")} DISHES
          </span>
        </div>

        {/* Bottom hairline scroll progress bar integrated into frame edge */}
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

export function OnePlateSection() {
  const { ref, pinned, progress } = usePinnedScene();
  const mobileTrackRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [manualStageIndex, setManualStageIndex] = useState(0);
  const [mobileScrollProgress, setMobileScrollProgress] = useState(0);

  const mobileScrollDriven = !pinned && !reducedMotion;

  const { scrollYProgress: rawMobileScroll } = useScroll({
    target: mobileTrackRef,
    offset: ["start start", "end end"],
  });
  const smoothMobileScroll = useSpring(rawMobileScroll, {
    stiffness: 185,
    damping: 30,
    mass: 0.32,
  });

  useMotionValueEvent(smoothMobileScroll, "change", (latest) => {
    if (mobileScrollDriven) {
      setMobileScrollProgress(clamp01(latest));
    }
  });

  const effectiveProgress = pinned
    ? progress
    : mobileScrollDriven
      ? mobileScrollProgress
      : getProgressForPlateStage(manualStageIndex);

  const timelineState = getPlateTimelineState(effectiveProgress);
  const activeStageIndex =
    pinned || mobileScrollDriven ? timelineState.activeStageIndex : manualStageIndex;
  const activeStage = PLATE_STAGES[activeStageIndex] ?? PLATE_STAGES[0]!;

  const jumpToStage = (stageIndex: number) => {
    if (!pinned && !mobileScrollDriven) {
      setManualStageIndex(stageIndex);
      return;
    }
    const el = pinned ? ref.current : mobileTrackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const travel = Math.max(0, rect.height - window.innerHeight);
    const targetProgress = getProgressForPlateStage(stageIndex);
    const targetTop = sectionTop + targetProgress * travel;

    if (pinned) {
      window.dispatchEvent(
        new CustomEvent("diamond:scroll-to", {
          detail: { top: targetTop },
        }),
      );
    } else {
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  };

  /* Mobile / Tablet (motion allowed): Scroll-driven sticky Royal Thali plating stage */
  if (mobileScrollDriven) {
    return (
      <section
        id="behind-every-plate"
        ref={mobileTrackRef}
        data-header-theme="light"
        data-testid="one-plate-section"
        data-active-stage={activeStage.number}
        className="relative min-h-[235svh] overflow-x-clip border-t border-ink/10 bg-linen text-ink"
      >
        <div className="sticky top-0 flex h-[100svh] flex-col justify-between pb-5 pt-[74px]">
          <div className="editorial-grid flex h-full w-full flex-col justify-between">
            {/* Compact header + quick-jump stage strip */}
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <p className="eyebrow text-antique-gold">{onePlateCopy.eyebrow}</p>
                <span className="t-num text-[11px] text-antique-gold">
                  {activeStage.number} / 06
                </span>
              </div>
              <h2 className="mt-1.5 font-display text-[1.65rem] font-normal leading-[1.06] not-italic text-ink sm:text-[2rem]">
                {onePlateCopy.headline}
              </h2>

              <div className="mt-3 grid grid-cols-6 gap-1">
                {PLATE_STAGES.map((stage) => {
                  const isCurrent = stage.index === activeStageIndex;
                  const isPassed = stage.index < activeStageIndex;
                  return (
                    <button
                      key={stage.number}
                      type="button"
                      onClick={() => jumpToStage(stage.index)}
                      aria-label={`Jump to ${stage.label}`}
                      aria-current={isCurrent ? "step" : undefined}
                      className={`min-h-[34px] cursor-pointer border text-center text-[10px] font-medium tracking-[0.1em] transition-colors active:scale-95 ${
                        isCurrent
                          ? "border-ink bg-ink text-gold"
                          : isPassed
                            ? "border-antique-gold/45 bg-antique-gold/10 text-antique-gold"
                            : "border-ink/15 text-ink/50"
                      }`}
                    >
                      {stage.number}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Center: Scroll-scrubbed Royal Thali filling dynamically as thumb scrolls */}
            <div className="flex flex-1 items-center justify-center py-2">
              <ScrollFillingPlateStage
                progress={effectiveProgress}
                activeStageIndex={activeStageIndex}
                completionGlow={timelineState.completionGlow}
                compact
              />
            </div>

            {/* Bottom: Synced stage caption + closing note */}
            <div className="border-t border-ink/12 pt-3">
              <div className="min-h-[54px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={activeStage.number}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.24, ease: LUXURY_EASE }}
                    className="font-display text-[1.15rem] not-italic leading-[1.25] text-ink"
                  >
                    {activeStage.caption}
                  </motion.p>
                </AnimatePresence>
              </div>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-ink/52">
                {onePlateCopy.closingLine}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* Reduced-motion fallback */
  if (!pinned) {
    return (
      <section
        id="behind-every-plate"
        data-header-theme="light"
        data-testid="one-plate-section"
        data-active-stage={activeStage.number}
        className="border-t border-ink/10 bg-linen py-14 text-ink md:py-24"
      >
        <div className="editorial-grid">
          <LuxuryReveal className="max-w-2xl border-b border-ink/10 pb-6 md:pb-9">
            <p className="eyebrow text-antique-gold">{onePlateCopy.eyebrow}</p>
            <h2 className="menu-plate-title mt-3 not-italic text-ink">
              {onePlateCopy.headline}
            </h2>
            <p className="t-body mt-3 hidden text-ink/70 md:block">{onePlateCopy.supporting}</p>
          </LuxuryReveal>

          <div className="mt-6">
            <MobileSegmentTabs
              items={PLATE_STAGES.map((stage) => ({
                id: String(stage.index),
                prefix: stage.number,
                label: stage.label,
              }))}
              activeId={String(manualStageIndex)}
              onSelect={(id) => jumpToStage(Number(id))}
              tone="light"
              layoutId="one-plate-mobile-tab"
              ariaLabel="Stages of preparing a plate"
            />
          </div>

          <div className="mt-6">
            <ScrollFillingPlateStage
              progress={effectiveProgress}
              activeStageIndex={manualStageIndex}
              completionGlow={timelineState.completionGlow}
              compact
            />
          </div>

          <p className="mt-5 font-display text-xl not-italic leading-snug text-ink md:text-2xl">
            {activeStage.caption}
          </p>

          <p className="mt-6 border-t border-ink/14 pt-5 font-display text-xl not-italic leading-snug text-ink md:mt-8 md:pt-6 md:text-3xl">
            {onePlateCopy.closingLine}
          </p>
        </div>
      </section>
    );
  }

  /* Desktop (>= 1024px, motion allowed): 5-col narrative + 7-col scroll-driven filling plate animation */
  return (
    <section
      id="behind-every-plate"
      ref={ref}
      data-header-theme="light"
      data-testid="one-plate-section"
      data-active-stage={activeStage.number}
      className="relative border-t border-ink/10 bg-linen text-ink"
      style={{ height: "320svh" }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden pb-6 pt-24">
        <div className="editorial-grid grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: 5 columns — editorial framing + 6-stage interactive rail */}
          <div className="lg:col-span-5">
            <p className="eyebrow text-antique-gold">{onePlateCopy.eyebrow}</p>
            <h2 className="menu-plate-title mt-3 not-italic text-ink">
              {onePlateCopy.headline}
            </h2>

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

          {/* RIGHT: 7 columns — scroll-driven overhead Royal Thali filling choreography */}
          <div className="lg:col-span-7">
            <ScrollFillingPlateStage
              progress={effectiveProgress}
              activeStageIndex={timelineState.activeStageIndex}
              completionGlow={timelineState.completionGlow}
            />

            <div className="mx-auto mt-4 max-w-[520px] border-t border-ink/14 pt-3.5">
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
