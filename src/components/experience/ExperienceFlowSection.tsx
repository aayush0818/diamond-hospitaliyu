import { useEffect, useRef, useState } from "react";
import { MaskedEditorialLines } from "@/components/framer-motion-primitives";
import { MobileStickyStack } from "@/components/mobile-scroll-choreography";
import {
  clampFlowProgress,
  computeSteppedSerpentineFraction,
  EXPERIENCE_FLOW_SERPENTINE_PATH,
  EXPERIENCE_FLOW_SERPENTINE_VIEWBOX,
  experienceFlowIntro,
  experienceFlowStages,
  getSerpentineFlowState,
} from "@/lib/experience-data";
import { experienceMedia } from "@/lib/experience-media";

const DESKTOP_STAGE_FRACTIONS = experienceFlowStages.map((s) => s.pathFraction);

export function ExperienceFlowSection() {
  const [desktopState, setDesktopState] = useState<{
    reachedCount: number;
    activeIndex: number;
    dwellingIndex: number | null;
    completed: boolean;
  }>({
    reachedCount: 1,
    activeIndex: 0,
    dwellingIndex: 0,
    completed: false,
  });

  const desktopCanvasRef = useRef<HTMLDivElement>(null);
  const desktopActivePathRef = useRef<SVGPathElement>(null);
  const desktopMarkerRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 1024px)");

    let cancelled = false;
    let cleanup = () => {};
    let resizeTimer = 0;

    const placeMarkerAtFraction = (
      path: SVGPathElement,
      marker: SVGGElement,
      totalLen: number,
      fraction: number,
    ) => {
      const clamped = clampFlowProgress(fraction);
      path.style.strokeDashoffset = `${((1 - clamped) * totalLen).toFixed(2)}`;
      const pt = path.getPointAtLength(clamped * totalLen);
      marker.setAttribute("transform", `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`);
    };

    const setup = async () => {
      if (!mqDesktop.matches) return;

      if (mqReduced.matches) {
        const pathEl = desktopActivePathRef.current;
        const markerEl = desktopMarkerRef.current;
        if (pathEl && markerEl) {
          const len = pathEl.getTotalLength();
          if (len > 0) {
            pathEl.style.strokeDasharray = `${len}`;
            placeMarkerAtFraction(pathEl, markerEl, len, 1);
          }
        }
        setDesktopState({
          reachedCount: experienceFlowStages.length,
          activeIndex: experienceFlowStages.length - 1,
          dwellingIndex: null,
          completed: true,
        });
        return;
      }

      const [gsapMod, triggerMod] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      const { gsap } = gsapMod;
      const { ScrollTrigger } = triggerMod;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        /* ── DESKTOP COMPACT STEPPED SERPENTINE (>= 1024px) ─────────────── */
        if (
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
            placeMarkerAtFraction(path, marker, totalLen, 0);

            const proxy = { raw: 0 };
            gsap.to(proxy, {
              raw: 1,
              ease: "none",
              scrollTrigger: {
                trigger: canvas,
                start: "top 68%",
                end: "bottom 58%",
                scrub: 0.9,
                invalidateOnRefresh: true,
              },
              onUpdate: () => {
                const stepped = computeSteppedSerpentineFraction(
                  proxy.raw,
                  DESKTOP_STAGE_FRACTIONS,
                );
                placeMarkerAtFraction(path, marker, totalLen, stepped.pathFraction);
                canvas.dataset["serpentineProgress"] = stepped.pathFraction.toFixed(4);
                const next = getSerpentineFlowState(stepped.pathFraction);
                setDesktopState((prev) =>
                  prev.reachedCount === next.reachedCount &&
                  prev.activeIndex === next.activeIndex &&
                  prev.dwellingIndex === stepped.dwellingIndex &&
                  prev.completed === next.completed
                    ? prev
                    : { ...next, dwellingIndex: stepped.dwellingIndex },
                );
              },
            });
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

  return (
    <section
      id="flow-of-the-event"
      aria-labelledby="flow-heading"
      data-header-theme="light"
      className="scroll-mt-24 overflow-x-clip border-t border-ink/10 bg-linen py-14 text-ink md:py-28"
    >
      {/* Introductory Row */}
      <div className="editorial-grid pb-7 md:pb-16">
        <div className="grid items-end gap-4 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold/65" />
              <span>{experienceFlowIntro.eyebrow}</span>
            </p>
            <MaskedEditorialLines
              as="h2"
              id="flow-heading"
              lines={experienceFlowIntro.headlineLines}
              className="t-h2 mt-3.5 text-balance text-ink"
            />
          </div>

          <div className="hidden md:block lg:col-span-4 lg:col-start-8">
            <p className="t-body text-ink/72">{experienceFlowIntro.supportingCopy}</p>
          </div>
        </div>
      </div>

      {/* DESKTOP COMPACT STEPPED SERPENTINE ROUTE (>= 1024px)
          1360x1140 balanced proportions with travel-and-dwell pauses at every checkpoint */}
      <div className="editorial-grid mt-6 hidden lg:block">
        <div
          ref={desktopCanvasRef}
          data-serpentine-flow=""
          data-serpentine-progress="0.0000"
          data-active-stage={String(desktopState.activeIndex + 1).padStart(2, "0")}
          className="relative mx-auto aspect-[1360/1140] w-full max-w-[1280px]"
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
              d="M 656 238 L 666 245 L 656 252"
              fill="none"
              stroke="#C1984C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={desktopState.reachedCount >= 2 ? 0.8 : 0.35}
            />
            <path
              d="M 674 573 L 664 580 L 674 587"
              fill="none"
              stroke="#C1984C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={desktopState.reachedCount >= 4 ? 0.8 : 0.35}
            />
            <path
              d="M 656 908 L 666 915 L 656 922"
              fill="none"
              stroke="#C1984C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={desktopState.reachedCount >= 6 ? 0.8 : 0.35}
            />

            {/* Six Milestone Nodes & Vertical Stems */}
            {experienceFlowStages.map((stage, idx) => {
              const isReached = idx < desktopState.reachedCount;
              const isActive = idx === desktopState.activeIndex && !desktopState.completed;
              const isDwelling = desktopState.dwellingIndex === idx;
              const connectorEndY =
                stage.placement === "above" ? stage.nodeY - 22 : stage.nodeY + 22;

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
                  {isDwelling ? (
                    <circle
                      cx={stage.nodeX}
                      cy={stage.nodeY}
                      r={20}
                      fill="rgba(193, 152, 76, 0.2)"
                      className="transition-all duration-300"
                    />
                  ) : null}
                  <circle
                    cx={stage.nodeX}
                    cy={stage.nodeY}
                    r={isDwelling ? 11.5 : isActive ? 9.5 : isReached ? 7 : 5.5}
                    fill={isActive || isDwelling ? "#C1984C" : isReached ? "#9E7832" : "#F4F0E8"}
                    stroke={isActive || isDwelling ? "#FAF8F3" : isReached ? "#9E7832" : "#B9A789"}
                    strokeWidth={isActive || isDwelling ? 2.6 : 1.8}
                    className="transition-all duration-300"
                  />
                </g>
              );
            })}

            {/* Glowing Ochre Travelling Marker */}
            <g ref={desktopMarkerRef} data-serpentine-marker="" transform="translate(68, 245)">
              <circle
                r={desktopState.dwellingIndex !== null ? "21" : "15"}
                fill={
                  desktopState.dwellingIndex !== null
                    ? "rgba(193, 152, 76, 0.34)"
                    : "rgba(193, 152, 76, 0.24)"
                }
              />
              <circle r="7.5" fill="#C1984C" stroke="#FAF8F3" strokeWidth="2.4" />
            </g>
          </svg>

          {/* Six Compact, Crisp Stage Checkpoints */}
          <ol className="pointer-events-none absolute inset-0 m-0 list-none p-0">
            {experienceFlowStages.map((stage, idx) => {
              const media = experienceMedia[stage.imageKey];
              const isReached = idx < desktopState.reachedCount;
              const isActive = idx === desktopState.activeIndex && !desktopState.completed;
              const isDwelling = desktopState.dwellingIndex === idx;
              const isLeftColumn = stage.nodeX < 680;
              const topPct = (stage.nodeY / EXPERIENCE_FLOW_SERPENTINE_VIEWBOX.height) * 100;

              const positionStyle = isLeftColumn
                ? stage.placement === "above"
                  ? {
                      left: "7.5%",
                      bottom: `calc(${(100 - topPct).toFixed(3)}% + 24px)`,
                    }
                  : {
                      left: "7.5%",
                      top: `calc(${topPct.toFixed(3)}% + 24px)`,
                    }
                : stage.placement === "above"
                  ? {
                      right: "7.5%",
                      bottom: `calc(${(100 - topPct).toFixed(3)}% + 24px)`,
                    }
                  : {
                      right: "7.5%",
                      top: `calc(${topPct.toFixed(3)}% + 24px)`,
                    };

              return (
                <li
                  key={stage.id}
                  data-flow-checkpoint={stage.number}
                  data-checkpoint-state={
                    desktopState.completed
                      ? "completed"
                      : isDwelling
                        ? "dwelling"
                        : isActive
                          ? "active"
                          : isReached
                            ? "passed"
                            : "upcoming"
                  }
                  style={positionStyle}
                  className={`pointer-events-auto absolute w-[41.5%] transition-[opacity,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                    desktopState.completed || isActive || isDwelling
                      ? "translate-y-0 opacity-100"
                      : isReached
                        ? "translate-y-0 opacity-85"
                        : "translate-y-2 opacity-50"
                  }`}
                >
                  <div className="grid grid-cols-[164px_minmax(0,1fr)] items-center gap-4 xl:grid-cols-[202px_minmax(0,1fr)] xl:gap-5">
                    <div
                      className={`relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-ink transition-shadow duration-500 ${
                        isDwelling ? "ring-1 ring-gold/70 ring-offset-2 ring-offset-linen" : ""
                      }`}
                    >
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

                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`font-display text-[28px] leading-none tracking-[-0.02em] tabular-nums transition-colors duration-300 xl:text-[34px] ${
                            isActive || isDwelling || desktopState.completed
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

                      <h3 className="font-display mt-1.5 text-[18px] font-medium leading-[1.18] text-ink xl:text-[21px]">
                        {stage.headline}
                      </h3>

                      <p className="mt-1.5 text-[13.5px] leading-[1.52] text-ink/70 xl:text-[14px]">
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

      {/* MOBILE & TABLET (< 1024px): Sticky Overlapping 6-Stage Journey Cards */}
      <div data-mobile-flow="" className="editorial-grid lg:hidden">
        <MobileStickyStack
          items={experienceFlowStages}
          getKey={(stage) => stage.id}
          baseTop={80}
          offsetStep={10}
          cardGapClassName="mb-6"
          tone="light"
          showProgressBar
          renderCard={(stage) => {
            const media = experienceMedia[stage.imageKey];
            return (
              <article
                data-mobile-checkpoint={stage.number}
                className="overflow-hidden border border-ink/14 bg-ivory shadow-[0_14px_34px_-16px_rgba(24,27,22,0.28)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`editorial-photo h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/85 to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-baseline justify-between text-ivory">
                    <span className="eyebrow text-gold">{stage.label}</span>
                    <span className="t-num font-display text-lg leading-none text-ivory">
                      {stage.number}
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-[20px] font-medium leading-[1.2] text-ink">
                    {stage.headline}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.58] text-ink/72">{stage.copy}</p>
                </div>
              </article>
            );
          }}
        />
      </div>

      {/* Restrained Closing Line */}
      <div className="editorial-grid pt-8 md:pt-16">
        <div className="border-t border-ink/10 pt-5 md:pt-6">
          <p className="font-display !italic text-[21px] font-normal leading-[1.25] tracking-[-0.01em] text-ink md:text-[28px]">
            {experienceFlowIntro.closingLine}
          </p>
        </div>
      </div>
    </section>
  );
}
