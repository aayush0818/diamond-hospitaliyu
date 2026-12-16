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
 * Weddings Category Page (/events/weddings)
 * Original Diamond Hospitality editorial flow:
 * 01. Reversed Framed Split Hero
 * 02. 2-Column Magazine Occasion Grid
 * 03. Food-Forward Culinary Contact Sheet
 * 04. Milestone Proof Bar + Clean 4/8 Split FAQ
 * 05. Signature Dark Typewriter Closing Band + Adjacent Category Nav
 */
export function WeddingsCategoryView({ category }: { category: EventCategoryData }) {
  const { prev, next } = getAdjacentCategories("weddings");
  const config = CATEGORY_EDITORIAL_CONFIG.weddings;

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
        categorySlug="weddings"
        scrollTargetId="wedding-occasions"
        scrollLabel="Explore wedding occasions"
      />

      <AlternatingOccasionShowcase
        id="wedding-occasions"
        eyebrow={category.occasionsEyebrow}
        headline={category.occasionsHeadline}
        intro={category.occasionsIntro}
        categorySlug="weddings"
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
        eyebrow="WEDDING QUESTIONS"
        headline="Things families often ask early on."
        items={category.faqs}
        categorySlug="weddings"
        metrics={config.proofMetrics}
      />

      <EventEditorialClosingBand
        eyebrow={category.closingEyebrow}
        prefix={config.closingPrefix}
        words={config.closingWords}
        body={category.closingBody}
        ctaLabel={category.closingCtaLabel}
        categorySlug="weddings"
      />

      <AdjacentCategoryNav prev={prev} next={next} />
    </>
  );
}
