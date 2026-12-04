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
  extractApprovedPullQuote,
  privateHomeSequence,
  privateMenuThemes,
} from "@/lib/events-visuals";

const privateChapterVariants: readonly ChapterVariant[] = [
  "image-left", // 01 Birthdays: large celebratory feature
  "portrait-focus", // 02 Anniversaries: intimate portrait photograph and large text
  "collage-split", // 03 Baby Showers: soft two-image collage
  "panoramic-below", // 04 Family Gatherings: wide table photo with compact text panel
  "panoramic-inset", // 05 House Parties: large environmental photo + supporting detail
];

export function PrivateCategoryView({ category }: { category: EventCategoryData }) {
  const chaptersRef = useRef<HTMLElement>(null);
  const { activeSlug, jumpTo } = useOccasionScrollSpy(
    chaptersRef,
    category.slug,
    category.occasions,
  );
  const { prev, next } = getAdjacentCategories(category.slug);
  const pullQuote = extractApprovedPullQuote(category.introParagraphs);
  const contactTarget = buildContactHref("private");

  return (
    <>
      {/* 1. WARM PRIVATE HERO */}
      <EventHero
        variant="full-bleed"
        eyebrow={category.eyebrow}
        headlineLines={category.heroLines}
        mobileHeadlineLines={category.heroMobileLines}
        standfirst={category.heroSupporting}
        imageKey="private-main"
        breadcrumbs={[
          { label: "Events", to: "/events" },
          { label: `${category.number} · ${category.name}` },
        ]}
        cta={{
          label: "Plan your private event",
          to: contactTarget.to,
          search: contactTarget.search,
        }}
        scrollTargetId="category-occasions"
        scrollLabel="Explore 5 occasions"
      />

      {/* 2. INTRODUCTORY VISUAL (Introduction + Pull Quote Left, Large Warm Image Right) */}
      <EditorialFeatureImage
        eyebrow={category.introEyebrow}
        headline={category.introHeadline}
        paragraphs={category.introParagraphs}
        imageKey="private-home"
        imageSide="right"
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

      {/* 4. FIVE PRIVATE OCCASIONS (Varied Intimate Compositions) */}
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
                categorySlug="private"
                occasion={occasion}
                variant={privateChapterVariants[idx] ?? "image-left"}
                secondaryImageKey={idx === 2 ? "detail-drinks-2" : occasion.featureImageKey}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. A GATHERING AT HOME: 3-STEP PHOTOGRAPHIC SEQUENCE (THE SPACE -> THE FOOD -> THE GATHERING) */}
      <section data-header-theme="dark" className="bg-[#252A23] py-20 text-[#F4F0E8] md:py-28">
        <div className="editorial-grid">
          <div className="grid items-end gap-6 border-b border-[#F4F0E8]/15 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#C1984C]">A GATHERING AT HOME</p>
              <Heading
                className="mt-4 text-[#FAF8F3]"
                lines={["From the room you host in", "to the table you share."]}
                mobile={["From the room you", "host in to the", "table you share."]}
              />
            </div>
            <p className="t-body text-[#F4F0E8]/80 lg:col-span-4 lg:col-start-9">
              The available space, kitchen access, serving area and natural guest movement all shape
              the catering conversation from the start.
            </p>
          </div>

          <ol className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-8">
            {privateHomeSequence.map((step, idx) => {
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

      {/* 6. PRIVATE MENU SECTION (Large food image + 3 editorial content labels) */}
      <EventMenuConnection
        eyebrow="PRIVATE MENUS"
        headline="Food shaped around the people you know best."
        paragraphs={category.featureParagraphs}
        imageKey="private-sweets"
        descriptiveThemes={privateMenuThemes}
        surface="paper"
      />

      {/* 7. PRIVATE GALLERY (Varied aspect-ratio horizontal photographic strip + Lightbox) */}
      <EventGalleryMosaic
        eyebrow="PRIVATE GALLERY"
        headline="Warmth around a personal table."
        body="Scroll through private dining spreads, celebration sweets and intimate table moments."
        imageKeys={category.galleryKeys}
        ctaLabel="Explore the gallery"
        surface="softwhite"
        variant="strip"
      />

      {/* 8. PRIVATE FAQ */}
      <EventFaqSection
        eyebrow="PRIVATE EVENT QUESTIONS"
        headline="A few things worth knowing."
        items={category.faqs}
        surface="paper"
      />

      {/* 9. PRIVATE CTA */}
      <EventEnquiryBand
        eyebrow={category.closingEyebrow}
        headline={category.closingHeadline}
        body={category.closingBody}
        ctaLabel="PLAN YOUR PRIVATE EVENT"
        categorySlug="private"
        backdropKey="private-main"
        fullBleed
      />

      {/* 10. ADJACENT CATEGORY NAVIGATION */}
      <AdjacentCategoryNav prev={prev} next={next} />
    </>
  );
}
