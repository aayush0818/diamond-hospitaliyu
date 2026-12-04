import { useRef } from "react";
import { Heading } from "@/components/internal";
import { AdjacentCategoryNav, StickyOccasionNav } from "@/components/events/EventCategoryNav";
import { EventEnquiryBand } from "@/components/events/EventEnquiryBand";
import { EventFaqSection } from "@/components/events/EventFaqSection";
import { EventGalleryMosaic } from "@/components/events/EventGalleryMosaic";
import { EventHero } from "@/components/events/EventHero";
import { EventJourneyTimeline } from "@/components/events/EventJourneyTimeline";
import { EventMenuConnection } from "@/components/events/EventMenuConnection";
import { EventChapterFeature, VenueFlowDiagram } from "@/components/events/EventVisualBlocks";
import { useOccasionScrollSpy } from "@/components/events/categories/useOccasionScrollSpy";
import { buildContactHref, getAdjacentCategories, type EventCategoryData } from "@/lib/events-data";
import { categoryMenuLinks, getOccasionVisualConfig } from "@/lib/events-visuals";

export function LargeScaleCategoryView({ category }: { category: EventCategoryData }) {
  const chaptersRef = useRef<HTMLElement>(null);
  const { activeSlug, jumpTo } = useOccasionScrollSpy(
    chaptersRef,
    category.slug,
    category.occasions,
  );
  const { prev, next } = getAdjacentCategories(category.slug);
  const contactTarget = buildContactHref("large-scale");

  const [exhibitions, sportsEvents, concerts, festivals] = category.occasions;
  const sportsConfig = getOccasionVisualConfig("large-scale", "sports-events");

  return (
    <>
      {/* 1. EXPANSIVE LARGE-SCALE HERO */}
      <EventHero
        variant="full-bleed"
        eyebrow={category.eyebrow}
        headlineLines={category.heroLines}
        mobileHeadlineLines={category.heroMobileLines}
        standfirst={category.heroSupporting}
        imageKey="largescale-main"
        breadcrumbs={[
          { label: "Events", to: "/events" },
          { label: `${category.number} · ${category.name}` },
        ]}
        cta={{
          label: "Discuss a large-scale event",
          to: contactTarget.to,
          search: contactTarget.search,
        }}
        scrollTargetId="category-occasions"
        scrollLabel="Explore 4 formats"
      />

      {/* 2. INTRODUCTION: Full-width headline + compact two-column explanation */}
      <section data-header-theme="light" className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28">
        <div className="editorial-grid">
          <p className="eyebrow text-[#7A382B]">{category.introEyebrow}</p>
          <Heading className="mt-4 max-w-4xl text-[#252A23]" lines={[category.introHeadline]} />
          <div
            data-reveal=""
            className="mt-10 grid gap-8 border-t border-[#252A23]/14 pt-8 text-[#4A5046] md:grid-cols-2 lg:gap-12"
          >
            {category.introParagraphs.map((paragraph) => (
              <p key={paragraph} className="t-body">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STICKY OCCASION NAV */}
      <StickyOccasionNav
        categoryName={category.name}
        occasions={category.occasions}
        activeSlug={activeSlug}
        onSelect={jumpTo}
      />

      {/* 4. FOUR DISTINCT LARGE-SCALE FEATURE SECTIONS */}
      <section
        ref={chaptersRef}
        id="category-occasions"
        data-header-theme="light"
        className="bg-[#FAF8F3] py-16 text-[#252A23] md:py-24"
      >
        <div className="editorial-grid">
          {/* 01 Exhibitions: Wide panoramic venue and food-service composition */}
          {exhibitions ? (
            <EventChapterFeature
              categorySlug="large-scale"
              occasion={exhibitions}
              variant="panoramic-below"
            />
          ) : null}

          {/* 02 Sports Events: Dynamic image with embedded event flow diagram */}
          {sportsEvents ? (
            <EventChapterFeature
              categorySlug="large-scale"
              occasion={sportsEvents}
              variant="image-left"
              extraContent={
                <div className="border-t border-[#252A23]/12 pt-8">
                  <EventJourneyTimeline
                    eyebrow="EVENT RHYTHM"
                    headline="Service timed to play and interval peaks."
                    stages={sportsConfig.journeySteps}
                    surface="softwhite"
                    embedded
                  />
                </div>
              }
            />
          ) : null}

          {/* 03 Concerts: Dark, full-width image with compact text */}
          {concerts ? (
            <EventChapterFeature
              categorySlug="large-scale"
              occasion={concerts}
              variant="full-bleed-dark"
            />
          ) : null}

          {/* 04 Festivals: Large asymmetrical photo collage */}
          {festivals ? (
            <EventChapterFeature
              categorySlug="large-scale"
              occasion={festivals}
              variant="collage-split"
              secondaryImageKey="largescale-wok"
            />
          ) : null}
        </div>
      </section>

      {/* 5. VISUAL MODULE: UNDERSTANDING THE VENUE (4 Spatial Factors Diagram) */}
      <VenueFlowDiagram surface="charcoal" />

      {/* 6. LARGE SCALE MENU CONNECTION */}
      <EventMenuConnection
        eyebrow={category.featureEyebrow}
        headline={category.featureHeadline}
        paragraphs={category.featureParagraphs}
        imageKey="largescale-wok"
        menuLinks={categoryMenuLinks["large-scale"]}
        surface="paper"
      />

      {/* 7. LARGE SCALE GALLERY */}
      <EventGalleryMosaic
        eyebrow="LARGE-SCALE GALLERY"
        headline="Built for open grounds, pavilions and peak flow."
        body="Select any photograph to view large-scale setups, live counters and venue environments."
        imageKeys={category.galleryKeys}
        ctaLabel="Explore the gallery"
        surface="softwhite"
        variant="mosaic"
      />

      {/* 8. FAQ */}
      <EventFaqSection
        eyebrow="LARGE-SCALE QUESTIONS"
        headline="A few things worth knowing."
        items={category.faqs}
        surface="paper"
      />

      {/* 9. CTA */}
      <EventEnquiryBand
        eyebrow={category.closingEyebrow}
        headline={category.closingHeadline}
        body={category.closingBody}
        ctaLabel="DISCUSS A LARGE-SCALE EVENT"
        categorySlug="large-scale"
        backdropKey="largescale-main"
        fullBleed
      />

      {/* 10. ADJACENT CATEGORY NAVIGATION */}
      <AdjacentCategoryNav prev={prev} next={next} />
    </>
  );
}
