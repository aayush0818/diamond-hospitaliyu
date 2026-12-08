import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Compass,
  Expand,
  Minus,
  Plus,
  Sparkles,
  Utensils,
} from "lucide-react";
import { useCallback, useId, useState } from "react";
import { EventLightbox } from "@/components/events/EventLightbox";
import { eventMedia, type EventMediaAsset } from "@/lib/event-images";
import type {
  EventUnifiedTemplateData,
  TemplateHighlightPillar,
} from "@/lib/events-template-model";

function PillarIcon({ icon }: { icon: TemplateHighlightPillar["icon"] }) {
  const cls = "size-7 stroke-[1.35] text-[#65715C]";
  switch (icon) {
    case "utensils":
      return <Utensils className={cls} aria-hidden="true" />;
    case "clock":
      return <Clock className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    default:
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

/**
 * Sub-event editorial template reserved exclusively for Diamond Hospitality's
 * 27 individual occasion pages (/events/:category/:sub).
 *
 * Main /events and the 6 main category pages use their own bespoke layouts.
 *
 * Band Cadence:
 *   1. Overlapping Two-Photo Split Hero (#FAF8F3)
 *   2. The Occasion in Context — Interactive 01 Gathering / 02 Menu / 03 Rhythm with synced photography (#FAF8F3)
 *   3. Consolidated Food & Culinary Craft — "From the Diamond Kitchen" + 3 Diamond cuisine cards (#F4F0E8)
 *   4. Moments from the Occasion — Curated Event Atmosphere Photography Gallery + Lightbox (#FAF8F3)
 *   5. Centered Warm Paper Enquiry Band (#F4F0E8)
 *   6. Editorial Photo Left + Overlapping Deep Charcoal Statement Box + Narrative Right (#FAF8F3)
 *   7. Left Display Heading + Two Architectural Highlight Pillars Right (#FAF8F3)
 *   8. FAQ Accordion Left + Editorial Photo with Two Overlapping Olive & Charcoal Fact Blocks (#FAF8F3)
 *   9. Asymmetric Closing CTA Split Left + Full-Bleed Photo Right (#F4F0E8)
 */
export function EventUnifiedTemplate({ data }: { data: EventUnifiedTemplateData }) {
  const [activeOverviewIndex, setActiveOverviewIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const faqBaseId = useId();

  const heroBack = eventMedia[data.hero.backImageKey];
  const heroFront = eventMedia[data.hero.frontImageKey];
  const activeOverviewItem = data.overview.items[activeOverviewIndex] ?? data.overview.items[0];
  const activeOverviewMedia = eventMedia[activeOverviewItem.imageKey];
  const eventGalleryMedia: EventMediaAsset[] = data.eventGallery.images.map(
    (key) => eventMedia[key],
  );
  const approachMedia = eventMedia[data.approach.imageKey];
  const faqMedia = eventMedia[data.faq.imageKey];
  const closingMedia = eventMedia[data.closing.imageKey];

  const handleCloseLightbox = useCallback(() => setLightboxIndex(null), []);
  const handleStepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((curr) =>
        curr === null ? null : (curr + delta + eventGalleryMedia.length) % eventGalleryMedia.length,
      );
    },
    [eventGalleryMedia.length],
  );

  return (
    <div className="bg-[#FAF8F3] text-[#252A23]">
      {/* =====================================================================
       * BAND 1: OVERLAPPING TWO-PHOTO SPLIT HERO (#FAF8F3 Softwhite)
       * ===================================================================== */}
      <section
        data-header-theme="light"
        className="bg-[#FAF8F3] pb-16 pt-24 text-[#252A23] md:pb-24 md:pt-30 lg:pt-32"
      >
        <div className="editorial-grid">
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A5046] md:mb-9"
          >
            {data.breadcrumbs.map((item, idx) => {
              const isLast = idx === data.breadcrumbs.length - 1;
              return (
                <span key={item.label} className="inline-flex items-center gap-2.5">
                  {idx > 0 ? (
                    <span aria-hidden="true" className="text-[#252A23]/30">
                      /
                    </span>
                  ) : null}
                  {item.to && !isLast ? (
                    <Link
                      to={item.to}
                      params={item.params as never}
                      className="transition-colors hover:text-[#7A382B]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-[#7A382B]">{item.label}</span>
                  )}
                </span>
              );
            })}
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left 6 cols: Signature stepped overlapping two-photo composition */}
            <div className="relative lg:col-span-6">
              <div className="relative pb-12 pr-6 sm:pb-16 sm:pr-10">
                <div className="aspect-[3/4] w-[72%] overflow-hidden bg-[#161915]">
                  <img
                    src={heroBack.src}
                    alt={heroBack.alt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${heroBack.objectPosition ?? "object-center"}`}
                  />
                </div>
                <div className="relative z-10 -mt-[46%] ml-auto aspect-[4/4.3] w-[58%] overflow-hidden bg-[#161915] shadow-[0_24px_60px_rgba(22,25,21,0.14)]">
                  <img
                    src={heroFront.src}
                    alt={heroFront.alt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${heroFront.objectPosition ?? "object-center"}`}
                  />
                </div>
              </div>
            </div>

            {/* Right 6 cols: Eyebrow, Display H1, 2 Paragraphs, Olive Rectangular CTA */}
            <div className="lg:col-span-6 lg:pl-6">
              <p className="eyebrow text-[#65715C]">{data.hero.eyebrow}</p>
              <h1 className="display-xl mt-5 text-balance text-[#252A23]">{data.hero.headline}</h1>
              <div className="mt-7 max-w-[540px] space-y-5 text-[#4A5046]">
                <p className="t-body leading-[1.8]">{data.hero.paragraphs[0]}</p>
                <p className="t-body leading-[1.8]">{data.hero.paragraphs[1]}</p>
              </div>
              <div className="mt-9">
                <Link
                  to={data.hero.cta.to}
                  search={data.hero.cta.search}
                  className="inline-flex min-h-[48px] items-center gap-3 bg-[#65715C] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] transition-colors duration-200 hover:bg-[#252A23] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65715C]"
                >
                  <span>{data.hero.cta.label}</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 2: THE OCCASION IN CONTEXT (01 GATHERING / 02 MENU / 03 RHYTHM)
       * Dedicated photography for all three pillars synced with interactive rows
       * ===================================================================== */}
      <section
        data-header-theme="light"
        data-testid="occasion-context-section"
        className="border-t border-[#252A23]/10 bg-[#FAF8F3] py-18 text-[#252A23] md:py-28"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="eyebrow text-[#65715C]">{data.overview.eyebrow}</p>
              <h2 className="display-lg mt-4 text-balance text-[#252A23]">
                {data.overview.headline}
              </h2>
            </div>

            <div className="space-y-4 text-[#4A5046] lg:col-span-6 lg:col-start-7">
              <p className="t-body leading-[1.8]">{data.overview.paragraphs[0]}</p>
              <p className="t-body leading-[1.8]">{data.overview.paragraphs[1]}</p>
            </div>
          </div>

          <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
            {/* Left 6 cols: Synchronized active photograph + 3-point photo selector strip */}
            <div className="lg:col-span-6">
              <figure>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915]">
                  <img
                    key={activeOverviewItem.imageKey}
                    src={activeOverviewMedia.src}
                    alt={activeOverviewMedia.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-opacity duration-500 ${
                      activeOverviewMedia.objectPosition ?? "object-center"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#161915]/78 via-[#161915]/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-3 px-5 py-4 text-[#FAF8F3]">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C1984C]">
                      {activeOverviewItem.number} · {activeOverviewItem.title}
                    </span>
                  </div>
                </div>
                <figcaption className="mt-3 text-xs leading-relaxed tracking-[0.02em] text-[#4A5046]">
                  {activeOverviewMedia.caption ??
                    activeOverviewItem.caption ??
                    activeOverviewMedia.alt}
                </figcaption>
              </figure>

              {/* All 3 points visible simultaneously as interactive photographic thumbnails */}
              <div className="mt-5 grid grid-cols-3 gap-3 sm:gap-4">
                {data.overview.items.map((item, idx) => {
                  const thumb = eventMedia[item.imageKey];
                  const isSelected = activeOverviewIndex === idx;
                  return (
                    <button
                      key={item.number}
                      type="button"
                      onClick={() => setActiveOverviewIndex(idx)}
                      aria-pressed={isSelected}
                      className={`group cursor-pointer text-left transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65715C] ${
                        isSelected ? "opacity-100" : "opacity-68 hover:opacity-100"
                      }`}
                    >
                      <div
                        className={`relative aspect-[4/3] w-full overflow-hidden bg-[#161915] border-b-2 transition-colors ${
                          isSelected ? "border-[#65715C]" : "border-transparent"
                        }`}
                      >
                        <img
                          src={thumb.src}
                          alt={thumb.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                            thumb.objectPosition ?? "object-center"
                          }`}
                        />
                      </div>
                      <p className="mt-2 flex items-baseline gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em]">
                        <span className={isSelected ? "text-[#7A382B]" : "text-[#65715C]"}>
                          {item.number}
                        </span>
                        <span className="truncate text-[#252A23]">{item.title}</span>
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 6 cols: Interactive 01. / 02. / 03. editorial accordion rows */}
            <div className="lg:col-span-6 lg:pl-4">
              <ol className="divide-y divide-[#252A23]/14 border-y border-[#252A23]/14">
                {data.overview.items.map((item, idx) => {
                  const isSelected = activeOverviewIndex === idx;
                  return (
                    <li key={item.number}>
                      <button
                        type="button"
                        onClick={() => setActiveOverviewIndex(idx)}
                        aria-expanded={isSelected}
                        className="group flex w-full cursor-pointer items-baseline gap-5 py-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65715C]"
                      >
                        <span
                          className={`font-display text-xl tabular-nums transition-colors ${
                            isSelected ? "text-[#7A382B]" : "text-[#65715C]"
                          }`}
                        >
                          {item.number}.
                        </span>
                        <span className="flex-1">
                          <span
                            className={`block font-display text-xl uppercase tracking-[0.06em] transition-colors md:text-2xl ${
                              isSelected
                                ? "text-[#252A23]"
                                : "text-[#252A23]/72 group-hover:text-[#252A23]"
                            }`}
                          >
                            {item.title}
                          </span>
                          <span
                            className={`mt-3 block text-sm leading-[1.78] transition-colors md:text-[15px] ${
                              isSelected ? "text-[#4A5046]" : "line-clamp-2 text-[#4A5046]/72"
                            }`}
                          >
                            {item.body}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 3: CONSOLIDATED FOOD SECTION — FROM THE DIAMOND KITCHEN (#F4F0E8)
       * Combines culinary narrative, Menu CTA, and Diamond's own food photography
       * ===================================================================== */}
      <section
        data-header-theme="light"
        data-testid="occasion-food-section"
        className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28"
      >
        <div className="editorial-grid">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="eyebrow text-[#65715C]">{data.foodSection.eyebrow}</p>
              <h2 className="display-lg mt-4 text-balance text-[#252A23]">
                {data.foodSection.headline}
              </h2>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-5 text-[#4A5046]">
                <p className="t-body leading-[1.8]">{data.foodSection.paragraphs[0]}</p>
                <p className="t-body leading-[1.8]">{data.foodSection.paragraphs[1]}</p>
              </div>
              <div className="mt-8">
                <Link
                  to={data.foodSection.linkTo}
                  className="group inline-flex min-h-[44px] items-center gap-2.5 border-b-2 border-[#252A23] pb-1 font-display text-base font-medium text-[#252A23] transition-colors hover:border-[#7A382B] hover:text-[#7A382B]"
                >
                  <span>{data.foodSection.linkLabel}</span>
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* 3 Diamond Cuisine Directions showcasing Diamond's own food photography */}
          <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {data.foodSection.tiles.map((tile) => {
              const tileMedia = eventMedia[tile.imageKey];
              const cardBody = (
                <>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#161915]">
                    <img
                      src={tileMedia.src}
                      alt={tileMedia.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-600 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04] ${
                        tileMedia.objectPosition ?? "object-center"
                      }`}
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-[#252A23]/14 pt-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-sm tabular-nums text-[#65715C]">
                        {tile.number}
                      </span>
                      <h3 className="font-display text-xl text-[#252A23] transition-colors group-hover:text-[#7A382B]">
                        {tile.title}
                      </h3>
                    </div>
                    {tile.to ? (
                      <ArrowRight className="size-3.5 shrink-0 text-[#65715C] transition-transform duration-200 group-hover:translate-x-1" />
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5046]">{tile.subtitle}</p>
                </>
              );

              if (tile.to) {
                return (
                  <Link
                    key={tile.id}
                    to={tile.to}
                    params={tile.params as never}
                    hash={tile.hash}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65715C]"
                  >
                    {cardBody}
                  </Link>
                );
              }

              return (
                <div key={tile.id} className="group block">
                  {cardBody}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 4: DEDICATED EVENT PHOTOGRAPHY SHOWCASE (#FAF8F3 Softwhite)
       * Curated editorial event atmosphere images with interactive Lightbox
       * ===================================================================== */}
      <section
        data-header-theme="light"
        data-testid="occasion-event-gallery"
        className="bg-[#FAF8F3] py-20 text-[#252A23] md:py-28"
      >
        <div className="editorial-grid">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="eyebrow text-[#65715C]">{data.eventGallery.eyebrow}</p>
              <h2 className="display-lg mt-4 text-balance text-[#252A23]">
                {data.eventGallery.headline}
              </h2>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-4 text-[#4A5046]">
                <p className="t-body leading-[1.8]">{data.eventGallery.paragraphs[0]}</p>
                <p className="t-body leading-[1.8]">{data.eventGallery.paragraphs[1]}</p>
              </div>
              <div className="mt-7">
                <Link
                  to={data.eventGallery.linkTo}
                  className="group inline-flex min-h-[44px] items-center gap-2.5 border-b-2 border-[#252A23] pb-1 font-display text-base font-medium text-[#252A23] transition-colors hover:border-[#7A382B] hover:text-[#7A382B]"
                >
                  <span>{data.eventGallery.linkLabel}</span>
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Staggered 3-photo event atmosphere strip: Left 4:5 portrait, Center 4:3 wide, Right 4:5 portrait */}
          <div className="mt-14 grid grid-cols-1 items-center gap-6 md:mt-18 md:grid-cols-12 md:gap-8">
            {eventGalleryMedia.map((media, idx) => {
              const isCenter = idx === 1;
              return (
                <figure key={`${media.src}-${idx}`} className="md:col-span-4">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View ${media.caption ?? media.alt} larger`}
                    className={`group relative block w-full cursor-pointer overflow-hidden bg-[#161915] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65715C] ${
                      isCenter ? "aspect-[4/3]" : "aspect-[4/5]"
                    }`}
                  >
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.035] ${
                        media.objectPosition ?? "object-center"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3.5 top-3.5 flex size-8 items-center justify-center bg-[#161915]/65 text-[#FAF8F3] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <Expand className="size-3.5" />
                    </span>
                  </button>
                  {media.caption ? (
                    <figcaption className="mt-3 text-xs tracking-[0.02em] text-[#4A5046]">
                      {media.caption}
                    </figcaption>
                  ) : null}
                </figure>
              );
            })}
          </div>
        </div>

        <EventLightbox
          items={eventGalleryMedia}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onStep={handleStepLightbox}
        />
      </section>

      {/* =====================================================================
       * BAND 5: CENTERED WARM PAPER ENQUIRY STATEMENT BAND (#F4F0E8)
       * ===================================================================== */}
      <section data-header-theme="light" className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28">
        <div className="editorial-grid flex flex-col items-center text-center">
          <p className="eyebrow text-[#65715C]">{data.midCta.eyebrow}</p>
          <h2 className="display-lg mt-5 max-w-3xl text-balance text-[#252A23]">
            {data.midCta.headline}
          </h2>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
            <Link
              to={data.midCta.cta.to}
              search={data.midCta.cta.search}
              className="inline-flex min-h-[48px] items-center gap-3 bg-[#65715C] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F3] transition-colors duration-200 hover:bg-[#252A23] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65715C]"
            >
              <span>{data.midCta.cta.label}</span>
              <ArrowRight className="size-3.5" />
            </Link>
            {data.midCta.secondaryLink ? (
              <Link
                to={data.midCta.secondaryLink.to}
                className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#252A23]/40 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#252A23] transition-colors hover:border-[#7A382B] hover:text-[#7A382B]"
              >
                <span>{data.midCta.secondaryLink.label}</span>
                <ArrowRight className="size-3.5" />
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 6: PHOTO LEFT WITH OVERLAPPING DEEP CHARCOAL STATEMENT BOX
       * ===================================================================== */}
      <section data-header-theme="light" className="bg-[#FAF8F3] py-20 text-[#252A23] md:py-28">
        <div className="editorial-grid grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="aspect-[4/4.6] w-full overflow-hidden bg-[#161915] sm:w-[86%]">
                <img
                  src={approachMedia.src}
                  alt={approachMedia.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${approachMedia.objectPosition ?? "object-center"}`}
                />
              </div>
              <div className="relative z-10 -mt-12 ml-auto w-[86%] bg-[#161915] p-7 text-[#FAF8F3] shadow-[0_24px_54px_rgba(22,25,21,0.18)] sm:-mt-28 sm:w-[58%] sm:p-9">
                <p className="font-display text-2xl leading-[1.22] text-[#FAF8F3] md:text-[1.7rem]">
                  {data.approach.overlayStatement}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <p className="eyebrow text-[#65715C]">{data.approach.eyebrow}</p>
            <h2 className="display-lg mt-4 text-balance text-[#252A23]">
              {data.approach.headline}
            </h2>
            <div className="mt-7 max-w-[540px] space-y-5 text-[#4A5046]">
              <p className="t-body leading-[1.8]">{data.approach.paragraphs[0]}</p>
              <p className="t-body leading-[1.8]">{data.approach.paragraphs[1]}</p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 7: LEFT DISPLAY HEADING + TWO ARCHITECTURAL HIGHLIGHT PILLARS
       * ===================================================================== */}
      <section
        data-header-theme="light"
        className="border-t border-[#252A23]/10 bg-[#FAF8F3] py-18 text-[#252A23] md:py-24"
      >
        <div className="editorial-grid grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#65715C]">{data.highlights.eyebrow}</p>
            <h2 className="display-lg mt-4 text-balance text-[#252A23]">
              {data.highlights.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-7 lg:pt-4">
            {data.highlights.pillars.map((pillar) => (
              <div key={pillar.title} className="space-y-4">
                <PillarIcon icon={pillar.icon} />
                <h3 className="font-display text-lg uppercase tracking-[0.06em] text-[#252A23]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-[1.75] text-[#4A5046] md:text-[15px]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 8: FAQ ACCORDION LEFT + PHOTO WITH TWO OVERLAPPING FACT BLOCKS
       * ===================================================================== */}
      <section data-header-theme="light" className="bg-[#FAF8F3] py-20 text-[#252A23] md:py-28">
        <div className="editorial-grid grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#65715C]">{data.faq.eyebrow}</p>
            <h2 className="display-lg mt-4 text-balance text-[#252A23]">{data.faq.headline}</h2>

            <div className="mt-9 divide-y divide-[#252A23]/14 border-y border-[#252A23]/14">
              {data.faq.items.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const buttonId = `${faqBaseId}-btn-${idx}`;
                const panelId = `${faqBaseId}-panel-${idx}`;
                return (
                  <div key={item.question}>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex min-h-[56px] w-full cursor-pointer items-center gap-4 py-5 text-left transition-colors hover:text-[#7A382B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65715C]"
                    >
                      <span className="shrink-0 text-[#65715C]">
                        {isOpen ? (
                          <Minus className="size-4" aria-hidden="true" />
                        ) : (
                          <Plus className="size-4" aria-hidden="true" />
                        )}
                      </span>
                      <span className="font-display text-lg text-[#252A23] md:text-xl">
                        {item.question}
                      </span>
                    </button>
                    {isOpen ? (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pl-8 pr-2"
                      >
                        <p className="text-sm leading-[1.8] text-[#4A5046] md:text-[15px]">
                          {item.answer}
                        </p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="ml-auto aspect-[4/4.5] w-full overflow-hidden bg-[#161915] sm:w-[82%]">
                <img
                  src={faqMedia.src}
                  alt={faqMedia.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${faqMedia.objectPosition ?? "object-center"}`}
                />
              </div>

              <div className="relative z-10 -mt-12 grid grid-cols-2 gap-4 sm:-mt-28 sm:mr-8 sm:max-w-[460px]">
                <div className="bg-[#65715C] p-6 text-[#FAF8F3] shadow-[0_20px_48px_rgba(22,25,21,0.16)] md:p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4F0E8]/85">
                    {data.faq.factLeft.label}
                  </p>
                  <p className="mt-3 font-display text-4xl font-normal tabular-nums leading-none md:text-5xl">
                    {data.faq.factLeft.value}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#F4F0E8]/85">
                    {data.faq.factLeft.caption}
                  </p>
                </div>

                <div className="bg-[#161915] p-6 text-[#FAF8F3] shadow-[0_20px_48px_rgba(22,25,21,0.2)] md:p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C1984C]">
                    {data.faq.factRight.label}
                  </p>
                  <p className="mt-3 font-display text-4xl font-normal tabular-nums leading-none md:text-5xl">
                    {data.faq.factRight.value}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#F4F0E8]/80">
                    {data.faq.factRight.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 9: ASYMMETRIC CLOSING CTA SPLIT LEFT + FULL-BLEED PHOTO RIGHT
       * ===================================================================== */}
      <section data-header-theme="light" className="bg-[#F4F0E8] text-[#252A23]">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-18 sm:px-10 md:px-14 lg:col-span-6 lg:py-24 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16">
            <h2 className="display-lg text-balance text-[#252A23]">{data.closing.headline}</h2>
            <p className="t-body mt-5 max-w-[490px] leading-[1.8] text-[#4A5046]">
              {data.closing.body}
            </p>
            <div className="mt-9">
              <Link
                to={data.closing.cta.to}
                search={data.closing.cta.search}
                className="inline-flex min-h-[48px] items-center gap-3 bg-[#65715C] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] transition-colors duration-200 hover:bg-[#252A23] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65715C]"
              >
                <span>{data.closing.cta.label}</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[300px] overflow-hidden bg-[#161915] sm:min-h-[380px] lg:col-span-6 lg:min-h-[460px]">
            <img
              src={closingMedia.src}
              alt={closingMedia.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover ${closingMedia.objectPosition ?? "object-center"}`}
            />
          </div>
        </div>
      </section>

      {/* Quiet hairline adjacent page navigation strip above SiteFooter */}
      {data.footerNav.length > 0 ? (
        <nav
          aria-label="Related event pages"
          data-header-theme="light"
          className="border-t border-[#252A23]/12 bg-[#FAF8F3] py-8 text-[#252A23]"
        >
          <div className="editorial-grid flex flex-wrap items-center justify-between gap-6">
            {data.footerNav.map((item) => (
              <Link
                key={`${item.direction}-${item.label}`}
                to={item.to}
                params={item.params as never}
                className={`group inline-flex min-h-[44px] items-center gap-3 transition-colors hover:text-[#7A382B] ${
                  item.direction === "Next" ? "ml-auto text-right" : ""
                }`}
              >
                {item.direction === "Previous" ? (
                  <ArrowLeft className="size-3.5 text-[#65715C] transition-transform group-hover:-translate-x-1" />
                ) : null}
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#65715C]">
                    {item.direction}
                  </span>
                  <span className="font-display text-lg text-[#252A23] group-hover:text-[#7A382B]">
                    {item.label}
                  </span>
                </span>
                {item.direction === "Next" ? (
                  <ArrowRight className="size-3.5 text-[#65715C] transition-transform group-hover:translate-x-1" />
                ) : null}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </div>
  );
}
