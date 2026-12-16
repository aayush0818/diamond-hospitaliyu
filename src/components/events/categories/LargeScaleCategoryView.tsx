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
 * Large Scale Category Page (/events/large-scale)
 * Clean, spacious food-and-operations showcase for exhibitions, sports, concerts & public gatherings.
 */
export function LargeScaleCategoryView({ category }: { category: EventCategoryData }) {
  const { prev, next } = getAdjacentCategories("large-scale");
  const config = CATEGORY_EDITORIAL_CONFIG["large-scale"];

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
        categorySlug="large-scale"
        scrollTargetId="largescale-occasions"
        scrollLabel="Explore large-scale formats"
      />

      <AlternatingOccasionShowcase
        id="largescale-occasions"
        eyebrow={category.occasionsEyebrow}
        headline={category.occasionsHeadline}
        intro={category.occasionsIntro}
        categorySlug="large-scale"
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
        eyebrow="LARGE-SCALE QUESTIONS"
        headline="Operational details organisers confirm early."
        items={category.faqs}
        categorySlug="large-scale"
        metrics={config.proofMetrics}
      />

      <EventEditorialClosingBand
        eyebrow={category.closingEyebrow}
        prefix={config.closingPrefix}
        words={config.closingWords}
        body={category.closingBody}
        ctaLabel={category.closingCtaLabel}
        categorySlug="large-scale"
      />

      <AdjacentCategoryNav prev={prev} next={next} />
    </>
  );
}
