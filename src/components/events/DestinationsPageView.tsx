import { AdjacentCategoryNav } from "@/components/events/EventCategoryNav";
import {
  AlternatingFeatureShowcase,
  CategorySplitFoodHero,
  EventEditorialClosingBand,
  EventFaqWithProofSection,
  FoodForwardGalleryRibbon,
  type AlternatingFeatureItem,
} from "@/components/events/EventEditorialComponents";
import {
  destinationsPageContent,
  getAdjacentCategories,
  type EventCategoryData,
} from "@/lib/events-data";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import { CATEGORY_EDITORIAL_CONFIG } from "@/lib/events-editorial-media";

const DESTINATION_MODULE_MEDIA: readonly {
  badge: string;
  eyebrow: string;
  photo: { src: string; alt: string; objectPosition?: string };
}[] = [
  {
    eyebrow: "THE BRIGADE",
    badge: "SELF-CONTAINED TRAVELLING KITCHENS",
    photo: {
      src: DRIVE_PHOTOS.tablescapeChefBrigade,
      alt: "Uniformed Diamond Hospitality culinary brigade ready behind dressed destination service counters",
    },
  },
  {
    eyebrow: "MULTI-DAY MENUS",
    badge: "NO TWO MEALS EVER REPEAT",
    photo: {
      src: DRIVE_PHOTOS.foodIndianNaanCurry,
      alt: "Signature Diamond Hospitality multi-day Indian feast prepared fresh on location",
    },
  },
  {
    eyebrow: "THE SETTING",
    badge: "PALACES, RESORTS & HERITAGE ESTATES",
    photo: {
      src: DRIVE_PHOTOS.qawaliGoldenCanopy,
      alt: "Destination courtyard lounge and golden dining canopy styled under evening light",
    },
  },
  {
    eyebrow: "CONTINUITY",
    badge: "SUNRISE TO MIDNIGHT CARE",
    photo: {
      src: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
      alt: "Refined plated dark chocolate dessert finishing an evening destination gala",
    },
  },
];

/**
 * Destinations Category Page (/events/destinations)
 * Original Diamond Hospitality multi-day destination showcase.
 */
export function DestinationsPageView({ category }: { category: EventCategoryData }) {
  const { prev, next } = getAdjacentCategories("destinations");
  const config = CATEGORY_EDITORIAL_CONFIG.destinations;
  const content = destinationsPageContent;

  const destinationFeatures: AlternatingFeatureItem[] = content.briefSection.modules.map(
    (mod, idx) => {
      const media = DESTINATION_MODULE_MEDIA[idx] ?? DESTINATION_MODULE_MEDIA[0]!;
      return {
        number: mod.number,
        eyebrow: media.eyebrow,
        title: mod.title,
        body: mod.body,
        badge: media.badge,
        photo: media.photo,
      };
    },
  );

  return (
    <>
      <CategorySplitFoodHero
        categoryName={category.name}
        headlineLines={category.heroLines}
        paragraphs={[category.heroSupporting, category.introParagraphs[0]]}
        primaryPhoto={config.heroPrimaryPhoto}
        ctaLabel={category.closingCtaLabel}
        categorySlug="destinations"
        scrollTargetId="destination-brief"
        scrollLabel="How destination events work"
      />

      <AlternatingFeatureShowcase
        id="destination-brief"
        eyebrow={content.briefSection.eyebrow}
        headline={content.briefSection.headline}
        intro="When celebrations travel across cities, continuity comes from planning the brigade, menu, and venue logistics as one seamless experience."
        items={destinationFeatures}
        ctaLabel={category.closingCtaLabel}
        categorySlug="destinations"
      />

      <FoodForwardGalleryRibbon
        eyebrow={config.foodRibbonEyebrow}
        headline={config.foodRibbonHeadline}
        supporting={category.featureParagraphs[0]}
        photos={config.foodRibbonPhotos}
        surface="softwhite"
      />

      <EventFaqWithProofSection
        eyebrow="DESTINATION QUESTIONS"
        headline="Key logistics families and planners ask early."
        items={category.faqs}
        categorySlug="destinations"
        metrics={config.proofMetrics}
      />

      <EventEditorialClosingBand
        eyebrow={category.closingEyebrow}
        prefix={config.closingPrefix}
        words={config.closingWords}
        body={category.closingBody}
        ctaLabel={category.closingCtaLabel}
        categorySlug="destinations"
      />

      <AdjacentCategoryNav prev={prev} next={next} />
    </>
  );
}
