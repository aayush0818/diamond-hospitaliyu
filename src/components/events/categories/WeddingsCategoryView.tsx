import { useRef } from "react";
import { Heading } from "@/components/internal";
import { AdjacentCategoryNav, StickyOccasionNav } from "@/components/events/EventCategoryNav";
import { EventEnquiryBand } from "@/components/events/EventEnquiryBand";
import { EventFaqSection } from "@/components/events/EventFaqSection";
import { EventGalleryMosaic } from "@/components/events/EventGalleryMosaic";
import { EventHero } from "@/components/events/EventHero";
import { EventJourneyTimeline } from "@/components/events/EventJourneyTimeline";
import { EventMenuConnection } from "@/components/events/EventMenuConnection";
import {
  EventChapterFeature,
  PullQuoteStatement,
  type ChapterVariant,
} from "@/components/events/EventVisualBlocks";
import { useOccasionScrollSpy } from "@/components/events/categories/useOccasionScrollSpy";
import { eventMedia } from "@/lib/event-images";
import {
  buildContactHref,
  getAdjacentCategories,
  type EventCategoryData,
  type EventImageKey,
} from "@/lib/events-data";
import {
  categoryMenuLinks,
  extractApprovedPullQuote,
  weddingJourneyDescriptors,
  type JourneyStage,
} from "@/lib/events-visuals";

const weddingChapterVariants: readonly ChapterVariant[] = [
  "image-left", // 01 Engagement: left image, right text
  "image-right", // 02 Mehendi: right image, left text
  "panoramic-below", // 03 Haldi: full-width image with compact text panel beneath
  "full-bleed-dark", // 04 Sangeet: dark feature section with wide image & overlay heading
  "restrained-split", // 05 Wedding Ceremony: restrained image-and-text split
  "panoramic-inset", // 06 Reception: panoramic image with text beneath & secondary close-up
];

const weddingJourneyImageBySlug: Record<string, EventImageKey> = {
  engagement: "wedding-engagement-lounge",
  mehendi: "editorial-mehendi-hands",
  haldi: "editorial-haldi-ceremony",
  sangeet: "editorial-sangeet-evening",
  "wedding-ceremony": "editorial-wedding-ritual",
  reception: "grand-ballroom-reception",
};

export function WeddingsCategoryView({ category }: { category: EventCategoryData }) {
  const chaptersRef = useRef<HTMLElement>(null);
  const { activeSlug, jumpTo } = useOccasionScrollSpy(
    chaptersRef,
    category.slug,
    category.occasions,
  );
  const { prev, next } = getAdjacentCategories(category.slug);
  const introImage = eventMedia["wedding-table"];
  const pullQuote = extractApprovedPullQuote(category.introParagraphs);
  const contactTarget = buildContactHref("weddings");

  const weddingJourneyStages: JourneyStage[] = category.occasions.map((occ) => ({
    number: occ.number,
    title: occ.title,
    caption: weddingJourneyDescriptors[occ.slug] ?? occ.categoryHeadline,
    imageKey: weddingJourneyImageBySlug[occ.slug] ?? occ.heroImageKey,
    slug: occ.slug,
  }));

  return (
    <>
      {/* 1. CINEMATIC WEDDINGS HERO */}
      <EventHero
        variant="full-bleed"
        eyebrow={category.eyebrow}
        headlineLines={category.heroLines}
        mobileHeadlineLines={category.heroMobileLines}
        standfirst={category.heroSupporting}
        imageKey="wedding-hall"
        breadcrumbs={[
          { label: "Events", to: "/events" },
          { label: `${category.number} · ${category.name}` },
        ]}
        cta={{
          label: "Plan your wedding",
          to: contactTarget.to,
          search: contactTarget.search,
        }}
        scrollTargetId="wedding-journey"
        scrollLabel="The wedding journey"
        indexLabel="01 — 06 FUNCTIONS"
      />

      {/* 2. IMMEDIATELY BELOW HERO: THE WEDDING JOURNEY (Exact 01-06 Horizontal Visual Timeline) */}
      <div id="wedding-journey">
        <EventJourneyTimeline
          eyebrow="THE WEDDING JOURNEY"
          headline="Six celebrations, each with its own table."
          intro="Follow the sequence of functions from the first formal welcome to the final reception dinner."
          stages={weddingJourneyStages}
          surface="softwhite"
          linkedCategorySlug="weddings"
        />
      </div>

      {/* 3. MAIN WEDDING INTRODUCTION (5-col oversized heading + 7-col text & image composition) */}
      <section data-header-theme="light" className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28">
        <div className="editorial-grid grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#7A382B]">{category.introEyebrow}</p>
            <Heading
              className="mt-4 text-[#252A23]"
              lines={["Every celebration has", "its own rhythm."]}
              mobile={["Every celebration", "has its own", "rhythm."]}
            />
            <div className="mt-8">
              <PullQuoteStatement quote={pullQuote} surface="paper" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-8">
              <div className="grid gap-6 md:grid-cols-2">
                {category.introParagraphs.slice(0, 2).map((paragraph) => (
                  <p key={paragraph} className="t-body text-[#4A5046]">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div
                data-clip=""
                className="relative aspect-[16/9] w-full overflow-hidden bg-[#161915]"
              >
                <img
                  src={introImage.src}
                  alt={introImage.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STICKY OCCASION NAVIGATOR */}
      <StickyOccasionNav
        categoryName={category.name}
        occasions={category.occasions}
        activeSlug={activeSlug}
        onSelect={jumpTo}
      />

      {/* 5. SIX WEDDING FUNCTIONS (Distinct Editorial Compositions) */}
      <section
        ref={chaptersRef}
        id="category-occasions"
        data-header-theme="light"
        className="bg-[#FAF8F3] py-16 text-[#252A23] md:py-24"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-6 pb-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#7A382B]">{category.occasionsEyebrow}</p>
              <Heading className="mt-4 text-[#252A23]" lines={[category.occasionsHeadline]} />
            </div>
            <p className="t-body text-[#4A5046] lg:col-span-4 lg:col-start-9">
              {category.occasionsIntro}
            </p>
          </div>

          <div>
            {category.occasions.map((occasion, idx) => (
              <EventChapterFeature
                key={occasion.slug}
                categorySlug="weddings"
                occasion={occasion}
                variant={weddingChapterVariants[idx] ?? "image-left"}
                secondaryImageKey={idx === 5 ? "wedding-dessert" : occasion.featureImageKey}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. WEDDING MENU MOMENT (Component G) */}
      <EventMenuConnection
        eyebrow="WEDDING MENUS"
        headline="A different table for every celebration."
        paragraphs={category.featureParagraphs}
        imageKey="wedding-thali"
        menuLinks={categoryMenuLinks.weddings}
        surface="charcoal"
      />

      {/* 7. WEDDING GALLERY (Horizontal centre-focal composition + Lightbox) */}
      <EventGalleryMosaic
        eyebrow="WEDDING GALLERY"
        headline="Around the wedding table."
        body="Select any photograph to view wedding spreads, live counters and table details in full frame."
        imageKeys={category.galleryKeys}
        ctaLabel="Explore the gallery"
        surface="paper"
        variant="centre-focal"
      />

      {/* 8. WEDDING FAQ */}
      <EventFaqSection
        eyebrow="WEDDING QUESTIONS"
        headline="A few things worth knowing."
        items={category.faqs}
        surface="softwhite"
      />

      {/* 9. FULL-WIDTH RECEPTION CTA */}
      <EventEnquiryBand
        eyebrow={category.closingEyebrow}
        headline={category.closingHeadline}
        body={category.closingBody}
        ctaLabel="PLAN YOUR WEDDING"
        categorySlug="weddings"
        backdropKey="wedding-hall"
        fullBleed
      />

      {/* 10. ADJACENT CATEGORY NAVIGATION */}
      <AdjacentCategoryNav prev={prev} next={next} />
    </>
  );
}
