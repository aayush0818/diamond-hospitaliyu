import { AdjacentCategoryNav } from "@/components/events/EventCategoryNav";
import {
  AlternatingOccasionShowcase,
  CategorySplitFoodHero,
  EventEditorialClosingBand,
  EventFaqWithProofSection,
  FoodForwardGalleryRibbon,
  type OccasionTabFilter,
} from "@/components/events/EventEditorialComponents";
import { getAdjacentCategories, type EventCategoryData } from "@/lib/events-data";
import { CATEGORY_EDITORIAL_CONFIG } from "@/lib/events-editorial-media";

const CORPORATE_FILTERS: readonly OccasionTabFilter[] = [
  { id: "all", label: "All Formats" },
  {
    id: "brand",
    label: "Brand & Stage",
    slugs: ["product-launches", "brand-activations", "award-nights"],
  },
  {
    id: "conferences",
    label: "Conferences & Meets",
    slugs: ["annual-meets", "conferences", "town-halls"],
  },
  {
    id: "hosting",
    label: "Executive & Team",
    slugs: ["boardroom-dinners", "team-celebrations", "institutional-gatherings"],
  },
];

/**
 * Corporate Category Page (/events/corporate)
 * Clean, schedule-led Diamond editorial layout with gliding format filters and food-first photography.
 */
export function CorporateCategoryView({ category }: { category: EventCategoryData }) {
  const { prev, next } = getAdjacentCategories("corporate");
  const config = CATEGORY_EDITORIAL_CONFIG.corporate;

  return (
    <>
      <CategorySplitFoodHero
        categoryName={category.name}
        headlineLines={category.heroLines}
        paragraphs={[
          category.heroSupporting,
          ...(category.introParagraphs[0] ? [category.introParagraphs[0]] : []),
        ]}
        primaryPhoto={config.heroPrimaryPhoto}
        ctaLabel={category.closingCtaLabel}
        categorySlug="corporate"
        scrollTargetId="corporate-occasions"
        scrollLabel="Explore corporate formats"
      />

      <AlternatingOccasionShowcase
        id="corporate-occasions"
        eyebrow={category.occasionsEyebrow}
        headline={category.occasionsHeadline}
        intro={category.occasionsIntro}
        categorySlug="corporate"
        categoryName={category.name}
        occasions={category.occasions}
        occasionPhotos={config.occasionPhotos}
        occasionBadges={config.occasionBadges}
        filters={CORPORATE_FILTERS}
      />

      <FoodForwardGalleryRibbon
        eyebrow={config.foodRibbonEyebrow}
        headline={config.foodRibbonHeadline}
        supporting={category.featureParagraphs[0]}
        photos={config.foodRibbonPhotos}
        surface="softwhite"
      />

      <EventFaqWithProofSection
        eyebrow="CORPORATE QUESTIONS"
        headline="Practical details teams confirm early."
        items={category.faqs}
        categorySlug="corporate"
        metrics={config.proofMetrics}
      />

      <EventEditorialClosingBand
        eyebrow={category.closingEyebrow}
        prefix={config.closingPrefix}
        words={config.closingWords}
        body={category.closingBody}
        ctaLabel={category.closingCtaLabel}
        categorySlug="corporate"
      />

      <AdjacentCategoryNav prev={prev} next={next} />
    </>
  );
}
