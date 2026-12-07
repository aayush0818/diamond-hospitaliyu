import { useEffect, useRef, useState } from "react";
import { Heading } from "@/components/internal";
import { houseTimeline, legacyIntro, type LegacyMilestone } from "@/lib/house-story";

function formatMilestoneYear(date: string) {
  if (date.toLowerCase() === "2010 onwards") {
    return (
      <>
        <span className="block">2010</span>
        <span className="mt-0.5 block font-sans text-[11px] font-medium uppercase tracking-[0.14em] opacity-75">
          Onwards
        </span>
      </>
    );
  }
  return date;
}

export function HouseLegacy() {
  const listRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [reached, setReached] = useState<number[]>([0]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = listRef.current;
      if (!el) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setReducedMotion(reduced);
      const rect = el.getBoundingClientRect();
      const horizon = window.innerHeight * 0.62;
      const nextProgress = reduced
        ? 1
        : Math.min(1, Math.max(0, (horizon - rect.top) / Math.max(1, rect.height)));
      setProgress(nextProgress);

      const items = Array.from(el.children);
      const nextReached: number[] = [];
      let latest = 0;
      items.forEach((item, index) => {
        const top = item.getBoundingClientRect().top;
        if (reduced || top <= horizon) {
          nextReached.push(index);
          latest = index;
        }
      });
      if (nextReached.length === 0) {
        nextReached.push(0);
      }
      setReached(nextReached);
      setActiveIndex(reduced ? -1 : latest);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      data-header-theme="light"
      data-house-history=""
      className="border-t border-[#252A23]/12 bg-[#F4F0E8] py-20 text-[#252A23] md:py-28 lg:py-32"
    >
      <div className="editorial-grid">
        {/* Section Introduction */}
        <div className="grid gap-8 border-b border-[#252A23]/12 pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#9E7832]">{legacyIntro.eyebrow}</p>
            <Heading className="mt-5 text-[#252A23]" lines={[...legacyIntro.headlineLines]} />
          </div>
          <div className="space-y-4 lg:col-span-4 lg:col-start-9">
            {legacyIntro.paragraphs.map((paragraph) => (
              <p key={paragraph} data-reveal="" className="t-body text-[#4A5046]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Continuous Vertical Scroll-Driven Timeline (1981 to Today) */}
        <div className="house-legacy-track relative mt-8 md:mt-12">
          <div
            aria-hidden="true"
            data-timeline-line=""
            className="house-legacy-spine absolute bottom-8 top-8 w-px bg-[#252A23]/15"
          >
            <div
              data-timeline-progress=""
              className="h-full w-px origin-top bg-[#C1984C]"
              style={{ transform: `scaleY(${progress})` }}
            />
          </div>

          <ol ref={listRef} className="house-legacy-list">
            {houseTimeline.map((entry, idx) => (
              <LegacyRow
                key={entry.date}
                entry={entry}
                isReached={reducedMotion || reached.includes(idx)}
                isActive={!reducedMotion && activeIndex === idx}
                reducedMotion={reducedMotion}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function LegacyRow({
  entry,
  isReached,
  isActive,
  reducedMotion,
}: {
  entry: LegacyMilestone;
  isReached: boolean;
  isActive: boolean;
  reducedMotion: boolean;
}) {
  const isMajor = entry.tier === "major";
  const isNarrative = entry.tier === "narrative";

  const rowSpacing = isMajor
    ? "py-12 md:py-16 lg:py-20"
    : isNarrative
      ? "py-9 md:py-11 lg:py-13"
      : "py-11 md:py-14 lg:py-16";

  const yearSizeClass = isMajor
    ? "text-[clamp(2.15rem,2.9vw,3.25rem)]"
    : isNarrative
      ? "text-[clamp(1.65rem,2.1vw,2.25rem)]"
      : "text-[clamp(1.85rem,2.35vw,2.55rem)]";

  const headlineSizeClass = isMajor
    ? "text-[clamp(1.75rem,2.35vw,2.375rem)]"
    : isNarrative
      ? "text-[clamp(1.5rem,1.9vw,1.95rem)]"
      : "text-[clamp(1.65rem,2.15vw,2.15rem)]";

  const motionState = reducedMotion ? true : isReached;

  return (
    <li
      data-milestone={entry.date}
      data-tier={entry.tier}
      data-reached={isReached}
      data-active={isActive}
      className={`house-legacy-row relative border-b border-[#252A23]/10 last:border-b-0 ${rowSpacing}`}
    >
      {/* Circular Milestone Marker on the continuous spine */}
      <span
        aria-hidden="true"
        data-timeline-marker=""
        className={`house-legacy-marker absolute rounded-full border transition-all duration-500 ${
          isActive
            ? "size-[15px] border-[#C1984C] bg-[#C1984C] shadow-[0_0_0_5px_rgba(193,152,76,0.22)]"
            : isReached
              ? "size-[11px] border-[#9E7832] bg-[#9E7832]"
              : "size-[11px] border-[#252A23]/30 bg-[#F4F0E8]"
        }`}
      />

      {/* LEFT AREA: Prominent Year Typography */}
      <div className="house-legacy-year-col">
        <p
          className={`font-display leading-[0.98] tracking-[-0.03em] tabular-nums transition-all duration-500 ${yearSizeClass} ${
            isActive
              ? "text-[#9E7832] lg:scale-[1.1] lg:origin-right"
              : isReached
                ? "text-[#252A23]/80"
                : "text-[#4A5046]/45"
          }`}
        >
          {formatMilestoneYear(entry.date)}
        </p>
        <p
          className={`t-caption mt-2 uppercase tracking-[0.12em] transition-colors duration-500 ${
            isActive ? "text-[#9E7832]" : "text-[#4A5046]/65"
          }`}
        >
          {entry.index} / {entry.chapter}
        </p>
      </div>

      {/* CENTRE AREA: Editorial Story */}
      <div
        className={`house-legacy-story-col min-w-0 transition-opacity duration-500 ${
          motionState ? "opacity-100" : "opacity-55"
        }`}
      >
        <div className="overflow-hidden">
          <h3
            className={`font-display font-normal leading-[1.12] tracking-[-0.024em] text-[#252A23] transition-transform duration-700 ease-out ${headlineSizeClass}`}
            style={{
              transform: motionState ? "translateY(0%)" : "translateY(14%)",
            }}
          >
            {entry.title}
          </h3>
        </div>

        <div
          className="mt-4 space-y-3.5 transition-opacity duration-700"
          style={{ opacity: motionState ? 1 : 0.6 }}
        >
          {entry.paragraphs.map((paragraph) => (
            <p key={paragraph} className="t-body text-[#4A5046]">
              {paragraph}
            </p>
          ))}
        </div>

        {entry.venueLabel ? (
          <div className="mt-5 flex items-center gap-3 pt-1">
            <span aria-hidden="true" className="h-px w-6 bg-[#C1984C]" />
            <p className="eyebrow text-[#9E7832]">{entry.venueLabel}</p>
          </div>
        ) : null}
      </div>

      {/* RIGHT AREA: Substantial Photograph or Editorial Bridge Composition */}
      <div className="house-legacy-visual-col min-w-0">
        {entry.image ? (
          <figure className="m-0">
            <div
              className={`relative overflow-hidden bg-[#D9C8AC]/45 ${
                isMajor ? "aspect-[4/3]" : isNarrative ? "aspect-[16/10]" : "aspect-[4/3]"
              }`}
              style={{
                clipPath: motionState ? "inset(0% 0% 0% 0%)" : "inset(14% 0% 0% 0%)",
                transition: reducedMotion
                  ? "none"
                  : "clip-path 820ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <img
                src={entry.image.src}
                alt={entry.image.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 ease-out"
                style={{
                  objectPosition: entry.image.objectPosition,
                  transform: motionState ? "scale(1)" : "scale(1.06)",
                }}
              />
            </div>
            {entry.image.caption ? (
              <figcaption className="t-caption mt-3 text-[#4A5046]/80">
                {entry.image.caption}
              </figcaption>
            ) : null}
          </figure>
        ) : entry.bridgeNote ? (
          <div className="flex h-full flex-col justify-center border-t border-[#252A23]/12 pt-5 lg:border-t-0 lg:border-l lg:border-[#252A23]/12 lg:pl-7 lg:pt-0">
            <p className="eyebrow text-[#9E7832]">Chapter transition</p>
            <p className="mt-3 font-display text-[clamp(1.25rem,1.45vw,1.5rem)] italic leading-[1.35] text-[#252A23]/80">
              {entry.bridgeNote}
            </p>
          </div>
        ) : null}
      </div>
    </li>
  );
}
