import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import {
  EditorialFoodIntroSection,
  EventEditorialClosingBand,
  EventFaqWithProofSection,
  EventsCenteredHero,
  FoodForwardGalleryRibbon,
} from "@/components/events/EventEditorialComponents";
import {
  LUXURY_EASE,
  LuxuryReveal,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { MobileStickyStack } from "@/components/mobile-scroll-choreography";
import { getEditorialIndexState } from "@/lib/editorial-layouts";
import { eventCategories, eventsLandingCopy, type EventCategorySlug } from "@/lib/events-data";
import { EVENTS_LANDING_FOOD_MEDIA } from "@/lib/events-editorial-media";

const EVENT_CATEGORY_CARD_MEDIA: Record<
  EventCategorySlug,
  { src: string; alt: string; objectPosition: string; scaleClass?: string }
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
 * Main /events landing page — Awwwards editorial luxury architecture:
 * 01. Cinema-Poster Full-Bleed Atmospheric Hero (Dark Obsidian)
 * 02. Interactive Sticky Split Editorial Index (Warm Limestone) — giant numbered
 *     typographic chapter rows on left paired with a sticky museum-scale Live Cinema
 *     Frame & 6-plate filmstrip showcasing all 6 user-uploaded event photographs
 * 03. Moody Dark Obsidian Culinary Philosophy Diptych (Parallax Dual-Speed Frames)
 * 04. Asymmetric 7/5 & 5/7 Editorial Culinary Contact Spread (Warm Stone)
 * 05. Obsidian Milestone Proof Bar + Clean Sticky 4/8 Split FAQ
 * 06. Signature Dark Obsidian Typewriter Closing Band
 */
export function EventsLandingView() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const indexState = getEditorialIndexState(activeIndex, eventCategories.length);
  const activeCategory = eventCategories[indexState.index] ?? eventCategories[0]!;
  const activeMedia = EVENT_CATEGORY_CARD_MEDIA[activeCategory.slug];
  const activeCountLabel =
    activeCategory.occasions.length > 0
      ? `${String(activeCategory.occasions.length).padStart(2, "0")} Curated Formats`
      : "Multi-Day Travel";

  return (
    <>
      {/* 01 · FULL-BLEED CINEMA-POSTER HOSPITALITY HERO */}
      <EventsCenteredHero
        eyebrow="DIAMOND EVENTS"
        headlineLines={["Making every occasion", "worth remembering"]}
        standfirst="From intimate gatherings and grand weddings to corporate events, every occasion receives the same care and attention."
        backdrop={EVENTS_LANDING_FOOD_MEDIA.heroBackdrop}
        dishSpotlight={EVENTS_LANDING_FOOD_MEDIA.heroDishSpotlight}
        ctaLabel={eventsLandingCopy.closing.ctaLabel}
        scrollTargetId="explore-occasions"
      />

      {/* 02 · INTERACTIVE STICKY SPLIT EDITORIAL INDEX */}
      <section
        id="explore-occasions"
        data-header-theme="light"
        data-testid="events-editorial-index"
        className="scroll-mt-32 overflow-x-clip border-t border-ink/10 bg-ivory py-14 text-ink md:py-32 lg:py-36"
      >
        <div className="editorial-grid">
          {/* Editorial Section Opener */}
          <div className="grid items-end gap-4 pb-7 lg:grid-cols-12 lg:gap-8 lg:pb-20">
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
            {/* Left 6 cols: Monumental Hover/Focus Chapter List */}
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
                      className="group relative block border-b border-ink/10 py-7 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                    >
                      {/* Animated top gold hairline cue when active */}
                      {isActive ? (
                        <motion.span
                          layoutId="events-index-active-line"
                          transition={{ duration: 0.42, ease: LUXURY_EASE }}
                          className="pointer-events-none absolute inset-x-0 top-[-1px] h-[2px] bg-antique-gold"
                        />
                      ) : null}

                      <div className="flex items-baseline justify-between gap-6">
                        <div className="flex items-baseline gap-6">
                          <span
                            className={`t-num text-xs tracking-[0.16em] transition-colors duration-300 ${
                              isActive ? "text-antique-gold" : "text-ink/45 group-hover:text-antique-gold"
                            }`}
                          >
                            {category.number}
                          </span>
                          <h3
                            className={`font-display text-[clamp(2.35rem,3.6vw,3.45rem)] font-normal leading-[1.04] tracking-[-0.02em] transition-all duration-400 ${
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
                          />
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {isActive ? (
                          <motion.div
                            key={`${category.slug}-excerpt`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.36, ease: LUXURY_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="mt-4 max-w-lg pl-11 text-[15px] leading-relaxed text-ink/72">
                              {category.tileDescription}
                            </p>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </Link>
                  );
                })}
              </div>

              {/* Subtle architectural reading footer under the index */}
              <div className="mt-8 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-ink/55">
                <span>Hover or select a chapter to preview</span>
                <span className="t-num text-antique-gold">{indexState.counterLabel}</span>
              </div>
            </div>

            {/* Right 6 cols: Sticky Museum-Scale Live Cinema Preview Frame + 6-Plate Filmstrip */}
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
                        : { opacity: 0, clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 }
                    }
                    animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.72, ease: LUXURY_EASE }}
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

                {/* Atmospheric vignette for crisp caption legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink/92 via-ink/42 to-transparent"
                />

                {/* Bottom obsidian editorial plaque */}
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
                      <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>

                  {/* Animated progress hairline */}
                  <div className="mt-5 h-px w-full bg-ivory/15">
                    <motion.div
                      initial={false}
                      animate={{ width: `${indexState.progressPercent}%` }}
                      transition={{ duration: 0.45, ease: LUXURY_EASE }}
                      className="h-full bg-gold"
                    />
                  </div>
                </div>
              </div>

              {/* 6-Frame Curated Filmstrip showing all 6 scenes immediately */}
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

          {/* MOBILE & TABLET (< 1024px): Sticky Overlapping Six-Chapter Card Stack */}
          <div className="lg:hidden">
            <MobileStickyStack
              items={eventCategories}
              getKey={(cat) => cat.slug}
              baseTop={80}
              offsetStep={10}
              cardGapClassName="mb-6"
              tone="light"
              showProgressBar
              renderCard={(category) => {
                const cardMedia = EVENT_CATEGORY_CARD_MEDIA[category.slug];
                const countLabel =
                  category.occasions.length > 0
                    ? `${category.occasions.length} Formats`
                    : "Multi-Day Travel";

                return (
                  <article className="overflow-hidden border border-ink/15 bg-linen shadow-[0_14px_34px_-16px_rgba(24,27,22,0.28)]">
                    <Link
                      to="/events/$category"
                      params={{ category: category.slug }}
                      className="group block active:scale-[0.99]"
                    >
                      <div className="flex items-baseline justify-between border-b border-ink/12 px-4 py-2.5">
                        <span className="t-num text-[10.5px] tracking-[0.16em] text-antique-gold">
                          CHAPTER {category.number}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.16em] text-ink/55">
                          {countLabel}
                        </span>
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                        <img
                          src={cardMedia.src}
                          alt={cardMedia.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          style={{ objectPosition: cardMedia.objectPosition }}
                          className={`editorial-photo h-full w-full object-cover ${cardMedia.scaleClass ?? ""}`}
                        />
                      </div>

                      <div className="px-4 py-3.5">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-display text-[1.6rem] font-normal leading-tight tracking-[-0.015em] text-ink">
                            {category.name}
                          </h3>
                          <ArrowRight className="size-4 shrink-0 text-antique-gold" />
                        </div>
                        <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-ink/72">
                          {category.tileDescription}
                        </p>
                      </div>
                    </Link>
                  </article>
                );
              }}
            />
          </div>
        </div>
      </section>

      {/* 03 · CLEAN SINGLE-IMAGE + TEXT EDITORIAL INTRO */}
      <EditorialFoodIntroSection
        id="events-intro"
        eyebrow={eventsLandingCopy.intro.eyebrow}
        headline={eventsLandingCopy.intro.headline}
        paragraphs={[eventsLandingCopy.intro.paragraphs[0], eventsLandingCopy.intro.paragraphs[2]]}
        photo={EVENTS_LANDING_FOOD_MEDIA.introPortrait}
        plaqueText={EVENTS_LANDING_FOOD_MEDIA.introPlaque}
        theme="dark"
      />

      {/* 04 · ASYMMETRIC EDITORIAL CULINARY CONTACT SPREAD */}
      <FoodForwardGalleryRibbon
        eyebrow="THE CRAFT ON THE PLATE"
        headline="The right flavours for every gathering"
        supporting="From slow-simmered heritage Indian classics and live chaat stations to crisp global small plates and handcrafted mithai, every menu is composed fresh for your occasion."
        photos={EVENTS_LANDING_FOOD_MEDIA.foodRibbon}
        surface="paper"
      />

      {/* 05 · ARCHITECTURAL MILESTONE PROOF BAR + CLEAN SPLIT FAQ */}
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

      {/* 06 · SIGNATURE DARK OBSIDIAN TYPEWRITER CLOSING BAND */}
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
