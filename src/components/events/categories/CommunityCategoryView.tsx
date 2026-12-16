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
 * Community Category Page (/events/community)
 * Pure vegetarian, Jain & Satvik focused Diamond editorial showcase.
 */
export function CommunityCategoryView({ category }: { category: EventCategoryData }) {
  const { prev, next } = getAdjacentCategories("community");
  const config = CATEGORY_EDITORIAL_CONFIG.community;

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
        categorySlug="community"
        scrollTargetId="community-occasions"
        scrollLabel="Explore community gatherings"
      />

      <AlternatingOccasionShowcase
        id="community-occasions"
        eyebrow={category.occasionsEyebrow}
        headline={category.occasionsHeadline}
        intro={category.occasionsIntro}
        categorySlug="community"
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
        eyebrow="COMMUNITY QUESTIONS"
        headline="Details committees and families check first."
        items={category.faqs}
        categorySlug="community"
        metrics={config.proofMetrics}
      />

      <EventEditorialClosingBand
        eyebrow={category.closingEyebrow}
        prefix={config.closingPrefix}
        words={config.closingWords}
        body={category.closingBody}
        ctaLabel={category.closingCtaLabel}
        categorySlug="community"
      />

      <AdjacentCategoryNav prev={prev} next={next} />
    </>
  );
}
