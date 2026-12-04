import { useRef } from "react";
import { Heading } from "@/components/internal";
import { AdjacentCategoryNav, StickyOccasionNav } from "@/components/events/EventCategoryNav";
import { EventEnquiryBand } from "@/components/events/EventEnquiryBand";
import { EventFaqSection } from "@/components/events/EventFaqSection";
import { EventGalleryMosaic } from "@/components/events/EventGalleryMosaic";
import { EventHero } from "@/components/events/EventHero";
import { EventMenuConnection } from "@/components/events/EventMenuConnection";
import {
  EditorialFeatureImage,
  EventChapterFeature,
  type ChapterVariant,
} from "@/components/events/EventVisualBlocks";
import { useOccasionScrollSpy } from "@/components/events/categories/useOccasionScrollSpy";
import { eventMedia } from "@/lib/event-images";
import { buildContactHref, getAdjacentCategories, type EventCategoryData } from "@/lib/events-data";
import {
  categoryMenuLinks,
  communitySharedMealSequence,
  extractApprovedPullQuote,
} from "@/lib/events-visuals";

const communityChapterVariants: readonly ChapterVariant[] = [
  "panoramic-inset", // 01 Religious & Cultural Gatherings: wide photo with smaller inset food detail
  "panoramic-below", // 02 Community Feasts: panoramic communal dining with narrow aligned text
  "collage-split", // 03 Festival Gatherings: rich collage showing food and atmosphere
];

export function CommunityCategoryView({ category }: { category: EventCategoryData }) {
  const chaptersRef = useRef<HTMLElement>(null);
  const { activeSlug, jumpTo } = useOccasionScrollSpy(
    chaptersRef,
    category.slug,
    category.occasions,
  );
  const { prev, next } = getAdjacentCategories(category.slug);
  const pullQuote = extractApprovedPullQuote(category.introParagraphs);
  const contactTarget = buildContactHref("community");

  return (
    <>
      {/* 1. GROUNDED COMMUNITY HERO */}
      <EventHero
        variant="full-bleed"
        eyebrow={category.eyebrow}
        headlineLines={category.heroLines}
        mobileHeadlineLines={category.heroMobileLines}
        standfirst={category.heroSupporting}
        imageKey="community-main"
        breadcrumbs={[
          { label: "Events", to: "/events" },
          { label: `${category.number} · ${category.name}` },
        ]}
        cta={{
          label: "Discuss your gathering",
          to: contactTarget.to,
          search: contactTarget.search,
        }}
        scrollTargetId="category-occasions"
        scrollLabel="Explore 3 gatherings"
      />

      {/* 2. EDITORIAL INTRODUCTION: Shared traditions. Shared tables. Shared moments. */}
      <EditorialFeatureImage
        eyebrow={category.introEyebrow}
        headline="Shared traditions. Shared tables. Shared moments."
        paragraphs={category.introParagraphs}
        imageKey="community-feast"
        imageSide="left"
        pullQuote={pullQuote}
        surface="paper"
      />

      {/* 3. STICKY OCCASION NAV */}
      <StickyOccasionNav
        categoryName={category.name}
        occasions={category.occasions}
        activeSlug={activeSlug}
        onSelect={jumpTo}
      />

      {/* 4. THREE COMMUNITY OCCASIONS */}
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
                categorySlug="community"
                occasion={occasion}
                variant={communityChapterVariants[idx] ?? "panoramic-below"}
                secondaryImageKey={
                  idx === 0
                    ? "community-satvik"
                    : idx === 2
                      ? "private-sweets"
                      : occasion.featureImageKey
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. VISUAL MODULE: THE SHARED MEAL (PREPARATION -> SERVING -> THE SHARED TABLE) */}
      <section data-header-theme="dark" className="bg-[#252A23] py-20 text-[#F4F0E8] md:py-28">
        <div className="editorial-grid">
          <div className="grid items-end gap-6 border-b border-[#F4F0E8]/15 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#C1984C]">THE SHARED MEAL</p>
              <Heading
                className="mt-4 text-[#FAF8F3]"
                lines={["Consistency from the first", "sitting to the last."]}
                mobile={["Consistency from", "the first sitting", "to the last."]}
              />
            </div>
            <p className="t-body text-[#F4F0E8]/80 lg:col-span-4 lg:col-start-9">
              Preparation, serving rhythm and steady warmth across large sittings allow everyone in
              the community to dine with equal care.
            </p>
          </div>

          <ol className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-8">
            {communitySharedMealSequence.map((step, idx) => {
              const media = eventMedia[step.imageKey];
              return (
                <li key={step.number} className="flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center border border-[#C1984C] text-[11px] font-semibold tabular-nums text-[#C1984C]">
                      {step.number}
                    </span>
                    <span className="eyebrow text-[#D9C8AC]">{step.title}</span>
                    {idx < 2 ? (
                      <span
                        aria-hidden="true"
                        className="hidden h-px flex-1 bg-[#F4F0E8]/18 lg:block"
                      />
                    ) : null}
                  </div>
                  <div className="mt-5 aspect-[4/3] w-full overflow-hidden bg-[#161915]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#F4F0E8]/82 md:text-base">
                    {step.caption}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 6. COMMUNITY FOOD SECTION (Component G) */}
      <EventMenuConnection
        eyebrow={category.featureEyebrow}
        headline={category.featureHeadline}
        paragraphs={category.featureParagraphs}
        imageKey="community-regional"
        menuLinks={categoryMenuLinks.community}
        surface="paper"
      />

      {/* 7. GALLERY */}
      <EventGalleryMosaic
        eyebrow="COMMUNITY GALLERY"
        headline="Food traditions prepared for everyone at the table."
        body="Select any photograph to inspect traditional vegetarian spreads and community table craft."
        imageKeys={category.galleryKeys}
        ctaLabel="Explore the gallery"
        surface="softwhite"
        variant="mosaic"
      />

      {/* 8. FAQ */}
      <EventFaqSection
        eyebrow="COMMUNITY QUESTIONS"
        headline="A few things worth knowing."
        items={category.faqs}
        surface="paper"
      />

      {/* 9. CTA */}
      <EventEnquiryBand
        eyebrow={category.closingEyebrow}
        headline={category.closingHeadline}
        body={category.closingBody}
        ctaLabel="DISCUSS YOUR GATHERING"
        categorySlug="community"
        backdropKey="community-main"
        fullBleed
      />

      {/* 10. ADJACENT CATEGORY NAVIGATION */}
      <AdjacentCategoryNav prev={prev} next={next} />
    </>
  );
}
