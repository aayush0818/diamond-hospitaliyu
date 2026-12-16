import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  EditorialDisclosure,
  SegmentedChapterSelect,
  type EditorialTabItem,
} from "@/components/editorial-controls";
import { LUXURY_EASE, MaskedEditorialLines } from "@/components/framer-motion-primitives";
import {
  clampFlowProgress,
  computeSteppedSerpentineFraction,
  EXPERIENCE_FLOW_SERPENTINE_PATH,
  EXPERIENCE_FLOW_SERPENTINE_VIEWBOX,
  experienceFlowIntro,
  experienceFlowStages,
  getDifferentiatorsForStage,
  getSerpentineFlowState,
} from "@/lib/experience-data";
import { experienceMedia } from "@/lib/experience-media";
import { useClientReducedMotion } from "@/lib/use-hydrated";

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

  const [manualDesktopIndex, setManualDesktopIndex] = useState<number | null>(null);
  const [mobileStageIndex, setMobileStageIndex] = useState(0);
  const prefersReducedMotion = useClientReducedMotion();

  const desktopCanvasRef = useRef<HTMLDivElement>(null);
  const desktopActivePathRef = useRef<SVGPathElement>(null);
  const desktopMarkerRef = useRef<SVGGElement>(null);

  const flowTabs = useMemo<EditorialTabItem[]>(
    () =>
      experienceFlowStages.map((stage) => ({
        id: stage.id,
        prefix: stage.number,
        label: stage.label.replace(/^THE /, ""),
      })),
    [],
  );

  const effectiveDesktopIndex = manualDesktopIndex ?? desktopState.activeIndex;
  const activeDesktopStage =
    experienceFlowStages[effectiveDesktopIndex] ?? experienceFlowStages[0]!;
  const activeDesktopStrengths = useMemo(
    () => getDifferentiatorsForStage(activeDesktopStage.id),
    [activeDesktopStage.id],
  );

  const activeMobileStage = experienceFlowStages[mobileStageIndex] ?? experienceFlowStages[0]!;
  const activeMobileMedia = experienceMedia[activeMobileStage.imageKey];
  const activeMobileStrengths = useMemo(
    () => getDifferentiatorsForStage(activeMobileStage.id),
    [activeMobileStage.id],
  );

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
        if (desktopCanvasRef.current && desktopActivePathRef.current && desktopMarkerRef.current) {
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
      className="scroll-mt-24 overflow-x-clip border-t border-ink/10 bg-linen py-14 text-ink md:py-24"
    >
      {/* Introductory Row */}
      <div className="editorial-grid pb-7 md:pb-14">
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

          <div className="hidden md:block lg:col-span-5 lg:col-start-8">
            <p className="t-body text-ink/72">{experienceFlowIntro.supportingCopy}</p>
            <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-antique-gold">
              Seven core Diamond strengths integrated across each stage below
            </p>
          </div>
        </div>
      </div>

      {/* DESKTOP COMPACT STEPPED SERPENTINE ROUTE (>= 1024px) */}
      <div className="editorial-grid mt-6 hidden lg:block">
        <div
          ref={desktopCanvasRef}
          data-serpentine-flow=""
          data-serpentine-progress="0.0000"
          data-active-stage={activeDesktopStage.number}
          className="relative mx-auto aspect-[1360/1140] w-full max-w-[1280px]"
        >
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${EXPERIENCE_FLOW_SERPENTINE_VIEWBOX.width} ${EXPERIENCE_FLOW_SERPENTINE_VIEWBOX.height}`}
            preserveAspectRatio="xMidYMid meet"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <path
              d={EXPERIENCE_FLOW_SERPENTINE_PATH}
              fill="none"
              stroke="#D9C8AC"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            <path
              ref={desktopActivePathRef}
              data-serpentine-active-path=""
              d={EXPERIENCE_FLOW_SERPENTINE_PATH}
              fill="none"
              stroke="#C1984C"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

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

            {experienceFlowStages.map((stage, idx) => {
              const isReached = idx < desktopState.reachedCount;
              const isActive = idx === effectiveDesktopIndex && !desktopState.completed;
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
                  {isDwelling || isActive ? (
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
                    r={isDwelling || isActive ? 11 : isReached ? 7 : 5.5}
                    fill={isActive || isDwelling ? "#C1984C" : isReached ? "#9E7832" : "#F4F0E8"}
                    stroke={isActive || isDwelling ? "#FAF8F3" : isReached ? "#9E7832" : "#B9A789"}
                    strokeWidth={isActive || isDwelling ? 2.6 : 1.8}
                    className="transition-all duration-300"
                  />
                </g>
              );
            })}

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

          <ol className="pointer-events-none absolute inset-0 m-0 list-none p-0">
            {experienceFlowStages.map((stage, idx) => {
              const media = experienceMedia[stage.imageKey];
              const isReached = idx < desktopState.reachedCount;
              const isActive = idx === effectiveDesktopIndex;
              const isDwelling = desktopState.dwellingIndex === idx;
              const isLeftColumn = stage.nodeX < 680;
              const topPct = (stage.nodeY / EXPERIENCE_FLOW_SERPENTINE_VIEWBOX.height) * 100;
              const stageDiffs = getDifferentiatorsForStage(stage.id);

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
                    desktopState.completed && manualDesktopIndex === null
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
                        : "translate-y-2 opacity-60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setManualDesktopIndex(idx)}
                    aria-pressed={isActive}
                    className="group grid w-full cursor-pointer grid-cols-[164px_minmax(0,1fr)] items-center gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold xl:grid-cols-[202px_minmax(0,1fr)] xl:gap-5"
                  >
                    <div
                      className={`relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-ink transition-shadow duration-500 ${
                        isActive || isDwelling
                          ? "ring-1 ring-gold/80 ring-offset-2 ring-offset-linen"
                          : ""
                      }`}
                    >
                      <img
                        src={media.src}
                        alt={media.alt}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        style={{
                          filter: isReached || isActive ? undefined : "saturate(0.45) brightness(0.92)",
                          transform: isReached || isActive ? "scale(1)" : "scale(1.04)",
                        }}
                        className={`editorial-photo h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] ${media.objectPosition ?? "object-center"}`}
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`font-display text-[28px] leading-none tracking-[-0.02em] tabular-nums transition-colors duration-300 xl:text-[34px] ${
                            isActive || isDwelling || desktopState.completed
                              ? "text-antique-gold"
                              : isReached
                                ? "text-antique-gold/80"
                                : "text-ink/40"
                          }`}
                        >
                          {stage.number}
                        </span>
                        <span className="eyebrow text-ink/60">{stage.label}</span>
                      </div>

                      <h3 className="font-display mt-1.5 text-[18px] font-medium leading-[1.18] text-ink transition-colors group-hover:text-antique-gold xl:text-[21px]">
                        {stage.headline}
                      </h3>

                      <p className="mt-1.5 text-[13.5px] leading-[1.5] text-ink/70 xl:text-[14px]">
                        {stage.copy}
                      </p>

                      <p className="mt-1.5 text-[10.5px] font-medium uppercase tracking-[0.14em] text-antique-gold">
                        Strength{" "}
                        {stageDiffs.map((d) => `${d.number} · ${d.label}`).join(" + ")}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Integrated Diamond Strengths Panel anchored beneath Serpentine (Zero redundant 7-block stack) */}
        <div
          data-testid="integrated-stage-strengths"
          className="mt-8 border border-ink/12 bg-ivory p-6 xl:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-4">
            <div>
              <p className="eyebrow text-antique-gold">
                02 / WHAT MAKES DIAMOND DIAMOND · STAGE {activeDesktopStage.number} ({activeDesktopStage.label})
              </p>
              <p className="mt-1 font-display text-xl text-ink">
                The difference in how {activeDesktopStage.label.toLowerCase()} comes together
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Select process stage strength">
              {experienceFlowStages.map((stage, idx) => {
                const isSelected = idx === effectiveDesktopIndex;
                return (
                  <button
                    key={`desk-stage-tab-${stage.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setManualDesktopIndex(idx)}
                    className={`min-h-[38px] cursor-pointer border px-3 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                      isSelected
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/15 text-ink/65 hover:border-antique-gold hover:text-ink"
                    }`}
                  >
                    <span className="t-num mr-1.5 text-gold">{stage.number}</span>
                    {stage.label.replace(/^THE /, "")}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={activeDesktopStage.id}
            initial={prefersReducedMotion ? false : { opacity: 0.45, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2, ease: LUXURY_EASE }}
            className={`mt-6 grid gap-6 ${
              activeDesktopStrengths.length > 1 ? "lg:grid-cols-2 lg:gap-8" : "lg:grid-cols-12 lg:items-center lg:gap-10"
            }`}
          >
              {activeDesktopStrengths.map((diff) => {
                const diffMedia = experienceMedia[diff.imageKey];
                const singleItem = activeDesktopStrengths.length === 1;
                return (
                  <article
                    key={diff.id}
                    data-integrated-strength={diff.id}
                    className={
                      singleItem
                        ? "grid items-center gap-8 lg:col-span-12 lg:grid-cols-12"
                        : "grid items-center gap-5 border border-ink/10 bg-linen/45 p-5 sm:grid-cols-[200px_minmax(0,1fr)]"
                    }
                  >
                    <div
                      className={`overflow-hidden bg-ink ${
                        singleItem ? "aspect-[16/10] lg:col-span-5" : "aspect-[4/3]"
                      }`}
                    >
                      <img
                        src={diffMedia.src}
                        alt={diffMedia.alt}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`editorial-photo h-full w-full object-cover ${diffMedia.objectPosition ?? "object-center"}`}
                      />
                    </div>

                    <div className={singleItem ? "lg:col-span-7" : ""}>
                      <p className="eyebrow text-antique-gold">
                        STRENGTH {diff.number} / 07 · {diff.label}
                      </p>
                      <h3 className="t-h3 mt-2 text-ink">{diff.headline}</h3>
                      <div className="mt-2.5 space-y-2.5">
                        {diff.paragraphs.map((p) => (
                          <p key={p} className="text-[14.5px] leading-[1.6] text-ink/74">
                            {p}
                          </p>
                        ))}
                      </div>
                      {diff.linkTo && diff.linkLabel ? (
                        <div className="mt-4">
                          <Link
                            to={diff.linkTo}
                            className="group inline-flex min-h-[40px] items-center gap-2 border-b border-ink pb-0.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                          >
                            <span>{diff.linkLabel}</span>
                            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          </Link>
                        </div>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </motion.div>
        </div>
      </div>

      {/* MOBILE & TABLET (< 1024px): Interactive 6-Stage Process Selector with Integrated Strengths */}
      <div data-mobile-flow="" className="editorial-grid lg:hidden">
        <SegmentedChapterSelect
          items={flowTabs}
          activeId={activeMobileStage.id}
          onSelect={(id) => {
            const idx = experienceFlowStages.findIndex((stage) => stage.id === id);
            if (idx >= 0) setMobileStageIndex(idx);
          }}
          ariaLabel="Six stages of continuous service"
          layoutId="experience-flow-tab"
          tone="light"
        />

        <div className="mt-4 overflow-hidden border border-ink/14 bg-ivory">
          <motion.article
            key={activeMobileStage.id}
            data-mobile-checkpoint={activeMobileStage.number}
            initial={prefersReducedMotion ? false : { opacity: 0.45, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2, ease: LUXURY_EASE }}
          >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                <img
                  src={activeMobileMedia.src}
                  alt={activeMobileMedia.alt}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`editorial-photo h-full w-full object-cover ${activeMobileMedia.objectPosition ?? "object-center"}`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/85 to-transparent"
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-baseline justify-between text-ivory">
                  <span className="eyebrow text-gold">{activeMobileStage.label}</span>
                  <span className="t-num font-display text-lg leading-none text-ivory">
                    {activeMobileStage.number} / 06
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-display text-[21px] font-medium leading-[1.2] text-ink">
                  {activeMobileStage.headline}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-ink/74">
                  {activeMobileStage.copy}
                </p>

                {/* Integrated stage differentiator note + expandable strength photo/detail */}
                {activeMobileStrengths.length > 0 ? (
                  <EditorialDisclosure
                    label={`Integrated strength: ${activeMobileStrengths.map((s) => `${s.number} ${s.label}`).join(" · ")}`}
                    openLabel="Hide integrated strength"
                    tone="light"
                    className="mt-4"
                    buttonClassName="w-full"
                  >
                    <div className="space-y-4">
                      {activeMobileStrengths.map((diff) => {
                        const diffMedia = experienceMedia[diff.imageKey];
                        return (
                          <div
                            key={`mob-diff-${diff.id}`}
                            data-integrated-strength={diff.id}
                            className="border border-ink/10 bg-linen/50 p-3.5"
                          >
                            <div className="aspect-[16/10] w-full overflow-hidden bg-ink">
                              <img
                                src={diffMedia.src}
                                alt={diffMedia.alt}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className={`editorial-photo h-full w-full object-cover ${diffMedia.objectPosition ?? "object-center"}`}
                              />
                            </div>
                            <p className="eyebrow mt-3 text-antique-gold">
                              STRENGTH {diff.number} / 07 · {diff.label}
                            </p>
                            <p className="font-display mt-1 text-[17px] leading-snug text-ink">
                              {diff.headline}
                            </p>
                            <p className="mt-1.5 text-[13.5px] leading-[1.55] text-ink/74">
                              {diff.paragraphs[0]}
                            </p>
                            {diff.linkTo && diff.linkLabel ? (
                              <Link
                                to={diff.linkTo}
                                className="mt-3 inline-flex min-h-[40px] items-center gap-2 border-b border-ink pb-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink"
                              >
                                <span>{diff.linkLabel}</span>
                                <ArrowRight className="size-3.5" aria-hidden="true" />
                              </Link>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  </EditorialDisclosure>
                ) : null}

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileStageIndex((prev) =>
                        prev <= 0 ? experienceFlowStages.length - 1 : prev - 1,
                      )
                    }
                    aria-label="Previous service stage"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ink/18 px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                  >
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  <span className="t-num text-[11px] uppercase tracking-[0.16em] text-antique-gold">
                    Stage {activeMobileStage.number} of 06
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setMobileStageIndex((prev) => (prev + 1) % experienceFlowStages.length)
                    }
                    aria-label="Next service stage"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ink/18 px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                  >
                    <span>Next</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
        </div>
      </div>

      {/* Restrained Closing Line */}
      <div className="editorial-grid pt-8 md:pt-14">
        <div className="border-t border-ink/10 pt-5 md:pt-6">
          <p className="font-display !italic text-[21px] font-normal leading-[1.25] tracking-[-0.01em] text-ink md:text-[28px]">
            {experienceFlowIntro.closingLine}
          </p>
        </div>
      </div>
    </section>
  );
}
