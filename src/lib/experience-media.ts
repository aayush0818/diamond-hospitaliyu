import diamondLogoAsset from "@/assets/diamond-hospitality-logo.png.asset.json";
import { assetUrl } from "@/lib/asset-url";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import type { ExperienceMediaKey } from "@/lib/experience-data";

export interface ExperienceMediaItem {
  src: string;
  alt: string;
  objectPosition?: string;
}

export const DIAMOND_APPROVED_MARK_SRC = assetUrl(diamondLogoAsset.url);

/**
 * 20 completely unique, zero-repeat official photography slots for /diamond-experience.
 * Every image is verified for lighting, framing, and direct visual relevance to its section.
 */
export const experienceMedia: Record<ExperienceMediaKey, ExperienceMediaItem> = {
  "hero-hall": {
    src: DRIVE_PHOTOS.dubaiBallroomChandeliers,
    alt: "Palatial crimson and gold celebration ballroom illuminated by towering crystal chandeliers and dressed banquet tables by Diamond Hospitality",
    objectPosition: "object-[50%_46%]",
  },
  "flow-brief": {
    src: DRIVE_PHOTOS.qawaliCandlelitTable,
    alt: "Warm candlelit host table laid with pierced brass lanterns, silver chargers and marigold florals for an intimate gathering conversation",
    objectPosition: "object-center",
  },
  "flow-plan": {
    src: DRIVE_PHOTOS.tablescapeMarqueeGrand,
    alt: "Grand white-draped marquee banquet hall laid with symmetrical buffet stations, towering floral arrangements and gleaming chafers",
    objectPosition: "object-center",
  },
  "flow-table": {
    src: DRIVE_PHOTOS.foodIndianNaanCurry,
    alt: "Curated Indian vegetarian spread with blistered garlic naan, terracotta bowls of signature curries and fresh accompaniments",
    objectPosition: "object-center",
  },
  "flow-preparation": {
    src: DRIVE_PHOTOS.signatureBuffetChefPortrait,
    alt: "Uniformed Diamond Hospitality chef in crisp white toque inspecting ornate black-and-brass buffet vessels before guests arrive",
    objectPosition: "object-[50%_32%]",
  },
  "flow-occasion": {
    src: DRIVE_PHOTOS.signatureBuffetBrassSpotlight,
    alt: "Luxury ballroom buffet framed by geometric brass arches, copper chafers and dramatic warm overhead spotlights during evening service",
    objectPosition: "object-center",
  },
  "flow-last-plate": {
    src: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
    alt: "Sculptural dark chocolate mousse cylinder dessert plated finely for a memorable last course by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-food-range": {
    src: DRIVE_PHOTOS.royalGreenFlutedPizzaLine,
    alt: "Fluted backlit royal-green multi-cuisine catering counter showcasing live artisan ovens, brass risers and fresh botanicals",
    objectPosition: "object-center",
  },
  "diff-live-culinary": {
    src: DRIVE_PHOTOS.oliveGreenVintageTrolley,
    alt: "Floral-draped vintage emerald live catering trolley framed by fairy-lit evening palms by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-scale": {
    src: DRIVE_PHOTOS.forestChandelierBuffet,
    alt: "Botanical forest chandelier banquet hall fitted with geometric black-and-gold architectural catering counters for large-scale gatherings",
    objectPosition: "object-center",
  },
  "diff-team": {
    src: DRIVE_PHOTOS.royalGreenChefBrigade,
    alt: "Full uniformed Diamond Hospitality chef brigade in crisp white toques standing ready behind gleaming brass chafers",
    objectPosition: "object-[50%_40%]",
  },
  "diff-menus": {
    src: DRIVE_PHOTOS.foodJainSatvikSpread,
    alt: "Pure Jain and Satvik vegetarian spread prepared with dedicated kitchen discipline and regional depth by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-infra": {
    src: DRIVE_PHOTOS.canePavilionBrigade,
    alt: "Backlit woven-cane architectural pagoda catering pavilion tended by uniformed turbaned stewards",
    objectPosition: "object-[50%_40%]",
  },
  "diff-heritage": {
    src: DRIVE_PHOTOS.goldenBuffetPlateCrest,
    alt: "Architectural brass-and-gold Plate Counter embossed with the Diamond Hospitality crest reflecting over four decades of heritage",
    objectPosition: "object-[50%_42%]",
  },
  "sense-sight": {
    src: DRIVE_PHOTOS.rusticSetupLights,
    alt: "Fairy-lit evening timber pergola buffet bursting with vibrant florals and brass chafers under the open sky by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "sense-sound": {
    src: DRIVE_PHOTOS.qawaliGoldenCanopy,
    alt: "Open-air evening celebration stage beneath a radial pleated gold satin canopy dressed for live acoustic performance and hospitality",
    objectPosition: "object-center",
  },
  "sense-smell": {
    src: DRIVE_PHOTOS.foodIndianPaneerRich,
    alt: "Aromatic golden saffron paneer gravy garnished with fresh herbs and cream prepared by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "sense-taste": {
    src: DRIVE_PHOTOS.foodArtisanStarterPatty,
    alt: "Crisp herb-crusted artisan vegetarian starter plated on dark slate with vibrant mint chutney by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "sense-touch": {
    src: DRIVE_PHOTOS.foodIndianDalTadka,
    alt: "Rich tempered spiced Indian dal served piping hot in fine porcelain by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "sixth-sense-service": {
    src: DRIVE_PHOTOS.rusticTeakHosts,
    alt: "Poised uniformed Diamond Hospitality hosts standing ready behind a handcrafted teakwood pergola counter with brass vessels",
    objectPosition: "object-[50%_36%]",
  },
};
