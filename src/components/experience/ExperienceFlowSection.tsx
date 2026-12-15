import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";
import { Heading } from "@/components/internal";
import {
  clampFlowProgress,
  EXPERIENCE_FLOW_MOBILE_PATH,
  EXPERIENCE_FLOW_MOBILE_VIEWBOX,
  EXPERIENCE_FLOW_SERPENTINE_PATH,
  EXPERIENCE_FLOW_SERPENTINE_VIEWBOX,
  experienceFlowIntro,
  experienceFlowStages,
  getSerpentineFlowState,
} from "@/lib/experience-data";
import { experienceMedia } from "@/lib/experience-media";

/** Six evenly spaced milestone points along the mobile curved S-wave SVG path. */
const MOBILE_WAVE_NODES: readonly { x: number; y: number }[] = [
  { x: 24, y: 38 },
  { x: 86, y: 35 },
  { x: 152, y: 38 },
  { x: 216, y: 35 },
  { x: 280, y: 38 },
  { x: 336, y: 38 },
];

export function ExperienceFlowSection() {
  const prefersReducedMotion = useReducedMotion();
  const [flowState, setFlowState] = useState({
    reachedCount: 1,
    activeIndex: 0,
    completed: false,
  });
  const [mobileStageIndex, setMobileStageIndex] = useState(0);
  const [mobileDirection, setMobileDirection] = useState<1 | -1>(1);

  const desktopCanvasRef = useRef<HTMLDivElement>(null);
  const desktopActivePathRef = useRef<SVGPathElement>(null);
  const desktopMarkerRef = useRef<SVGGElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const selectMobileStage = (nextIndex: number) => {
    const bounded = Math.max(0, Math.min(experienceFlowStages.length - 1, nextIndex));
    if (bounded === mobileStageIndex) return;
    setMobileDirection(bounded > mobileStageIndex ? 1 : -1);
    setMobileStageIndex(bounded);
  };

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 1024px)");

    let cancelled = false;
    let cleanup = () => {};
    let resizeTimer = 0;

    const setup = async () => {
      if (mqReduced.matches) {
        const path = desktopActivePathRef.current;
        if (path) {
          const len = path.getTotalLength();
          path.style.strokeDasharray = `${len}`;
          path.style.strokeDashoffset = "0";
        }
        setFlowState({
          reachedCount: experienceFlowStages.length,
          activeIndex: experienceFlowStages.length - 1,
          completed: true,
        });
        return;
      }

      if (!mqDesktop.matches) return;

      const [gsapMod, triggerMod, motionPathMod] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/MotionPathPlugin"),
      ]);
      if (cancelled) return;

      const { gsap } = gsapMod;
      const { ScrollTrigger } = triggerMod;
      const MotionPathPlugin = motionPathMod.MotionPathPlugin ?? motionPathMod.default;
      gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

      const ctx = gsap.context(() => {
        if (
          mqDesktop.matches &&
          desktopCanvasRef.current &&
          desktopActivePathRef.current &&
          desktopMarkerRef.current
        ) {
          const path = desktopActivePathRef.current;
          const marker = desktopMarkerRef.current;
          const canvas = desktopCanvasRef.current;
          const totalLen = path.getTotalLength();

          if (totalLen > 0) {
            path.style.strokeDasharray = `${totalLen}`;
            path.style.strokeDashoffset = `${totalLen}`;

            const strokeProxy = { offset: totalLen };
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: canvas,
                start: "top 68%",
                end: "bottom 58%",
                scrub: 1.15,
                invalidateOnRefresh: true,
              },
              onUpdate: () => {
                const progress = clampFlowProgress(tl.progress());
                canvas.dataset["serpentineProgress"] = progress.toFixed(4);
                const next = getSerpentineFlowState(progress);
                setFlowState((prev) =>
                  prev.reachedCount === next.reachedCount &&
                  prev.activeIndex === next.activeIndex &&
                  prev.completed === next.completed
                    ? prev
                    : next,
                );
              },
            });

            tl.to(
              strokeProxy,
              {
                offset: 0,
                duration: 1,
                ease: "none",
                onUpdate: () => {
                  path.style.strokeDashoffset = `${strokeProxy.offset.toFixed(2)}`;
                },
              },
              0,
            );

            tl.to(
              marker,
              {
                duration: 1,
                ease: "none",
                motionPath: {
                  path,
                  align: path,
                  alignOrigin: [0.5, 0.5],
                },
              },
              0,
            );
          }
        }
      });

      if (document.fonts?.ready) {
        void document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }

      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          if (!cancelled) ScrollTrigger.refresh();
        }, 160);
      };
      window.addEventListener("resize", onResize, { passive: true });

      cleanup = () => {
        window.removeEventListener("resize", onResize);
        window.clearTimeout(resizeTimer);
        ctx.revert();
      };
    };

    void setup();

    const onBreakpoint = () => {
      cleanup();
      void setup();
    };
    mqDesktop.addEventListener("change", onBreakpoint);
    mqReduced.addEventListener("change", onBreakpoint);

    return () => {
      cancelled = true;
      mqDesktop.removeEventListener("change", onBreakpoint);
      mqReduced.removeEventListener("change", onBreakpoint);
      cleanup();
    };
  }, []);

  const activeMobileStage = experienceFlowStages[mobileStageIndex] ?? experienceFlowStages[0]!;
  const activeMobileMedia = experienceMedia[activeMobileStage.imageKey];
  const activeWavePoint = MOBILE_WAVE_NODES[mobileStageIndex] ?? MOBILE_WAVE_NODES[0]!;
  const mobileWaveFraction = mobileStageIndex / Math.max(1, experienceFlowStages.length - 1);

  return (
    <section
      id="flow-of-the-event"
      aria-labelledby="flow-heading"
      data-header-theme="light"
      className="scroll-mt-24 border-t border-ink/10 bg-linen py-24 text-ink md:py-32"
    >
      {/* Introductory Row */}
      <div className="editorial-grid pb-14 md:pb-20">
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold/65" />
              <span>{experienceFlowIntro.eyebrow}</span>
            </p>
            <div id="flow-heading" className="mt-4 text-ink">
              <Heading lines={[...experienceFlowIntro.headlineLines]} />
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-8">
            <p className="t-body text-ink/72">
              {experienceFlowIntro.supportingCopy}
            </p>
          </div>
        </div>
      </div>

      {/* DESKTOP THREE-ROW CONTINUOUS SERPENTINE ROUTE (>= 1024px)
          Spacious 1360x1500 aspect with larger photography, larger headings,
          and buttery scrub: 1.15 scroll choreography */}
      <div className="editorial-grid hidden lg:block">
        <div
          ref={desktopCanvasRef}
          data-serpentine-flow=""
          data-serpentine-progress="0.0000"
          data-active-stage={String(flowState.activeIndex + 1).padStart(2, "0")}
          className="relative mx-auto aspect-[1360/1500] w-full max-w-[1360px]"
        >
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${EXPERIENCE_FLOW_SERPENTINE_VIEWBOX.width} ${EXPERIENCE_FLOW_SERPENTINE_VIEWBOX.height}`}
            preserveAspectRatio="xMidYMid meet"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {/* Inactive Linen Serpentine Track */}
            <path
              d={EXPERIENCE_FLOW_SERPENTINE_PATH}
              fill="none"
              stroke="#D9C8AC"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Active Scroll-Drawn Bright Ochre Serpentine Route */}
            <path
              ref={desktopActivePathRef}
              data-serpentine-active-path=""
              d={EXPERIENCE_FLOW_SERPENTINE_PATH}
              fill="none"
              stroke="#C1984C"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Subtle Directional Chevrons Along Each Row */}
            <path
              d="M 656 253 L 666 260 L 656 267"
              fill="none"
              stroke="#C1984C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={flowState.reachedCount >= 2 ? 0.78 : 0.35}
            />
            <path
              d="M 674 743 L 664 750 L 674 757"
              fill="none"
              stroke="#C1984C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={flowState.reachedCount >= 4 ? 0.78 : 0.35}
            />
            <path
              d="M 656 1233 L 666 1240 L 656 1247"
              fill="none"
              stroke="#C1984C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={flowState.reachedCount >= 6 ? 0.78 : 0.35}
            />

            {/* Six Milestone Nodes & Vertical Stems */}
            {experienceFlowStages.map((stage, idx) => {
              const isReached = idx < flowState.reachedCount;
              const isActive = idx === flowState.activeIndex && !flowState.completed;
              const connectorEndY =
                stage.placement === "above" ? stage.nodeY - 30 : stage.nodeY + 30;

              return (
                <g key={stage.id}>
                  <line
                    x1={stage.nodeX}
                    y1={stage.nodeY}
                    x2={stage.nodeX}
                    y2={connectorEndY}
                    stroke={isReached ? "#9E7832" : "#D9C8AC"}
                    strokeWidth="1.5"
                    opacity={isReached ? 0.85 : 0.55}
                  />
                  <circle
                    cx={stage.nodeX}
                    cy={stage.nodeY}
                    r={isActive ? 11 : isReached ? 7.5 : 5.5}
                    fill={isActive ? "#C1984C" : isReached ? "#9E7832" : "#F4F0E8"}
                    stroke={isActive ? "#FAF8F3" : isReached ? "#9E7832" : "#B9A789"}
                    strokeWidth={isActive ? 2.8 : 1.8}
                    className="transition-all duration-500"
                  />
                </g>
              );
            })}

            {/* Glowing Ochre Travelling Marker */}
            <g ref={desktopMarkerRef} data-serpentine-marker="" transform="translate(68, 260)">
              <circle r="17" fill="rgba(193, 152, 76, 0.28)" />
              <circle r="7.5" fill="#C1984C" stroke="#FAF8F3" strokeWidth="2.4" />
            </g>
          </svg>

          {/* Six Generously Proportioned Stage Checkpoints */}
          <ol className="pointer-events-none absolute inset-0 m-0 list-none p-0">
            {experienceFlowStages.map((stage, idx) => {
              const media = experienceMedia[stage.imageKey];
              const isReached = idx < flowState.reachedCount;
              const isActive = idx === flowState.activeIndex && !flowState.completed;
              const isLeftColumn = stage.nodeX < 680;
              const topPct = (stage.nodeY / EXPERIENCE_FLOW_SERPENTINE_VIEWBOX.height) * 100;

              const positionStyle = isLeftColumn
                ? stage.placement === "above"
                  ? {
                      left: "8.5%",
                      bottom: `calc(${(100 - topPct).toFixed(3)}% + 30px)`,
                    }
                  : {
                      left: "8.5%",
                      top: `calc(${topPct.toFixed(3)}% + 30px)`,
                    }
                : stage.placement === "above"
                  ? {
                      right: "8.5%",
                      bottom: `calc(${(100 - topPct).toFixed(3)}% + 30px)`,
                    }
                  : {
                      right: "8.5%",
                      top: `calc(${topPct.toFixed(3)}% + 30px)`,
                    };

              return (
                <li
                  key={stage.id}
                  data-flow-checkpoint={stage.number}
                  data-checkpoint-state={
                    flowState.completed
                      ? "completed"
                      : isActive
                        ? "active"
                        : isReached
                          ? "passed"
                          : "upcoming"
                  }
                  style={positionStyle}
                  className={`pointer-events-auto absolute w-[41.5%] transition-[opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                    flowState.completed
                      ? "translate-y-0 opacity-100"
                      : isActive
                        ? "translate-y-0 opacity-100"
                        : isReached
                          ? "translate-y-0 opacity-85"
                          : "translate-y-2 opacity-55"
                  }`}
                >
                  <div className="grid grid-cols-[196px_minmax(0,1fr)] items-center gap-5 xl:grid-cols-[248px_minmax(0,1fr)] xl:gap-6">
                    {/* Larger 16:10 Checkpoint Photograph */}
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-ink">
                      <img
                        src={media.src}
                        alt={media.alt}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        style={{
                          filter: isReached ? undefined : "saturate(0.42) brightness(0.92)",
                          transform: isReached ? "scale(1)" : "scale(1.04)",
                        }}
                        className={`editorial-photo h-full w-full object-cover transition-all duration-700 ease-out ${media.objectPosition ?? "object-center"}`}
                      />
                    </div>

                    {/* Crisp, Larger Editorial Typography */}
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-display text-[32px] leading-none tracking-[-0.02em] tabular-nums transition-colors duration-300 xl:text-[38px] ${
                            isActive || flowState.completed
                              ? "text-gold"
                              : isReached
                                ? "text-antique-gold"
                                : "text-ink/40"
                          }`}
                        >
                          {stage.number}
                        </span>
                        <span className="eyebrow text-ink/60">{stage.label}</span>
                      </div>

                      <h3 className="font-display mt-2 text-[20px] font-medium leading-[1.18] text-ink xl:text-[23px]">
                        {stage.headline}
                      </h3>

                      <p className="mt-2 text-[14px] leading-[1.58] text-ink/70 xl:text-[14.5px]">
                        {stage.copy}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* MOBILE & TABLET NON-LINEAR INTERACTIVE STAGE DECK (< 1024px)
          Distinct from the House vertical timeline: curved S-wave route progress +
          tappable 6-stage orbital rail + swipeable Framer Motion photo stage card */}
      <div className="editorial-grid lg:hidden" data-mobile-flow="">
        {/* Curved S-Wave Mini-Map with Interactive Stage Nodes */}
        <div className="mb-6">
          <div className="relative mx-auto max-w-md">
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${EXPERIENCE_FLOW_MOBILE_VIEWBOX.width} ${EXPERIENCE_FLOW_MOBILE_VIEWBOX.height}`}
              className="h-14 w-full overflow-visible"
            >
              <path
                d={EXPERIENCE_FLOW_MOBILE_PATH}
                fill="none"
                stroke="#D9C8AC"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <motion.path
                d={EXPERIENCE_FLOW_MOBILE_PATH}
                fill="none"
                stroke="#C1984C"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: Math.max(0.06, mobileWaveFraction) }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: LUXURY_EASE }}
              />
              {MOBILE_WAVE_NODES.map((pt, idx) => {
                const isReached = idx <= mobileStageIndex;
                const isCurrent = idx === mobileStageIndex;
                return (
                  <circle
                    key={experienceFlowStages[idx]!.id}
                    cx={pt.x}
                    cy={pt.y}
                    r={isCurrent ? 6.5 : 4.5}
                    fill={isReached ? "#C1984C" : "#F4F0E8"}
                    stroke={isCurrent ? "#161915" : isReached ? "#9E7832" : "#B9A789"}
                    strokeWidth={isCurrent ? 2 : 1.5}
                  />
                );
              })}
              <motion.circle
                cx={activeWavePoint.x}
                cy={activeWavePoint.y}
                r={12}
                fill="rgba(193, 152, 76, 0.24)"
                initial={false}
                animate={{ cx: activeWavePoint.x, cy: activeWavePoint.y }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: LUXURY_EASE }}
              />
            </svg>
          </div>

          {/* 6-Stage Quick-Select Segmented Strip */}
          <div
            role="tablist"
            aria-label="Six stages of an event"
            className="mt-2 grid grid-cols-6 gap-1.5 border-b border-[#252A23]/12 pb-3"
          >
            {experienceFlowStages.map((stage, idx) => {
              const isSelected = idx === mobileStageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Stage ${stage.number}: ${stage.label}`}
                  onClick={() => selectMobileStage(idx)}
                  className={`relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-sm px-1 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C] ${
                    isSelected ? "text-[#FAF8F3]" : "text-[#4A5046] hover:text-[#161915]"
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="mobile-flow-active-stage"
                      transition={{ duration: 0.36, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-sm bg-[#161915]"
                    />
                  ) : null}
                  <span className="t-num relative z-10 font-display text-base leading-none">
                    {stage.number}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Swipeable Active Stage Showcase Card */}
        <div
          onTouchStart={(event) => {
            touchStartXRef.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const start = touchStartXRef.current;
            const end = event.changedTouches[0]?.clientX;
            if (start !== null && end !== undefined && Math.abs(end - start) > 45) {
              selectMobileStage(mobileStageIndex + (end < start ? 1 : -1));
            }
            touchStartXRef.current = null;
          }}
          className="overflow-hidden border border-[#252A23]/12 bg-[#FAF8F3]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeMobileStage.id}
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: mobileDirection * 28 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: mobileDirection * -28 }
              }
              transition={{ duration: 0.36, ease: LUXURY_EASE }}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161915]">
                <img
                  src={activeMobileMedia.src}
                  alt={activeMobileMedia.alt}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${activeMobileMedia.objectPosition ?? "object-center"}`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#161915]/75 to-transparent"
                />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-baseline justify-between text-[#FAF8F3]">
                  <span className="eyebrow text-[#C1984C]">{activeMobileStage.label}</span>
                  <span className="t-num text-xs text-[#FAF8F3]/80">
                    {activeMobileStage.number} / 06
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="font-display text-[22px] font-medium leading-[1.2] text-[#161915]">
                  {activeMobileStage.headline}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.64] text-[#4A5046]">
                  {activeMobileStage.copy}
                </p>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Tactile Prev / Next Controls */}
          <div className="flex items-center justify-between border-t border-[#252A23]/10 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={() => selectMobileStage(mobileStageIndex - 1)}
              disabled={mobileStageIndex === 0}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-2 text-xs font-medium uppercase tracking-[0.14em] text-[#252A23] transition-colors hover:text-[#9E7832] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft className="size-4 text-[#9E7832]" />
              <span>Previous</span>
            </button>

            <span className="text-[11px] uppercase tracking-[0.16em] text-[#4A5046]">
              Swipe or tap stage
            </span>

            <button
              type="button"
              onClick={() => selectMobileStage(mobileStageIndex + 1)}
              disabled={mobileStageIndex === experienceFlowStages.length - 1}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-2 text-xs font-medium uppercase tracking-[0.14em] text-[#252A23] transition-colors hover:text-[#9E7832] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <span>Next</span>
              <ArrowRight className="size-4 text-[#9E7832]" />
            </button>
          </div>
        </div>
      </div>

      {/* Restrained Closing Line */}
      <div className="editorial-grid pt-14 md:pt-20">
        <div className="border-t border-ink/14 pt-6">
          <p className="font-display text-[24px] font-normal leading-[1.25] tracking-[-0.01em] text-ink md:text-[28px]">
            {experienceFlowIntro.closingLine}
          </p>
        </div>
      </div>
    </section>
  );
}
