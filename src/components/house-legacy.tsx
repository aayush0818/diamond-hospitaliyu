import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LUXURY_EASE, MaskedEditorialLines } from "@/components/framer-motion-primitives";
import { houseTimeline, legacyIntro, type LegacyMilestone } from "@/lib/house-story";
import { buildResponsiveImageProps } from "@/lib/responsive-image";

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
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [reached, setReached] = useState<number[]>([0]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: mobileTrackRef,
    offset: ["start 78%", "end 68%"],
  });
  const smoothMobileSpine = useSpring(mobileScrollProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.3,
  });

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
      className="border-t border-ink/10 bg-linen py-14 text-ink md:py-24 lg:py-28"
    >
      <div className="editorial-grid">
        {/* Section Introduction */}
        <div className="grid gap-4 border-b border-ink/10 pb-7 lg:grid-cols-12 lg:items-end lg:gap-6 lg:pb-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold" />
              <p className="eyebrow text-antique-gold">{legacyIntro.eyebrow}</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              className="t-h2 mt-3.5 text-ink md:mt-4"
              lines={[...legacyIntro.headlineLines]}
            />
          </div>
          <div className="hidden space-y-3 md:block lg:col-span-5 lg:col-start-8">
            {legacyIntro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="t-body text-ink/72">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* MOBILE & TABLET (< lg): Scroll-drawn vertical golden spine + concise Framer Motion milestones */}
        <div ref={mobileTrackRef} className="relative mt-7 pl-7 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[7px] top-2 w-px bg-ink/14"
          >
            <motion.div
              className="h-full w-full origin-top bg-gold"
              style={{ scaleY: reducedMotion ? 1 : smoothMobileSpine }}
            />
          </div>

          <ol className="space-y-8">
            {houseTimeline.map((entry) => (
              <motion.li
                key={entry.date}
                data-milestone={entry.date}
                initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
                className="relative border-b border-ink/10 pb-7 last:border-b-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-2 size-[11px] rounded-full border-2 border-gold bg-linen shadow-[0_0_0_3px_rgba(193,152,76,0.18)]"
                />

                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-display text-[1.7rem] leading-none tracking-[-0.02em] text-antique-gold tabular-nums">
                    {entry.date}
                  </p>
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/50">
                    {entry.index} · {entry.chapter}
                  </span>
                </div>

                <h3 className="font-display mt-2 text-[1.35rem] leading-[1.16] text-ink">
                  {entry.title}
                </h3>

                <p className="mt-2 text-[14px] leading-[1.58] text-ink/74">
                  {entry.paragraphs[0]}
                </p>

                {entry.image ? (
                  <motion.div
                    initial={
                      reducedMotion
                        ? false
                        : { clipPath: "inset(14% 0% 0% 0%)", opacity: 0.7 }
                    }
                    whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.75, ease: LUXURY_EASE }}
                    className="relative mt-4 aspect-[16/10] w-full overflow-hidden bg-ink"
                  >
                    <img
                      {...buildResponsiveImageProps(entry.image.src, "card")}
                      alt={entry.image.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: entry.image.objectPosition }}
                      className="editorial-photo h-full w-full object-cover"
                    />
                  </motion.div>
                ) : entry.venueLabel ? (
                  <p className="eyebrow mt-3 text-antique-gold">{entry.venueLabel}</p>
                ) : entry.archivalNote ? (
                  <p className="mt-3 border-l-2 border-antique-gold/50 pl-3 font-display text-[1.05rem] leading-snug text-ink/78">
                    {entry.archivalNote.detail}
                  </p>
                ) : null}
              </motion.li>
            ))}
          </ol>
        </div>

        {/* DESKTOP (lg+): Continuous Vertical Scroll-Driven Timeline (1981 to Today) */}
        <div className="house-legacy-track relative mt-6 hidden lg:block">
          <div
            aria-hidden="true"
            data-timeline-line=""
            className="house-legacy-spine absolute bottom-6 top-6 w-px bg-ink/12"
          >
            <div
              data-timeline-progress=""
              className="h-full w-px origin-top bg-gold"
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
  const hasPhoto = Boolean(entry.image);

  const rowSpacing = hasPhoto
    ? isMajor
      ? "py-8 md:py-10"
      : "py-7 md:py-9"
    : isNarrative
      ? "py-5 md:py-6"
      : "py-6 md:py-7";

  const yearSizeClass = isMajor
    ? "text-[clamp(2rem,2.6vw,2.9rem)]"
    : isNarrative
      ? "text-[clamp(1.55rem,1.9vw,2.05rem)]"
      : "text-[clamp(1.8rem,2.2vw,2.4rem)]";

  const headlineSizeClass = isMajor
    ? "text-[clamp(1.6rem,2.1vw,2.15rem)]"
    : isNarrative
      ? "text-[clamp(1.35rem,1.65vw,1.7rem)]"
      : "text-[clamp(1.5rem,1.9vw,1.95rem)]";

  const motionState = reducedMotion ? true : isReached;

  return (
    <li
      data-milestone={entry.date}
      data-tier={entry.tier}
      data-reached={isReached}
      data-active={isActive}
      className={`house-legacy-row relative border-b border-ink/10 last:border-b-0 ${rowSpacing}`}
    >
      {/* Circular Milestone Marker on the continuous spine */}
      <span
        aria-hidden="true"
        data-timeline-marker=""
        className={`house-legacy-marker absolute rounded-full border transition-all duration-500 ${
          isActive
            ? "size-[14px] border-gold bg-gold shadow-[0_0_0_4px_rgba(193,152,76,0.22)]"
            : isReached
              ? "size-[10px] border-antique-gold bg-antique-gold"
              : "size-[10px] border-ink/30 bg-linen"
        }`}
      />

      {/* LEFT AREA: Year & Chapter */}
      <div className="house-legacy-year-col">
        <p
          className={`font-display leading-[0.98] tracking-[-0.03em] tabular-nums transition-all duration-500 ${yearSizeClass} ${
            isActive
              ? "text-antique-gold lg:origin-right lg:scale-[1.06]"
              : isReached
                ? "text-ink/85"
                : "text-ink/40"
          }`}
        >
          {formatMilestoneYear(entry.date)}
        </p>
        <p
          className={`t-caption mt-1.5 uppercase tracking-[0.12em] transition-colors duration-500 ${
            isActive ? "text-antique-gold" : "text-ink/55"
          }`}
        >
          {entry.index} / {entry.chapter}
        </p>
      </div>

      {/* CENTRE AREA: Concise Editorial Story */}
      <div
        className={`house-legacy-story-col min-w-0 transition-opacity duration-500 ${
          motionState ? "opacity-100" : "opacity-60"
        }`}
      >
        <div className="overflow-hidden">
          <h3
            className={`font-display font-normal leading-[1.12] tracking-[-0.024em] text-ink transition-transform duration-700 ease-out ${headlineSizeClass}`}
            style={{
              transform: motionState ? "translateY(0%)" : "translateY(12%)",
            }}
          >
            {entry.title}
          </h3>
        </div>

        <div
          className="mt-3 space-y-2.5 transition-opacity duration-700"
          style={{ opacity: motionState ? 1 : 0.65 }}
        >
          {entry.paragraphs.map((paragraph) => (
            <p key={paragraph} className="t-body text-ink/72">
              {paragraph}
            </p>
          ))}
        </div>

        {entry.venueLabel ? (
          <div className="mt-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-5 bg-gold" />
            <p className="eyebrow text-antique-gold">{entry.venueLabel}</p>
          </div>
        ) : null}
      </div>

      {/* RIGHT AREA: Prominent Wide Authentic Photograph OR Restrained Archival Typography */}
      <div className="house-legacy-visual-col min-w-0">
        {entry.image ? (
          <figure className="group m-0">
            <div
              className="relative aspect-[16/10] w-full overflow-hidden bg-ink"
              style={{
                clipPath: motionState ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                transition: reducedMotion
                  ? "none"
                  : "clip-path 1200ms cubic-bezier(0.19, 1, 0.22, 1)",
              }}
            >
              <img
                {...buildResponsiveImageProps(entry.image.src, "card")}
                alt={entry.image.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="editorial-photo h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                style={{
                  objectPosition: entry.image.objectPosition,
                  transform: motionState ? "scale(1)" : "scale(1.08)",
                }}
              />
            </div>
            {entry.image.caption ? (
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-ink/10 pt-2.5 text-[10.5px] uppercase tracking-[0.14em] text-ink/55">
                <span className="t-num shrink-0 font-medium text-antique-gold">
                  FIG. {entry.index}
                </span>
                <span className="truncate text-right">{entry.image.caption}</span>
              </figcaption>
            ) : null}
          </figure>
        ) : entry.archivalNote ? (
          <div className="border-t border-ink/10 pt-4 lg:border-l lg:border-t-0 lg:border-ink/10 lg:pl-7 lg:pt-0.5">
            <p className="eyebrow text-antique-gold">{entry.archivalNote.label}</p>
            <p className="mt-2 font-display text-[clamp(1.2rem,1.45vw,1.45rem)] not-italic leading-[1.35] text-ink/82">
              {entry.archivalNote.detail}
            </p>
          </div>
        ) : entry.bridgeNote ? (
          <div className="border-t border-ink/10 pt-3.5 lg:border-l lg:border-t-0 lg:border-ink/10 lg:pl-7 lg:pt-0.5">
            <p className="font-display text-[clamp(1.1rem,1.35vw,1.3rem)] not-italic leading-[1.35] text-ink/75">
              {entry.bridgeNote}
            </p>
          </div>
        ) : null}
      </div>
    </li>
  );
}
