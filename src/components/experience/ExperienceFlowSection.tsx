import { useEffect, useRef, useState } from "react";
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

export function ExperienceFlowSection() {
  const [flowState, setFlowState] = useState({
    reachedCount: 1,
    activeIndex: 0,
    completed: false,
  });
  const [mobileProgress, setMobileProgress] = useState(0);
  const [mobileReachedCount, setMobileReachedCount] = useState(1);

  const desktopCanvasRef = useRef<HTMLDivElement>(null);
  const desktopActivePathRef = useRef<SVGPathElement>(null);
  const desktopMarkerRef = useRef<SVGGElement>(null);

  const mobileWrapRef = useRef<HTMLDivElement>(null);
  const mobileActivePathRef = useRef<SVGPathElement>(null);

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
        setMobileProgress(1);
        setMobileReachedCount(experienceFlowStages.length);
        return;
      }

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
        // DESKTOP THREE-ROW SERPENTINE ROUTE (GSAP MotionPathPlugin + ScrollTrigger)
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
                start: "top 72%",
                end: "bottom 72%",
                scrub: 0.65,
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

        // MOBILE & TABLET VERTICAL ANIMATED ROUTE (< 1024px)
        if (!mqDesktop.matches && mobileWrapRef.current && mobileActivePathRef.current) {
          const mPath = mobileActivePathRef.current;
          const mWrap = mobileWrapRef.current;
          const mLen = mPath.getTotalLength();

          if (mLen > 0) {
            mPath.style.strokeDasharray = `${mLen}`;
            mPath.style.strokeDashoffset = `${mLen}`;
            const proxy = { p: 0 };

            gsap.to(proxy, {
              p: 1,
              ease: "none",
              scrollTrigger: {
                trigger: mWrap,
                start: "top 74%",
                end: "bottom 72%",
                scrub: 0.55,
                invalidateOnRefresh: true,
              },
              onUpdate: () => {
                const progress = clampFlowProgress(proxy.p);
                const len = mPath.getTotalLength();
                mPath.style.strokeDasharray = `${len}`;
                mPath.style.strokeDashoffset = `${(len * (1 - progress)).toFixed(2)}`;
                mWrap.dataset["mobileFlowProgress"] = progress.toFixed(4);
                setMobileProgress(progress);
                setMobileReachedCount(getSerpentineFlowState(progress).reachedCount);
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
      className="bg-[#F4F0E8] py-14 text-[#252A23] md:py-16 lg:py-20"
    >
      {/* Compact Introductory Row */}
      <div className="editorial-grid pb-10 md:pb-12">
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#9E7832]">{experienceFlowIntro.eyebrow}</p>
            <div id="flow-heading" className="mt-3.5 text-[#252A23]">
              <Heading lines={[...experienceFlowIntro.headlineLines]} />
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-8">
            <p className="text-[15.5px] leading-[1.66] text-[#4A5046] md:text-[16px]">
              {experienceFlowIntro.supportingCopy}
            </p>
          </div>
        </div>
      </div>

      {/* DESKTOP THREE-ROW CONTINUOUS SERPENTINE ROUTE (>= 1024px) */}
      <div className="editorial-grid hidden lg:block">
        <div
          ref={desktopCanvasRef}
          data-serpentine-flow=""
          data-serpentine-progress="0.0000"
          data-active-stage={String(flowState.activeIndex + 1).padStart(2, "0")}
          className="relative mx-auto aspect-[1360/960] w-full max-w-[1360px]"
        >
          {/* Single Continuous Three-Row Serpentine SVG Path + Nodes + Travelling Marker */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${EXPERIENCE_FLOW_SERPENTINE_VIEWBOX.width} ${EXPERIENCE_FLOW_SERPENTINE_VIEWBOX.height}`}
            preserveAspectRatio="xMidYMid meet"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {/* Inactive Muted Linen Serpentine Route */}
            <path
              d={EXPERIENCE_FLOW_SERPENTINE_PATH}
              fill="none"
              stroke="#D9C8AC"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Active Scroll-Drawn Bright Ochre Serpentine Route */}
            <path
              ref={desktopActivePathRef}
              data-serpentine-active-path=""
              d={EXPERIENCE_FLOW_SERPENTINE_PATH}
              fill="none"
              stroke="#C1984C"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Subtle Directional Chevrons Inside U-Turn Transitions */}
            <path
              d="M 672 164 L 680 170 L 672 176"
              fill="none"
              stroke="#C1984C"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={flowState.reachedCount >= 2 ? 0.7 : 0.35}
            />
            <path
              d="M 688 474 L 680 480 L 688 486"
              fill="none"
              stroke="#C1984C"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={flowState.reachedCount >= 4 ? 0.7 : 0.35}
            />
            <path
              d="M 672 784 L 680 790 L 672 796"
              fill="none"
              stroke="#C1984C"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={flowState.reachedCount >= 6 ? 0.7 : 0.35}
            />

            {/* Six Circular Milestone Nodes & Thin Connectors */}
            {experienceFlowStages.map((stage, idx) => {
              const isReached = idx < flowState.reachedCount;
              const isActive = idx === flowState.activeIndex && !flowState.completed;
              const connectorEndY = stage.placement === "above" ? stage.nodeY - 22 : stage.nodeY + 22;

              return (
                <g key={stage.id}>
                  <line
                    x1={stage.nodeX}
                    y1={stage.nodeY}
                    x2={stage.nodeX}
                    y2={connectorEndY}
                    stroke={isReached ? "#9E7832" : "#D9C8AC"}
                    strokeWidth="1.25"
                    opacity={isReached ? 0.75 : 0.55}
                  />
                  <circle
                    cx={stage.nodeX}
                    cy={stage.nodeY}
                    r={isActive ? 10 : isReached ? 6.5 : 5}
                    fill={isActive ? "#C1984C" : isReached ? "#9E7832" : "#F4F0E8"}
                    stroke={isActive ? "#FAF8F3" : isReached ? "#9E7832" : "#B9A789"}
                    strokeWidth={isActive ? 2.5 : 1.75}
                    className="transition-all duration-300"
                  />
                </g>
              );
            })}

            {/* Glowing Ochre Travelling Marker Driven by GSAP MotionPathPlugin */}
            <g
              ref={desktopMarkerRef}
              data-serpentine-marker=""
              transform="translate(68, 170)"
            >
              <circle r="15" fill="rgba(193, 152, 76, 0.28)" />
              <circle r="6.5" fill="#C1984C" stroke="#FAF8F3" strokeWidth="2.2" />
            </g>
          </svg>

          {/* Six Alternating Visual Checkpoints Positioned Along Rows 1 (L->R), 2 (R->L), 3 (L->R) */}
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
                      left: "15.8%",
                      bottom: `calc(${(100 - topPct).toFixed(3)}% + 22px)`,
                    }
                  : {
                      left: "15.8%",
                      top: `calc(${topPct.toFixed(3)}% + 22px)`,
                    }
                : stage.placement === "above"
                  ? {
                      right: "15.8%",
                      bottom: `calc(${(100 - topPct).toFixed(3)}% + 22px)`,
                    }
                  : {
                      right: "15.8%",
                      top: `calc(${topPct.toFixed(3)}% + 22px)`,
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
                  className={`pointer-events-auto absolute w-[33.6%] transition-opacity duration-500 ${
                    flowState.completed
                      ? "opacity-100"
                      : isActive
                        ? "opacity-100"
                        : isReached
                          ? "opacity-76"
                          : "opacity-34"
                  }`}
                >
                  <div className="grid grid-cols-[142px_minmax(0,1fr)] items-center gap-3.5 xl:grid-cols-[196px_minmax(0,1fr)] xl:gap-5">
                    {/* Landscape Checkpoint Photograph with Clip Reveal */}
                    <div className="relative h-[92px] w-[142px] shrink-0 overflow-hidden bg-[#252A23] xl:h-[118px] xl:w-[196px]">
                      <img
                        src={media.src}
                        alt={media.alt}
                        loading="lazy"
                        decoding="async"
                        style={{
                          clipPath: isReached ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
                          transform: isReached ? "scale(1)" : "scale(1.06)",
                        }}
                        className={`h-full w-full object-cover transition-all duration-700 ease-out ${media.objectPosition ?? "object-center"}`}
                      />
                    </div>

                    {/* Number, Uppercase Stage Name, Headline & Short Copy */}
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`font-display text-[26px] leading-none tracking-[-0.02em] tabular-nums transition-colors duration-300 xl:text-[32px] ${
                            isActive || flowState.completed
                              ? "text-[#C1984C]"
                              : isReached
                                ? "text-[#9E7832]"
                                : "text-[#4A5046]/55"
                          }`}
                        >
                          {stage.number}
                        </span>
                        <span className="eyebrow text-[#4A5046]">{stage.label}</span>
                      </div>

                      <div className="font-display mt-1.5 text-[15px] font-medium leading-[1.2] text-[#161915] xl:text-[17.5px]">
                        {stage.headline}
                      </div>

                      <p className="mt-1 text-[12.5px] leading-[1.48] text-[#4A5046] xl:text-[13.5px]">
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

      {/* MOBILE & TABLET VERTICAL ANIMATED ROUTE (< 1024px) */}
      <div className="editorial-grid lg:hidden">
        <div
          ref={mobileWrapRef}
          data-mobile-flow=""
          data-mobile-flow-progress="0.0000"
          className="relative pl-10 sm:pl-14"
        >
          {/* Vertical Scroll-Drawn Route + Circular Travelling Marker */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-2 left-0 w-9"
          >
            <svg
              viewBox={`0 0 ${EXPERIENCE_FLOW_MOBILE_VIEWBOX.width} ${EXPERIENCE_FLOW_MOBILE_VIEWBOX.height}`}
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path
                d={EXPERIENCE_FLOW_MOBILE_PATH}
                fill="none"
                stroke="#D9C8AC"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <path
                ref={mobileActivePathRef}
                d={EXPERIENCE_FLOW_MOBILE_PATH}
                fill="none"
                stroke="#C1984C"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* True circular HTML marker riding exact scroll progress along the vertical line */}
            <span
              style={{ top: `${(mobileProgress * 100).toFixed(2)}%` }}
              className="absolute left-1/2 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#C1984C]/28"
            >
              <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[#FAF8F3] bg-[#C1984C]" />
            </span>
          </div>

          <ol className="m-0 list-none space-y-9 p-0 sm:space-y-11">
            {experienceFlowStages.map((stage, idx) => {
              const media = experienceMedia[stage.imageKey];
              const isReached = idx < mobileReachedCount;

              return (
                <li key={stage.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-1.5 h-3.5 w-3.5 rounded-full border transition-colors duration-300 sm:-left-[45px] ${
                      isReached
                        ? "border-[#9E7832] bg-[#C1984C]"
                        : "border-[#B9A789] bg-[#F4F0E8]"
                    }`}
                  />

                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-[26px] leading-none text-[#C1984C] tabular-nums">
                      {stage.number}
                    </span>
                    <span className="eyebrow text-[#4A5046]">{stage.label}</span>
                  </div>

                  <div className="mt-3 aspect-[16/10] w-full overflow-hidden bg-[#252A23]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
                    />
                  </div>

                  <div className="font-display mt-3.5 text-[20px] font-medium leading-[1.2] text-[#161915]">
                    {stage.headline}
                  </div>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-[#4A5046]">{stage.copy}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Restrained Closing Line */}
      <div className="editorial-grid pt-10 md:pt-12">
        <div className="border-t border-[#252A23]/14 pt-6">
          <p className="font-display text-[22px] font-medium leading-[1.25] tracking-[-0.01em] text-[#252A23] md:text-[26px]">
            {experienceFlowIntro.closingLine}
          </p>
        </div>
      </div>
    </section>
  );
}
