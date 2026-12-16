import { AdjacentCategoryNav } from "@/components/events/EventCategoryNav";
import {
  AlternatingOccasionShowcase,
  CategorySplitFoodHero,
  EventEditorialClosingBand,
  EventFaqWithProofSection,
  FoodForwardGalleryRibbon,
} from "@/components/events/EventEditorialComponents";
import { getAdjacentCategories, type EventCategoryData } from "@/lib/events-data";
import { CATEGORY_EDITORIAL_CONFIG } from "@/lib/events-editorial-media";

/**
 * Private Category Page (/events/private)
 * Airy, warm, food-first Diamond editorial flow for intimate celebrations.
 */
export function PrivateCategoryView({ category }: { category: EventCategoryData }) {
  const { prev, next } = getAdjacentCategories("private");
  const config = CATEGORY_EDITORIAL_CONFIG.private;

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
        categorySlug="private"
        scrollTargetId="private-occasions"
        scrollLabel="Explore private gatherings"
      />

      <AlternatingOccasionShowcase
        id="private-occasions"
        eyebrow={category.occasionsEyebrow}
        headline={category.occasionsHeadline}
        intro={category.occasionsIntro}
        categorySlug="private"
        categoryName={category.name}
        occasions={category.occasions}
        occasionPhotos={config.occasionPhotos}
        occasionBadges={config.occasionBadges}
      />

      <FoodForwardGalleryRibbon
        eyebrow={config.foodRibbonEyebrow}
        headline={config.foodRibbonHeadline}
        supporting={category.featureParagraphs[0]}
        photos={config.foodRibbonPhotos}
        surface="softwhite"
      />

      <EventFaqWithProofSection
        eyebrow="PRIVATE GATHERING QUESTIONS"
        headline="What hosts usually ask before planning."
        items={category.faqs}
        categorySlug="private"
        metrics={config.proofMetrics}
      />

      <EventEditorialClosingBand
        eyebrow={category.closingEyebrow}
        prefix={config.closingPrefix}
        words={config.closingWords}
        body={category.closingBody}
        ctaLabel={category.closingCtaLabel}
        categorySlug="private"
      />

      <AdjacentCategoryNav prev={prev} next={next} />
    </>
  );
}
