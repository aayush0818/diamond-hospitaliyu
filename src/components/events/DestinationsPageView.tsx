import { useCallback, useState } from "react";
import { Expand } from "lucide-react";
import { Heading } from "@/components/internal";
import { AdjacentCategoryNav } from "@/components/events/EventCategoryNav";
import { EventEnquiryBand } from "@/components/events/EventEnquiryBand";
import { EventFaqSection } from "@/components/events/EventFaqSection";
import { EventHero } from "@/components/events/EventHero";
import { EventJourneyTimeline } from "@/components/events/EventJourneyTimeline";
import { EventLightbox } from "@/components/events/EventLightbox";
import { EventMenuConnection } from "@/components/events/EventMenuConnection";
import { eventMedia, type EventMediaAsset } from "@/lib/event-images";
import {
  buildContactHref,
  destinationsPageContent,
  getAdjacentCategories,
  type EventCategoryData,
  type EventImageKey,
} from "@/lib/events-data";
import { categoryMenuLinks, destinationPlanningPath } from "@/lib/events-visuals";

const destinationShowcaseKeys: readonly [EventImageKey, EventImageKey, EventImageKey] = [
  "editorial-destination-udaipur",
  "editorial-destination-jaipur",
  "editorial-destination-lakepalace",
];

/**
 * Dedicated Destinations page (/events/destinations) rebuilt to Section 05F:
 * Spacious, location-led hero -> intro with overlapping secondary detail ->
 * 4-column numbered destination experience -> horizontal planning path
 * (LOCATION -> VENUE FACILITIES -> PREPARATION -> SERVICE PLAN) ->
 * 1-large + 2-small destination imagery + Lightbox -> FAQ accordion -> CTA.
 */
export function DestinationsPageView({ category }: { category: EventCategoryData }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { prev: prevCategory, next: nextCategory } = getAdjacentCategories(category.slug);
  const contactTarget = buildContactHref("destinations");

  const introMain = eventMedia["editorial-destination-jaipur"];
  const introDetail = eventMedia["detail-haveli"];
  const showcaseItems: EventMediaAsset[] = destinationShowcaseKeys.map((k) => eventMedia[k]);

  const handleClose = useCallback(() => setLightboxIndex(null), []);
  const handleStep = useCallback(
    (delta: number) => {
      setLightboxIndex((curr) =>
        curr === null ? null : (curr + delta + showcaseItems.length) % showcaseItems.length,
      );
    },
    [showcaseItems.length],
  );

  return (
    <>
      {/* 1. LOCATION-LED FULL-WIDTH LANDSCAPE HERO */}
      <EventHero
        variant="full-bleed"
        eyebrow={category.eyebrow}
        headlineLines={category.heroLines}
        mobileHeadlineLines={category.heroMobileLines}
        standfirst={category.heroSupporting}
        imageKey="destination-main"
        breadcrumbs={[
          { label: "Events", to: "/events" },
          { label: `${category.number} · ${category.name}` },
        ]}
        cta={{
          label: "Plan a destination event",
          to: contactTarget.to,
          search: contactTarget.search,
        }}
        scrollTargetId="destination-experience"
        scrollLabel="How destination events work"
      />

      {/* 2. EDITORIAL INTRODUCTION WITH OVERLAPPING SECONDARY IMAGE DETAIL */}
      <section data-header-theme="light" className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28">
        <div className="editorial-grid grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#7A382B]">{category.introEyebrow}</p>
            <Heading className="mt-4 text-[#252A23]" lines={[category.introHeadline]} />
            <div data-reveal="" className="mt-6 space-y-4 text-[#4A5046]">
              {category.introParagraphs.slice(0, 2).map((paragraph) => (
                <p key={paragraph} className="t-body">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <div data-clip="" className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915]">
              <img
                src={introMain.src}
                alt={introMain.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="relative -mt-14 ml-auto mr-4 hidden aspect-[4/3] w-[42%] overflow-hidden border-4 border-[#F4F0E8] bg-[#161915] sm:block md:-mt-20 md:mr-6">
              <img
                src={introDetail.src}
                alt={introDetail.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR-PART DESTINATION EXPERIENCE (4-Column Sequence: 01 Menu, 02 Preparation, 03 People, 04 Setting) */}
      <section
        id="destination-experience"
        data-header-theme="light"
        className="bg-[#FAF8F3] py-20 text-[#252A23] md:py-28"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-6 border-b border-[#252A23]/14 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#7A382B]">
                {destinationsPageContent.briefSection.eyebrow}
              </p>
              <Heading
                className="mt-4 text-[#252A23]"
                lines={[destinationsPageContent.briefSection.headline]}
              />
            </div>
            <p className="t-body text-[#4A5046] lg:col-span-4 lg:col-start-9">
              {destinationsPageContent.locationSection.paragraphs[0]}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {destinationsPageContent.briefSection.modules.map((mod) => {
              const media = eventMedia[mod.imageKey];
              return (
                <article
                  key={mod.number}
                  className="flex flex-col border-t border-[#252A23]/14 pt-6"
                >
                  <span className="font-display text-4xl font-medium tabular-nums text-[#9E7832]">
                    {mod.number}
                  </span>
                  <h3 className="t-h3 mt-3 text-[#252A23]">{mod.title}</h3>
                  <div className="mt-5 aspect-[4/3] w-full overflow-hidden bg-[#161915]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#4A5046] md:text-[15px]">
                    {mod.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DESTINATION PLANNING VISUAL (LOCATION -> VENUE FACILITIES -> PREPARATION -> SERVICE PLAN) */}
      <EventJourneyTimeline
        eyebrow="DESTINATION PLANNING"
        headline="How the location shapes the catering plan."
        intro="Select any stage along the path to see how setting, venue infrastructure and preparation align before travel begins."
        stages={destinationPlanningPath}
        surface="charcoal"
      />

      {/* 5. DESTINATION IMAGERY (1 Large Environmental Photo Paired with 2 Smaller Details + Lightbox) */}
      <section data-header-theme="light" className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28">
        <div className="editorial-grid">
          <div className="grid items-end gap-6 border-b border-[#252A23]/14 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#7A382B]">SETTINGS & SERVICE</p>
              <Heading
                className="mt-4 text-[#252A23]"
                lines={["Prepared to belong to the place."]}
              />
            </div>
            <p className="t-body text-[#4A5046] lg:col-span-4 lg:col-start-9">
              Illustrative destination settings paired with Diamond table craft. Select any frame to
              view closer.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                aria-label={`View ${showcaseItems[0]!.caption ?? showcaseItems[0]!.alt} larger`}
                className="group relative flex aspect-[16/10] w-full cursor-pointer flex-col overflow-hidden bg-[#161915] text-left lg:h-[540px] lg:aspect-auto"
              >
                <img
                  src={showcaseItems[0]!.src}
                  alt={showcaseItems[0]!.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#161915]/88 via-[#161915]/35 to-transparent"
                />
                <div className="relative z-10 flex flex-1 flex-col justify-between p-5">
                  <div className="flex justify-end">
                    <span className="flex size-8 items-center justify-center bg-[#161915]/65 text-[#FAF8F3] opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="size-3.5" />
                    </span>
                  </div>
                  <p className="text-sm text-[#FAF8F3]">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C1984C]">
                      Destinations{showcaseItems[0]!.illustrative ? " · Illustrative" : ""}
                    </span>
                    {showcaseItems[0]!.caption}
                  </p>
                </div>
              </button>
            </div>

            <div className="grid gap-5 lg:col-span-4">
              {[1, 2].map((idx) => {
                const item = showcaseItems[idx]!;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View ${item.caption ?? item.alt} larger`}
                    className="group relative flex aspect-[4/3] w-full cursor-pointer flex-col overflow-hidden bg-[#161915] text-left lg:h-[260px] lg:aspect-auto"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#161915]/85 to-transparent"
                    />
                    <div className="relative z-10 flex flex-1 flex-col justify-end p-4">
                      <p className="text-sm text-[#FAF8F3]">{item.caption}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <EventLightbox
          items={showcaseItems}
          activeIndex={lightboxIndex}
          onClose={handleClose}
          onStep={handleStep}
        />
      </section>

      {/* 6. MENU CONNECTION FOR DESTINATIONS */}
      <EventMenuConnection
        eyebrow="DESTINATION MENUS"
        headline="Menu options discussed around the destination brief."
        paragraphs={destinationsPageContent.beforeJourney.paragraphs}
        imageKey="detail-menu"
        menuLinks={categoryMenuLinks.destinations}
        surface="softwhite"
      />

      {/* 7. FAQ ACCORDION */}
      <EventFaqSection
        eyebrow="DESTINATION QUESTIONS"
        headline="A few things worth knowing."
        items={category.faqs}
        surface="paper"
      />

      {/* 8. CLOSING CTA */}
      <EventEnquiryBand
        eyebrow={category.closingEyebrow}
        headline={category.closingHeadline}
        body={category.closingBody}
        ctaLabel="PLAN A DESTINATION EVENT"
        categorySlug="destinations"
        backdropKey="destination-setting"
        fullBleed
      />

      {/* 9. ADJACENT CATEGORY NAVIGATION */}
      <AdjacentCategoryNav prev={prevCategory} next={nextCategory} />
    </>
  );
}
