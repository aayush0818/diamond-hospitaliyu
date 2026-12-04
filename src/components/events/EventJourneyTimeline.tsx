import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Heading } from "@/components/internal";
import { eventMedia } from "@/lib/event-images";
import type { EventCategorySlug } from "@/lib/events-data";
import type { JourneyStage } from "@/lib/events-visuals";

interface EventJourneyTimelineProps {
  eyebrow: string;
  headline: string;
  intro?: string;
  stages: readonly JourneyStage[];
  orientation?: "horizontal" | "vertical";
  surface?: "paper" | "softwhite" | "charcoal";
  /** When set, each milestone links to /events/$category/$sub and renders thumbnail imagery */
  linkedCategorySlug?: EventCategorySlug;
  /** Compact inline mode for embedding inside a category feature section */
  embedded?: boolean;
}

/**
 * Component E: Horizontal / Vertical Journey Timeline.
 * Uses GSAP ScrollTrigger to draw the connecting rule cleanly into view while
 * keeping the visitor in full control of scrolling and honouring reduced motion.
 */
export function EventJourneyTimeline({
  eyebrow,
  headline,
  intro,
  stages,
  orientation = "horizontal",
  surface = "softwhite",
  linkedCategorySlug,
  embedded = false,
}: EventJourneyTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapMod, stMod]) => {
      if (cancelled) return;
      const gsap = gsapMod.gsap;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const line = el.querySelector<HTMLElement>("[data-timeline-line]");
        if (line) {
          gsap.fromTo(
            line,
            {
              scaleX: orientation === "horizontal" ? 0 : 1,
              scaleY: orientation === "vertical" ? 0 : 1,
            },
            {
              scaleX: 1,
              scaleY: 1,
              duration: 0.9,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 82%",
                once: true,
              },
            },
          );
        }

        const nodes = el.querySelectorAll<HTMLElement>("[data-timeline-node]");
        if (nodes.length) {
          gsap.fromTo(
            nodes,
            { opacity: 0, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.035,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                once: true,
              },
            },
          );
        }
      }, el);

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [orientation, stages.length]);

  const isDark = surface === "charcoal";
  const bgClass = isDark
    ? "bg-[#252A23] text-[#F4F0E8]"
    : surface === "paper"
      ? "bg-[#F4F0E8] text-[#252A23]"
      : "bg-[#FAF8F3] text-[#252A23]";

  const isLinkedPhotoJourney = Boolean(linkedCategorySlug);

  const innerContent = (
    <div ref={containerRef}>
      <div
        className={`grid items-end gap-6 border-b pb-8 lg:grid-cols-12 ${
          isDark ? "border-[#F4F0E8]/15" : "border-[#252A23]/14"
        }`}
      >
        <div className="lg:col-span-7">
          <p className={`eyebrow ${isDark ? "text-[#C1984C]" : "text-[#7A382B]"}`}>{eyebrow}</p>
          {embedded ? (
            <h3 className={`t-h2 mt-3 ${isDark ? "text-[#FAF8F3]" : "text-[#252A23]"}`}>
              {headline}
            </h3>
          ) : (
            <Heading
              className={`mt-4 ${isDark ? "text-[#FAF8F3]" : "text-[#252A23]"}`}
              lines={[headline]}
            />
          )}
        </div>
        {intro ? (
          <p
            className={`t-body lg:col-span-4 lg:col-start-9 ${
              isDark ? "text-[#F4F0E8]/78" : "text-[#4A5046]"
            }`}
          >
            {intro}
          </p>
        ) : null}
      </div>

      {/* Linked photographic horizontal journey (e.g. Weddings 01-06 immediately below hero) */}
      {isLinkedPhotoJourney && linkedCategorySlug ? (
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            data-timeline-line=""
            className={`pointer-events-none absolute inset-x-0 top-[15px] hidden h-px origin-left lg:block ${
              isDark ? "bg-[#F4F0E8]/20" : "bg-[#252A23]/18"
            }`}
          />
          <ol className="flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:pb-0">
            {stages.map((stage, idx) => {
              const media = stage.imageKey ? eventMedia[stage.imageKey] : null;
              const isActive = idx === activeIndex;
              return (
                <li
                  key={stage.number}
                  data-timeline-node=""
                  className="w-[230px] shrink-0 lg:w-auto"
                >
                  <Link
                    to="/events/$category/$sub"
                    params={{ category: linkedCategorySlug, sub: stage.slug ?? "" }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1984C]"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`relative z-10 inline-flex h-8 w-8 items-center justify-center border text-[11px] font-semibold tabular-nums transition-colors duration-250 ${
                          isActive
                            ? "border-[#C1984C] bg-[#C1984C] text-[#161915]"
                            : isDark
                              ? "border-[#F4F0E8]/25 bg-[#252A23] text-[#D9C8AC] group-hover:border-[#C1984C]"
                              : "border-[#252A23]/20 bg-[#FAF8F3] text-[#4A5046] group-hover:border-[#9E7832]"
                        }`}
                      >
                        {stage.number}
                      </span>
                      <span className="h-px flex-1 bg-[#252A23]/15 lg:hidden" />
                    </div>

                    {media ? (
                      <div className="mt-4 aspect-[4/3] w-full overflow-hidden bg-[#161915]">
                        <img
                          src={media.src}
                          alt={media.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                        />
                      </div>
                    ) : null}

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <h3
                        className={`font-display text-xl transition-colors ${
                          isDark
                            ? "text-[#FAF8F3] group-hover:text-[#C1984C]"
                            : "text-[#252A23] group-hover:text-[#7A382B]"
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <ArrowRight className="size-3.5 shrink-0 text-[#9E7832] transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed ${
                        isDark ? "text-[#F4F0E8]/74" : "text-[#4A5046]"
                      }`}
                    >
                      {stage.caption}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      ) : orientation === "vertical" ? (
        /* Vertical Editorial Timeline */
        <div className="relative mt-10 grid gap-8 lg:grid-cols-12">
          <div className="relative lg:col-span-9 lg:col-start-2">
            <div
              aria-hidden="true"
              data-timeline-line=""
              className={`pointer-events-none absolute bottom-4 left-[15px] top-4 w-px origin-top ${
                isDark ? "bg-[#F4F0E8]/20" : "bg-[#252A23]/18"
              }`}
            />
            <ol className="space-y-8">
              {stages.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={stage.number} data-timeline-node="" className="relative pl-12">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1984C]"
                    >
                      <span
                        className={`absolute left-0 top-0.5 inline-flex h-8 w-8 items-center justify-center border text-[11px] font-semibold tabular-nums transition-colors duration-250 ${
                          isActive
                            ? "border-[#C1984C] bg-[#C1984C] text-[#161915]"
                            : isDark
                              ? "border-[#F4F0E8]/25 bg-[#252A23] text-[#D9C8AC]"
                              : "border-[#252A23]/20 bg-[#FAF8F3] text-[#4A5046]"
                        }`}
                      >
                        {stage.number}
                      </span>
                      <div
                        className={`grid gap-2 border-b pb-6 md:grid-cols-12 md:items-baseline ${
                          isDark ? "border-[#F4F0E8]/12" : "border-[#252A23]/12"
                        }`}
                      >
                        <span
                          className={`font-display text-2xl transition-colors md:col-span-5 ${
                            isActive
                              ? isDark
                                ? "text-[#C1984C]"
                                : "text-[#7A382B]"
                              : isDark
                                ? "text-[#FAF8F3]"
                                : "text-[#252A23]"
                          }`}
                        >
                          {stage.title}
                        </span>
                        <p
                          className={`text-sm leading-relaxed md:col-span-7 md:text-base ${
                            isDark ? "text-[#F4F0E8]/80" : "text-[#4A5046]"
                          }`}
                        >
                          {stage.caption}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      ) : (
        /* Horizontal Desktop / Vertical Mobile Timeline */
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            data-timeline-line=""
            className={`pointer-events-none absolute inset-x-0 top-[15px] hidden h-px origin-left lg:block ${
              isDark ? "bg-[#F4F0E8]/20" : "bg-[#252A23]/18"
            }`}
          />
          <ol
            className={`grid grid-cols-1 gap-6 lg:gap-6 ${
              stages.length === 5
                ? "lg:grid-cols-5"
                : stages.length === 4
                  ? "lg:grid-cols-4"
                  : "lg:grid-cols-3"
            }`}
          >
            {stages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li key={stage.number} data-timeline-node="" className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={`group flex h-full w-full cursor-pointer flex-col text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1984C]`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center border text-[11px] font-semibold tabular-nums transition-colors duration-250 ${
                          isActive
                            ? "border-[#C1984C] bg-[#C1984C] text-[#161915]"
                            : isDark
                              ? "border-[#F4F0E8]/25 bg-[#252A23] text-[#D9C8AC] group-hover:border-[#C1984C]"
                              : "border-[#252A23]/20 bg-[#FAF8F3] text-[#4A5046] group-hover:border-[#9E7832]"
                        }`}
                      >
                        {stage.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-px flex-1 lg:hidden ${
                          isDark ? "bg-[#F4F0E8]/18" : "bg-[#252A23]/15"
                        }`}
                      />
                    </div>
                    <h3
                      className={`mt-5 font-display text-2xl transition-colors ${
                        isActive
                          ? isDark
                            ? "text-[#C1984C]"
                            : "text-[#7A382B]"
                          : isDark
                            ? "text-[#FAF8F3]"
                            : "text-[#252A23]"
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed md:text-[15px] ${
                        isDark ? "text-[#F4F0E8]/78" : "text-[#4A5046]"
                      }`}
                    >
                      {stage.caption}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );

  if (embedded) return innerContent;

  return (
    <section data-header-theme={isDark ? "dark" : "light"} className={`${bgClass} py-16 md:py-24`}>
      <div className="editorial-grid">{innerContent}</div>
    </section>
  );
}
