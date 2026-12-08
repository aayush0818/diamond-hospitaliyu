import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Heading } from "@/components/internal";
import { AdjacentCategoryNav, StickyOccasionNav } from "@/components/events/EventCategoryNav";
import { EventEnquiryBand } from "@/components/events/EventEnquiryBand";
import { EventFaqSection } from "@/components/events/EventFaqSection";
import { EventGalleryMosaic } from "@/components/events/EventGalleryMosaic";
import { EventHero } from "@/components/events/EventHero";
import { EventJourneyTimeline } from "@/components/events/EventJourneyTimeline";
import { EventMenuConnection } from "@/components/events/EventMenuConnection";
import { EventChapterFeature } from "@/components/events/EventVisualBlocks";
import { useOccasionScrollSpy } from "@/components/events/categories/useOccasionScrollSpy";
import { eventMedia } from "@/lib/event-images";
import {
  buildContactHref,
  getAdjacentCategories,
  type EventCategoryData,
  type OccasionData,
} from "@/lib/events-data";
import {
  categoryMenuLinks,
  corporateProgrammeTimeline,
  getOccasionVisualConfig,
} from "@/lib/events-visuals";

function ContrastingPairChapters({
  left,
  right,
  leftSpan = "lg:col-span-7",
  rightSpan = "lg:col-span-5",
}: {
  left: OccasionData;
  right: OccasionData;
  leftSpan?: string;
  rightSpan?: string;
}) {
  const leftCfg = getOccasionVisualConfig("corporate", left.slug);
  const rightCfg = getOccasionVisualConfig("corporate", right.slug);
  const leftMedia = eventMedia[leftCfg.heroImageOverride ?? left.heroImageKey];
  const rightMedia = eventMedia[rightCfg.heroImageOverride ?? right.heroImageKey];

  return (
    <div className="grid gap-10 border-t border-[#252A23]/14 py-14 md:py-20 lg:grid-cols-12 lg:gap-10">
      {[
        { occ: left, media: leftMedia, span: leftSpan, imgH: "lg:h-[460px]" },
        { occ: right, media: rightMedia, span: rightSpan, imgH: "lg:h-[380px]" },
      ].map(({ occ, media, span, imgH }, i) => (
        <article
          key={occ.slug}
          id={`occasion-${occ.slug}`}
          data-occasion-section={occ.slug}
          className={`scroll-mt-24 flex flex-col justify-between ${span} ${
            i === 1 ? "lg:pt-12" : ""
          }`}
        >
          <div>
            <div
              className={`relative aspect-[4/3] w-full overflow-hidden bg-[#161915] ${imgH} lg:aspect-auto`}
            >
              <img
                src={media.src}
                alt={media.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-[650ms] hover:scale-[1.03]"
              />
            </div>
            <div className="mt-6 flex items-baseline gap-3.5">
              <span className="font-display text-3xl font-medium tabular-nums text-[#9E7832]">
                {occ.number}
              </span>
              <span className="eyebrow text-[#7A382B]">{occ.title}</span>
            </div>
            <h3 className="display-lg mt-3 text-[#252A23]">{occ.categoryHeadline}</h3>
            <p className="t-body mt-4 text-[#4A5046]">{occ.categoryDescription}</p>
          </div>
          <Link
            to="/events/$category/$sub"
            params={{ category: "corporate", sub: occ.slug }}
            className="group mt-6 inline-flex min-h-[44px] items-center gap-3 self-start border-b border-[#9E7832] pb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#252A23] transition-colors hover:border-[#7A382B] hover:text-[#7A382B]"
          >
            <span>Explore {occ.title}</span>
            <ArrowRight className="size-3.5 text-[#9E7832] transition-transform group-hover:translate-x-1" />
          </Link>
        </article>
      ))}
    </div>
  );
}

export function CorporateCategoryView({ category }: { category: EventCategoryData }) {
  const chaptersRef = useRef<HTMLElement>(null);
  const { activeSlug, jumpTo } = useOccasionScrollSpy(
    chaptersRef,
    category.slug,
    category.occasions,
  );
  const { prev, next } = getAdjacentCategories(category.slug);
  const contactTarget = buildContactHref("corporate");

  // Access the 9 corporate occasions in exact approved order
  const [
    productLaunches,
    brandActivations,
    annualMeets,
    awardNights,
    conferences,
    townHalls,
    boardroomDinners,
    teamCelebrations,
    institutionalGatherings,
  ] = category.occasions;

  const conferenceConfig = getOccasionVisualConfig("corporate", "conferences");

  return (
    <>
      {/* 1. STRUCTURED CORPORATE HERO */}
      <EventHero
        variant="panoramic"
        eyebrow={category.eyebrow}
        headlineLines={category.heroLines}
        mobileHeadlineLines={category.heroMobileLines}
        standfirst={category.heroSupporting}
        imageKey="corporate-main"
        breadcrumbs={[
          { label: "Events", to: "/events" },
          { label: `${category.number} · ${category.name}` },
        ]}
        cta={{
          label: "Discuss your corporate event",
          to: contactTarget.to,
          search: contactTarget.search,
        }}
        scrollTargetId="corporate-index"
        scrollLabel="Explore 9 formats"
      />

      {/* 2. CORPORATE EVENT INDEX (Structured Numbered Two-Row Index with Photographic Previews) */}
      <section
        id="corporate-index"
        data-header-theme="light"
        className="bg-[#FAF8F3] py-16 text-[#252A23] md:py-22"
      >
        <div className="editorial-grid">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#252A23]/14 pb-6">
            <div>
              <p className="eyebrow text-[#7A382B]">CORPORATE FORMAT INDEX</p>
              <h2 className="t-h2 mt-2 text-[#252A23]">Nine ways organisations gather.</h2>
            </div>
            <span className="t-num text-xs uppercase tracking-[0.14em] text-[#4A5046]">
              01 — 09
            </span>
          </div>

          <ol className="mt-6 grid grid-cols-1 divide-y divide-[#252A23]/12 border-b border-[#252A23]/14 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5">
            {category.occasions.map((occ) => {
              const cfg = getOccasionVisualConfig("corporate", occ.slug);
              const thumb = eventMedia[cfg.heroImageOverride ?? occ.heroImageKey];
              return (
                <li key={occ.slug} className="border-[#252A23]/12 py-4 sm:border-b sm:pr-5 lg:py-5">
                  <button
                    type="button"
                    onClick={() => jumpTo(occ.slug)}
                    className="group flex w-full cursor-pointer items-center gap-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7832]"
                  >
                    <div className="relative h-14 w-16 shrink-0 overflow-hidden bg-[#161915]">
                      <img
                        src={thumb.src}
                        alt={thumb.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="t-num block text-[11px] text-[#9E7832]">{occ.number}</span>
                      <span className="mt-0.5 block font-display text-lg leading-tight text-[#252A23] transition-colors group-hover:text-[#7A382B]">
                        {occ.title}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 3. CORPORATE INTRODUCTION (Clean Two-Column Composition) */}
      <section data-header-theme="light" className="bg-[#F4F0E8] py-18 text-[#252A23] md:py-24">
        <div className="editorial-grid grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#7A382B]">{category.introEyebrow}</p>
            <Heading className="mt-4 text-[#252A23]" lines={[category.introHeadline]} />
          </div>
          <div data-reveal="" className="space-y-5 text-[#4A5046] lg:col-span-6 lg:col-start-7">
            {category.introParagraphs.map((p) => (
              <p key={p} className="t-body">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STICKY OCCASION NAV */}
      <StickyOccasionNav
        categoryName={category.name}
        occasions={category.occasions}
        activeSlug={activeSlug}
        onSelect={jumpTo}
      />

      {/* 5. EXACT SECTION 05B CORPORATE EVENT FEATURES */}
      <section
        ref={chaptersRef}
        id="category-occasions"
        data-header-theme="light"
        className="bg-[#FAF8F3] py-14 text-[#252A23] md:py-20"
      >
        <div className="editorial-grid">
          {/* 01 Product Launches: Large Panoramic Feature */}
          {productLaunches ? (
            <EventChapterFeature
              categorySlug="corporate"
              occasion={productLaunches}
              variant="panoramic-below"
            />
          ) : null}

          {/* 02 Brand Activations & 03 Annual Meets: Two contrasting side-by-side chapters */}
          {brandActivations && annualMeets ? (
            <ContrastingPairChapters left={brandActivations} right={annualMeets} />
          ) : null}

          {/* 04 Award Nights: Dark full-width photographic section */}
          {awardNights ? (
            <EventChapterFeature
              categorySlug="corporate"
              occasion={awardNights}
              variant="full-bleed-dark"
            />
          ) : null}

          {/* 05 Conferences: Image-led content with embedded horizontal programme timeline */}
          {conferences ? (
            <EventChapterFeature
              categorySlug="corporate"
              occasion={conferences}
              variant="image-left"
              extraContent={
                <div className="border-t border-[#252A23]/12 pt-8">
                  <EventJourneyTimeline
                    eyebrow="CONFERENCE DAY RHYTHM"
                    headline="Catering mapped to every scheduled interval."
                    stages={conferenceConfig.journeySteps}
                    surface="softwhite"
                    embedded
                  />
                </div>
              }
            />
          ) : null}

          {/* 06 Town Halls: Wide event image + crowd-flow composition */}
          {townHalls ? (
            <EventChapterFeature
              categorySlug="corporate"
              occasion={townHalls}
              variant="panoramic-inset"
              secondaryImageKey="corporate-drinks"
            />
          ) : null}

          {/* 07 Boardroom Dinners: Intimate close-up table photo + compact editorial copy */}
          {boardroomDinners ? (
            <EventChapterFeature
              categorySlug="corporate"
              occasion={boardroomDinners}
              variant="portrait-focus"
            />
          ) : null}

          {/* 08 Team Celebrations & 09 Institutional Gatherings: Two contrasting image-led chapters */}
          {teamCelebrations && institutionalGatherings ? (
            <ContrastingPairChapters
              left={teamCelebrations}
              right={institutionalGatherings}
              leftSpan="lg:col-span-5"
              rightSpan="lg:col-span-7"
            />
          ) : null}
        </div>
      </section>

      {/* 6. CORPORATE PROGRAMME VISUAL (ARRIVAL -> PROGRAMME -> BREAKS -> MEAL -> CONTINUATION) */}
      <EventJourneyTimeline
        eyebrow="THE CORPORATE PROGRAMME"
        headline="Timing shapes every catering decision."
        intro="A conceptual flow showing how hospitality supports each stage of a working programme without breaking focus."
        stages={corporateProgrammeTimeline}
        surface="paper"
      />

      {/* 7. DARK MENU SECTION (Component G) */}
      <EventMenuConnection
        eyebrow="CORPORATE MENUS"
        headline="The food should work with the working day."
        paragraphs={category.featureParagraphs}
        imageKey="corporate-modern"
        menuLinks={categoryMenuLinks.corporate}
        surface="charcoal"
      />

      {/* 8. CORPORATE GALLERY (Asymmetric Mosaic + Lightbox) */}
      <EventGalleryMosaic
        eyebrow="CORPORATE GALLERY"
        headline="Composed service across business formats."
        body="Select any photograph to inspect corporate setups, plated service and refreshments."
        imageKeys={category.galleryKeys}
        ctaLabel="Explore the gallery"
        surface="paper"
        variant="mosaic"
      />

      {/* 9. CORPORATE FAQ */}
      <EventFaqSection
        eyebrow="CORPORATE QUESTIONS"
        headline="A few things worth knowing."
        items={category.faqs}
        surface="softwhite"
      />

      {/* 10. CTA */}
      <EventEnquiryBand
        eyebrow={category.closingEyebrow}
        headline={category.closingHeadline}
        body={category.closingBody}
        ctaLabel="DISCUSS YOUR CORPORATE EVENT"
        categorySlug="corporate"
        backdropKey="corporate-dining"
      />

      {/* 11. ADJACENT CATEGORY NAVIGATION */}
      <AdjacentCategoryNav prev={prev} next={next} />
    </>
  );
}
