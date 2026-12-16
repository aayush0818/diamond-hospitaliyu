import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { SegmentedChapterSelect } from "@/components/editorial-controls";
import {
  EditorialFoodIntroSection,
  EventEditorialClosingBand,
  EventFaqWithProofSection,
  EventsCenteredHero,
} from "@/components/events/EventEditorialComponents";
import {
  LUXURY_EASE,
  LuxuryReveal,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { getEditorialIndexState } from "@/lib/editorial-layouts";
import { eventCategories, eventsLandingCopy, type EventCategorySlug } from "@/lib/events-data";
import { EVENTS_LANDING_FOOD_MEDIA } from "@/lib/events-editorial-media";
import { useClientReducedMotion } from "@/lib/use-hydrated";

const EVENT_CATEGORY_CARD_MEDIA: Record<
  EventCategorySlug,
  { src: string; alt: string; objectPosition: string; scaleClass?: string | undefined }
> = {
  weddings: {
    src: "/assets/aistudio/image_c36b1034.png",
    alt: "Couple embracing beneath a sunlit white floral wedding mandap",
    objectPosition: "50% 44%",
    scaleClass: "scale-[1.06]",
  },
  corporate: {
    src: "/assets/aistudio/image_4802a604.png",
    alt: "Grand corporate gala ballroom with draped ceiling, stage and dressed round banquet tables",
    objectPosition: "50% 52%",
  },
  private: {
    src: "/assets/aistudio/image_0ad0ac3d.png",
    alt: "Private evening courtyard celebration with long velvet dining table and live catering counters",
    objectPosition: "50% 62%",
  },
  community: {
    src: "/assets/aistudio/image_124d1d06.png",
    alt: "Joyful community cultural celebration dancing on a lawn beneath warm evening string lights",
    objectPosition: "50% 46%",
  },
  "large-scale": {
    src: "/assets/aistudio/image_f5477ae9.png",
    alt: "Large-scale evening festival and concert crowd beneath stage lights and confetti",
    objectPosition: "50% 56%",
  },
  destinations: {
    src: "/assets/aistudio/image_147fcc2c.png",
    alt: "Destination lakeside amphitheatre mandap overlooking mountains and water",
    objectPosition: "50% 38%",
  },
};

/**
 * Main /events landing page:
 * 01. Documentary Event Hero + Pinned Category Bar
 * 02. Interactive 6-Chapter Index + Single Active Category Showcase (mobile & desktop)
 * 03. Single Kitchen Philosophy Section (no duplicated food ribbon from /menu)
 * 04. Proof Bar + FAQ
 * 05. Dark Obsidian Closing Band
 */
export function EventsLandingView() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useClientReducedMotion();

  const indexState = getEditorialIndexState(activeIndex, eventCategories.length);
  const activeCategory = eventCategories[indexState.index] ?? eventCategories[0]!;
  const activeMedia = EVENT_CATEGORY_CARD_MEDIA[activeCategory.slug];
  const activeCountLabel =
    activeCategory.occasions.length > 0
      ? `${String(activeCategory.occasions.length).padStart(2, "0")} Curated Formats`
      : "Multi-Day Travel";

  return (
    <>
      {/* 01 · DOCUMENTARY HOSPITALITY HERO */}
      <EventsCenteredHero
        eyebrow="DIAMOND EVENTS"
        headlineLines={["Making every occasion", "worth remembering"]}
        standfirst="From intimate gatherings and grand weddings to corporate events, every occasion receives the same care and attention."
        backdrop={EVENTS_LANDING_FOOD_MEDIA.heroBackdrop}
        ctaLabel={eventsLandingCopy.closing.ctaLabel}
        scrollTargetId="explore-occasions"
      />

      {/* 02 · INTERACTIVE 6-CHAPTER INDEX */}
      <section
        id="explore-occasions"
        data-header-theme="light"
        data-testid="events-editorial-index"
        className="scroll-mt-32 overflow-x-clip border-t border-ink/10 bg-ivory py-12 text-ink md:py-24 lg:py-28"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-4 pb-6 lg:grid-cols-12 lg:gap-8 lg:pb-14">
            <div className="lg:col-span-6">
              <LuxuryReveal y={14}>
                <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
                  <span aria-hidden="true" className="h-px w-8 bg-antique-gold/70" />
                  <span>WHAT WE CATER · SIX CHAPTERS</span>
                </p>
              </LuxuryReveal>
              <MaskedEditorialLines
                as="h2"
                text={eventsLandingCopy.mosaic.headline}
                maxCharsPerLine={26}
                className="t-h2 mt-3.5 text-balance text-ink"
              />
            </div>
            <LuxuryReveal delay={0.08} className="hidden md:block lg:col-span-5 lg:col-start-8">
              <p className="t-body text-ink/70">{eventsLandingCopy.mosaic.supporting}</p>
            </LuxuryReveal>
          </div>

          {/* DESKTOP: Interactive Split Monumental Chapter Index + Sticky Live Cinema Frame */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
            <div className="lg:col-span-6">
              <div className="border-t border-ink/10">
                {eventCategories.map((category, idx) => {
                  const isActive = idx === indexState.index;
                  const countLabel =
                    category.occasions.length > 0
                      ? `${String(category.occasions.length).padStart(2, "0")} Formats`
                      : "Multi-Day Travel";

                  return (
                    <Link
                      key={category.slug}
                      to="/events/$category"
                      params={{ category: category.slug }}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      data-active={isActive ? "true" : "false"}
                      className="group relative block border-b border-ink/10 py-6 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="events-index-active-line"
                          transition={{
                            duration: prefersReducedMotion ? 0.01 : 0.42,
                            ease: LUXURY_EASE,
                          }}
                          className="pointer-events-none absolute inset-x-0 top-[-1px] h-[2px] bg-antique-gold"
                        />
                      ) : null}

                      <div className="flex items-baseline justify-between gap-6">
                        <div className="flex items-baseline gap-6">
                          <span
                            className={`t-num text-xs tracking-[0.16em] transition-colors duration-300 ${
                              isActive
                                ? "text-antique-gold"
                                : "text-ink/45 group-hover:text-antique-gold"
                            }`}
                          >
                            {category.number}
                          </span>
                          <h3
                            className={`font-display text-[clamp(2.2rem,3.4vw,3.2rem)] font-normal leading-[1.04] tracking-[-0.02em] transition-all duration-400 ${
                              isActive
                                ? "translate-x-2 text-ink"
                                : "text-ink/55 group-hover:translate-x-2 group-hover:text-ink"
                            }`}
                          >
                            {category.name}
                          </h3>
                        </div>

                        <div className="flex shrink-0 items-center gap-4">
                          <span
                            className={`text-[10.5px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                              isActive ? "text-antique-gold" : "text-ink/45"
                            }`}
                          >
                            {countLabel}
                          </span>
                          <ArrowRight
                            className={`size-4 transition-all duration-300 ${
                              isActive
                                ? "translate-x-0.5 text-antique-gold opacity-100"
                                : "-translate-x-1 text-ink/40 opacity-50 group-hover:translate-x-0.5 group-hover:text-antique-gold group-hover:opacity-100"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {isActive ? (
                          <motion.div
                            key={`${category.slug}-excerpt`}
                            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: prefersReducedMotion ? 0.01 : 0.36,
                              ease: LUXURY_EASE,
                            }}
                            className="overflow-hidden"
                          >
                            <p className="mt-3 max-w-lg pl-11 text-[15px] leading-relaxed text-ink/72">
                              {category.tileDescription}
                            </p>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-ink/55">
                <span>Hover, focus, or select a chapter to enter</span>
                <span className="t-num text-antique-gold">{indexState.counterLabel}</span>
              </div>
            </div>

            <div className="lg:sticky lg:top-36 lg:col-span-6">
              <div className="mb-3 flex items-baseline justify-between border-b border-ink/10 pb-2.5 text-[10.5px] uppercase tracking-[0.16em]">
                <span className="t-num font-medium text-antique-gold">
                  FIG. {activeCategory.number} · {activeCategory.name}
                </span>
                <span className="text-ink/55">{activeCountLabel}</span>
              </div>

              <div
                data-testid="events-active-preview"
                data-active-slug={activeCategory.slug}
                className="relative aspect-[16/10] w-full overflow-hidden bg-ink"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.slug}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 }
                    }
                    animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.01 : 0.65,
                      ease: LUXURY_EASE,
                    }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeMedia.src}
                      alt={activeMedia.alt}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: activeMedia.objectPosition }}
                      className={`editorial-photo h-full w-full object-cover ${activeMedia.scaleClass ?? ""}`}
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink/92 via-ink/42 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-7 xl:p-8">
                  <div className="flex items-end justify-between gap-6">
                    <div>
                      <p className="eyebrow text-gold">CHAPTER {activeCategory.number}</p>
                      <p className="font-display mt-1.5 text-3xl font-normal leading-tight text-ivory xl:text-[2.25rem]">
                        {activeCategory.name}
                      </p>
                    </div>
                    <Link
                      to="/events/$category"
                      params={{ category: activeCategory.slug }}
                      className="t-button group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 bg-gold px-5 py-2.5 font-semibold text-ink transition-colors duration-300 hover:bg-ivory"
                    >
                      <span>Enter Chapter</span>
                      <ArrowRight
                        className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <div className="mt-5 h-px w-full bg-ivory/15">
                    <motion.div
                      initial={false}
                      animate={{ width: `${indexState.progressPercent}%` }}
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.45,
                        ease: LUXURY_EASE,
                      }}
                      className="h-full bg-gold"
                    />
                  </div>
                </div>
              </div>

              <div
                aria-label="Preview all six event categories"
                className="mt-4 grid grid-cols-6 gap-2.5"
              >
                {eventCategories.map((category, idx) => {
                  const media = EVENT_CATEGORY_CARD_MEDIA[category.slug];
                  const isSelected = idx === indexState.index;
                  return (
                    <button
                      key={category.slug}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Preview ${category.name}`}
                      aria-pressed={isSelected}
                      className={`group relative aspect-[16/10] cursor-pointer overflow-hidden bg-ink transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                        isSelected
                          ? "ring-2 ring-antique-gold ring-offset-2 ring-offset-ivory"
                          : "opacity-55 hover:opacity-95"
                      }`}
                    >
                      <img
                        src={media.src}
                        alt={media.alt}
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: media.objectPosition }}
                        className="editorial-photo h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* MOBILE & TABLET (< 1024px): Compact 6-Category Index + Single Active Preview Card */}
          <div className="lg:hidden">
            <SegmentedChapterSelect
              items={eventCategories.map((cat) => ({
                id: cat.slug,
                prefix: cat.number,
                label: cat.name,
              }))}
              activeId={activeCategory.slug}
              onSelect={(slug) => {
                const idx = eventCategories.findIndex((c) => c.slug === slug);
                if (idx >= 0) setActiveIndex(idx);
              }}
              ariaLabel="Event categories"
              layoutId="events-mobile-chapter-tab"
              tone="light"
            />

            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={`mobile-cat-${activeCategory.slug}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.3, ease: LUXURY_EASE }}
                className="mt-4 border border-ink/14 bg-linen/50"
              >
                <Link
                  to="/events/$category"
                  params={{ category: activeCategory.slug }}
                  className="block aspect-[16/10] w-full overflow-hidden bg-ink"
                >
                  <img
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: activeMedia.objectPosition }}
                    className={`editorial-photo h-full w-full object-cover ${activeMedia.scaleClass ?? ""}`}
                  />
                </Link>

                <div className="p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="t-num text-[10.5px] font-medium uppercase tracking-[0.16em] text-antique-gold">
                      CHAPTER {activeCategory.number}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-ink/55">
                      {activeCountLabel}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-[1.55rem] leading-tight text-ink">
                    {activeCategory.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-ink/75">
                    {activeCategory.tileDescription}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <Link
                      to="/events/$category"
                      params={{ category: activeCategory.slug }}
                      className="t-button inline-flex min-h-[44px] flex-1 items-center justify-between gap-2 bg-ink px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-antique-gold hover:text-ink"
                    >
                      <span>Explore {activeCategory.name}</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous event category"
                        onClick={() =>
                          setActiveIndex(
                            (indexState.index - 1 + eventCategories.length) %
                              eventCategories.length,
                          )
                        }
                        className="inline-flex size-11 cursor-pointer items-center justify-center border border-ink/18 text-ink"
                      >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next event category"
                        onClick={() =>
                          setActiveIndex((indexState.index + 1) % eventCategories.length)
                        }
                        className="inline-flex size-11 cursor-pointer items-center justify-center border border-ink/18 text-ink"
                      >
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>

            {/* Quick 2-column category link directory */}
            <div className="mt-4 grid grid-cols-2 gap-1.5">
              {eventCategories.map((cat) => (
                <Link
                  key={`mob-cat-link-${cat.slug}`}
                  to="/events/$category"
                  params={{ category: cat.slug }}
                  className="flex min-h-[44px] items-center justify-between gap-2 border border-ink/12 bg-ivory px-3 py-2 text-left transition-colors hover:border-antique-gold"
                >
                  <span className="flex min-w-0 items-baseline gap-2">
                    <span className="t-num shrink-0 text-[10px] text-antique-gold">
                      {cat.number}
                    </span>
                    <span className="truncate font-display text-[0.95rem] text-ink">
                      {cat.name}
                    </span>
                  </span>
                  <ArrowRight className="size-3 shrink-0 text-antique-gold" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 · CLEAN SINGLE KITCHEN PHILOSOPHY BAND */}
      <EditorialFoodIntroSection
        id="events-intro"
        eyebrow={eventsLandingCopy.intro.eyebrow}
        headline={eventsLandingCopy.intro.headline}
        paragraphs={[eventsLandingCopy.intro.paragraphs[0], eventsLandingCopy.intro.paragraphs[2]]}
        photo={EVENTS_LANDING_FOOD_MEDIA.introPortrait}
        plaqueText={EVENTS_LANDING_FOOD_MEDIA.introPlaque}
        theme="dark"
      />

      {/* 04 · ARCHITECTURAL MILESTONE PROOF BAR + CLEAN SPLIT FAQ */}
      <EventFaqWithProofSection
        eyebrow={eventsLandingCopy.faq.eyebrow}
        headline={eventsLandingCopy.faq.headline}
        items={eventsLandingCopy.faq.items}
        metrics={[
          {
            value: 45,
            suffix: "+",
            label: "Years",
            note: "Four decades of family-led hospitality",
          },
          {
            value: 5000,
            suffix: "+",
            label: "Events",
            note: "Served across Mumbai and destination venues",
          },
        ]}
      />

      {/* 05 · CLOSING BAND */}
      <EventEditorialClosingBand
        eyebrow={eventsLandingCopy.closing.eyebrow}
        prefix="Hospitality with care, crafted for every"
        words={["wedding.", "conference.", "private dinner.", "destination.", "occasion."]}
        body={eventsLandingCopy.closing.body}
        ctaLabel={eventsLandingCopy.closing.ctaLabel}
      />
    </>
  );
}
