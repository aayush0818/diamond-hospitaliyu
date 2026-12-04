import { Heading } from "@/components/internal";
import { AdjacentOccasionNav } from "@/components/events/EventCategoryNav";
import { EventEnquiryBand } from "@/components/events/EventEnquiryBand";
import { EventFaqSection } from "@/components/events/EventFaqSection";
import { EventGalleryMosaic } from "@/components/events/EventGalleryMosaic";
import { EventHero } from "@/components/events/EventHero";
import { EventJourneyTimeline } from "@/components/events/EventJourneyTimeline";
import { EventMenuConnection } from "@/components/events/EventMenuConnection";
import { EditorialFeatureImage, VenueFlowDiagram } from "@/components/events/EventVisualBlocks";
import { eventMedia } from "@/lib/event-images";
import {
  buildContactHref,
  getAdjacentOccasions,
  type EventCategoryData,
  type OccasionData,
} from "@/lib/events-data";
import {
  getOccasionPullQuote,
  getOccasionVisualConfig,
  type OccasionVisualConfig,
} from "@/lib/events-visuals";

function ExperienceChaptersSection({
  occasion,
  config,
}: {
  occasion: OccasionData;
  config: OccasionVisualConfig;
}) {
  const chapters = occasion.considerations.map((item, idx) => ({
    number: String(idx + 1).padStart(2, "0"),
    title: item.title,
    body: item.body,
    media: eventMedia[config.chapterImages[idx]!],
    caption: config.chapterCaptions[idx]!,
  }));

  const interludeMedia = config.interludeImageKey ? eventMedia[config.interludeImageKey] : null;

  return (
    <section
      data-header-theme="dark"
      className="bg-[#252A23] py-20 text-[#F4F0E8] md:py-28 lg:py-32"
    >
      <div className="editorial-grid">
        <div className="grid items-end gap-6 border-b border-[#F4F0E8]/15 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#C1984C]">THREE THINGS THAT SHAPE THE EXPERIENCE</p>
            <Heading
              className="mt-4 text-[#FAF8F3]"
              lines={[`What guides the table`, `for ${occasion.title}.`]}
              mobile={[`What guides the table`, `for ${occasion.title}.`]}
            />
          </div>
          <p className="t-body text-[#F4F0E8]/78 lg:col-span-4 lg:col-start-9">
            Every gathering balances setting, timing and food preferences in its own way.
          </p>
        </div>

        {/* Layout A: Vertical large chapters with a wide photographic interlude */}
        {config.chapterLayout === "vertical-interlude" ? (
          <div className="mt-12 space-y-16 md:space-y-20">
            {chapters.map((ch, idx) => (
              <div key={ch.number}>
                <article className="grid items-center gap-8 border-t border-[#F4F0E8]/14 pt-12 lg:grid-cols-12 lg:gap-12">
                  <div className={`lg:col-span-7 ${idx === 1 ? "lg:order-2 lg:col-start-6" : ""}`}>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161915] lg:h-[420px] lg:aspect-auto">
                      <img
                        src={ch.media.src}
                        alt={ch.media.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-3 text-xs tracking-[0.04em] text-[#D9C8AC]/72">{ch.caption}</p>
                  </div>
                  <div
                    data-reveal=""
                    className={`lg:col-span-5 ${idx === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}
                  >
                    <span className="font-display text-5xl font-medium tabular-nums text-[#C1984C]/90">
                      {ch.number}
                    </span>
                    <h3 className="display-lg mt-3 text-[#FAF8F3]">{ch.title}</h3>
                    <p className="t-body mt-4 text-[#F4F0E8]/82">{ch.body}</p>
                  </div>
                </article>

                {/* Wide photographic interlude between chapter 02 and 03 */}
                {idx === 1 && interludeMedia ? (
                  <figure className="mt-16">
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#161915] lg:aspect-[21/9]">
                      <img
                        src={interludeMedia.src}
                        alt={interludeMedia.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {interludeMedia.caption ? (
                      <figcaption className="mt-3 text-xs tracking-[0.04em] text-[#D9C8AC]/72">
                        {interludeMedia.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ) : null}
              </div>
            ))}
          </div>
        ) : config.chapterLayout === "staggered-mosaic" ? (
          /* Layout B: Staggered Editorial Mosaic (tall/wide alternating rhythm) */
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-10">
            <article className="flex flex-col lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915] lg:h-[440px] lg:aspect-auto">
                <img
                  src={chapters[0]!.media.src}
                  alt={chapters[0]!.media.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-xs text-[#D9C8AC]/72">{chapters[0]!.caption}</p>
              <div className="mt-5 flex items-baseline gap-4">
                <span className="font-display text-4xl font-medium tabular-nums text-[#C1984C]">
                  {chapters[0]!.number}
                </span>
                <h3 className="t-h3 text-[#FAF8F3]">{chapters[0]!.title}</h3>
              </div>
              <p className="t-body mt-3 text-[#F4F0E8]/82">{chapters[0]!.body}</p>
            </article>

            <article className="flex flex-col lg:col-span-6 lg:mt-16">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915] lg:h-[380px] lg:aspect-auto">
                <img
                  src={chapters[1]!.media.src}
                  alt={chapters[1]!.media.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-xs text-[#D9C8AC]/72">{chapters[1]!.caption}</p>
              <div className="mt-5 flex items-baseline gap-4">
                <span className="font-display text-4xl font-medium tabular-nums text-[#C1984C]">
                  {chapters[1]!.number}
                </span>
                <h3 className="t-h3 text-[#FAF8F3]">{chapters[1]!.title}</h3>
              </div>
              <p className="t-body mt-3 text-[#F4F0E8]/82">{chapters[1]!.body}</p>
            </article>

            <article className="grid items-center gap-8 border-t border-[#F4F0E8]/14 pt-12 lg:col-span-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <span className="font-display text-5xl font-medium tabular-nums text-[#C1984C]">
                  {chapters[2]!.number}
                </span>
                <h3 className="display-lg mt-3 text-[#FAF8F3]">{chapters[2]!.title}</h3>
                <p className="t-body mt-4 text-[#F4F0E8]/82">{chapters[2]!.body}</p>
              </div>
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161915] lg:h-[400px] lg:aspect-auto">
                  <img
                    src={chapters[2]!.media.src}
                    alt={chapters[2]!.media.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-xs text-[#D9C8AC]/72">{chapters[2]!.caption}</p>
              </div>
            </article>
          </div>
        ) : (
          /* Layout C: Default Asymmetrical 2+1 Desktop Composition (Section 06 Part 3) */
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <article className="flex flex-col lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161915] lg:h-[420px] lg:aspect-auto">
                <img
                  src={chapters[0]!.media.src}
                  alt={chapters[0]!.media.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-xs text-[#D9C8AC]/72">{chapters[0]!.caption}</p>
              <div className="mt-5 flex items-baseline gap-4">
                <span className="font-display text-4xl font-medium tabular-nums text-[#C1984C]">
                  {chapters[0]!.number}
                </span>
                <h3 className="t-h3 text-[#FAF8F3]">{chapters[0]!.title}</h3>
              </div>
              <p className="t-body mt-3 text-[#F4F0E8]/82">{chapters[0]!.body}</p>
            </article>

            <article className="flex flex-col lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915] lg:h-[420px] lg:aspect-auto">
                <img
                  src={chapters[1]!.media.src}
                  alt={chapters[1]!.media.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-xs text-[#D9C8AC]/72">{chapters[1]!.caption}</p>
              <div className="mt-5 flex items-baseline gap-4">
                <span className="font-display text-4xl font-medium tabular-nums text-[#C1984C]">
                  {chapters[1]!.number}
                </span>
                <h3 className="t-h3 text-[#FAF8F3]">{chapters[1]!.title}</h3>
              </div>
              <p className="t-body mt-3 text-[#F4F0E8]/82">{chapters[1]!.body}</p>
            </article>

            {/* +1 wide horizontal chapter below */}
            <article className="grid items-center gap-8 border-t border-[#F4F0E8]/14 pt-12 lg:col-span-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161915] lg:h-[400px] lg:aspect-auto">
                  <img
                    src={chapters[2]!.media.src}
                    alt={chapters[2]!.media.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-xs text-[#D9C8AC]/72">{chapters[2]!.caption}</p>
              </div>
              <div className="lg:col-span-5">
                <span className="font-display text-5xl font-medium tabular-nums text-[#C1984C]">
                  {chapters[2]!.number}
                </span>
                <h3 className="display-lg mt-3 text-[#FAF8F3]">{chapters[2]!.title}</h3>
                <p className="t-body mt-4 text-[#F4F0E8]/82">{chapters[2]!.body}</p>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Complete 9-section visual storytelling view for all 27 individual occasion pages
 * (Sections 06 and 07), driven by per-occasion visual configs in events-visuals.ts.
 */
export function OccasionPageView({
  category,
  occasion,
}: {
  category: EventCategoryData;
  occasion: OccasionData;
}) {
  const config = getOccasionVisualConfig(category.slug, occasion.slug);
  const { prev, next } = getAdjacentOccasions(category.slug, occasion.slug);
  const contactTarget = buildContactHref(category.slug, occasion.slug);
  const planCtaLabel = `Plan your ${occasion.title}`;
  const heroImageKey = config.heroImageOverride ?? occasion.heroImageKey;
  const pullQuote = getOccasionPullQuote(occasion, config);

  return (
    <>
      {/* SECTION 01: OCCASION HERO (Exact per-occasion hero variant) */}
      <EventHero
        variant={config.heroVariant}
        eyebrow={`${category.name.toUpperCase()} / ${occasion.number} · ${occasion.title.toUpperCase()}`}
        headlineLines={[occasion.heroHeadline]}
        standfirst={occasion.heroParagraphs[0]}
        imageKey={heroImageKey}
        secondaryImageKey={config.secondaryHeroImageKey}
        breadcrumbs={[
          { label: "Events", to: "/events" },
          {
            label: category.name,
            to: "/events/$category",
            params: { category: category.slug },
          },
          { label: occasion.title },
        ]}
        cta={{
          label: planCtaLabel,
          to: contactTarget.to,
          search: contactTarget.search,
        }}
        scrollTargetId="occasion-story"
        scrollLabel="Read the chapter"
        indexLabel={`${category.number}.${occasion.number}`}
      />

      {/* SECTION 02: THE OCCASION (Oversized headline + substantial image + verbatim pull quote) */}
      <div id="occasion-story">
        <EditorialFeatureImage
          eyebrow={occasion.contextEyebrow}
          headline={occasion.contextHeadline}
          paragraphs={[occasion.heroParagraphs[1], occasion.contextParagraphs[0]]}
          imageKey={config.secondaryHeroImageKey}
          imageSide={config.heroVariant === "split" ? "left" : "right"}
          pullQuote={pullQuote}
          surface="softwhite"
        />
      </div>

      {/* SECTION 03: THREE THINGS THAT SHAPE THE EXPERIENCE (3 Visual Chapters — zero icon cards) */}
      <ExperienceChaptersSection occasion={occasion} config={config} />

      {/* SECTION 04: THE EVENT IN MOTION (Conceptual Journey Timeline + Optional Venue Flow Diagram) */}
      <EventJourneyTimeline
        eyebrow={config.journeyEyebrow}
        headline={config.journeyHeadline}
        intro="A conceptual look at how hospitality supports each moment of the gathering."
        stages={config.journeySteps}
        orientation={config.journeyOrientation}
        surface="paper"
      />

      {config.hasVenueDiagram ? (
        <VenueFlowDiagram
          eyebrow="SPACE & MOVEMENT"
          headline={`How layout guides service for ${occasion.title.toLowerCase()}.`}
          surface="softwhite"
        />
      ) : null}

      {/* SECTION 05: FOOD FOR THIS OCCASION (Component G: Menu Connection) */}
      <EventMenuConnection
        eyebrow="FOOD FOR THIS OCCASION"
        headline={occasion.foodServiceHeadline}
        paragraphs={occasion.foodServiceParagraphs}
        imageKey={occasion.featureImageKey}
        menuLinks={config.menuLinks}
        surface={config.hasVenueDiagram ? "paper" : "softwhite"}
      />

      {/* SECTION 06: PHOTO STORY (1 Large + 1 Portrait/Secondary + 1 Food Detail + Lightbox) */}
      <EventGalleryMosaic
        eyebrow="PHOTO STORY"
        headline="Atmosphere, table craft and food detail."
        body="Select any frame to view closer."
        imageKeys={config.photoStoryKeys}
        surface="paper"
        variant="photo-story"
      />

      {/* SECTION 07: RELATED OCCASIONS (Horizontal navigation with photo previews) */}
      <AdjacentOccasionNav category={category} prev={prev} next={next} />

      {/* SECTION 08: FAQ (Restrained single-column accordion) */}
      <EventFaqSection
        eyebrow={`${category.name.toUpperCase()} QUESTIONS`}
        headline="A few things worth knowing."
        items={category.faqs.slice(0, 4)}
        surface="softwhite"
      />

      {/* SECTION 09: FINAL ENQUIRY (Full-width photographic dark CTA with contact prefill) */}
      <EventEnquiryBand
        eyebrow={`${category.name.toUpperCase()} / ${occasion.title.toUpperCase()}`}
        headline={occasion.closingLine}
        body={`Share your date, venue and approximate guest count for ${occasion.title.toLowerCase()}. We'll begin a conversation around the food, pacing and service that fit the gathering.`}
        ctaLabel={planCtaLabel}
        categorySlug={category.slug}
        occasionSlug={occasion.slug}
        backdropKey={heroImageKey}
        fullBleed
      />
    </>
  );
}
