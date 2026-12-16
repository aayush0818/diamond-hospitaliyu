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
    src: DRIVE_PHOTOS.royalGreekKeyTurbanedBuffet,
    alt: "Black-and-gold Greek-key royal buffet tended by turbaned Diamond Hospitality stewards in ceremonial blazers",
    objectPosition: "object-[50%_38%]",
  },
  "flow-brief": {
    src: DRIVE_PHOTOS.intimateTurbanedHosts,
    alt: "Turbaned Diamond Hospitality hosts and service leads coordinating guest reception details before service",
    objectPosition: "object-[50%_28%]",
  },
  "flow-plan": {
    src: DRIVE_PHOTOS.tablescapeWhiteBrigade,
    alt: "Uniformed Diamond Hospitality culinary and service brigade aligned along a long ceremonial banquet table",
    objectPosition: "object-[50%_32%]",
  },
  "flow-table": {
    src: DRIVE_PHOTOS.copperHandiSpicedMacro,
    alt: "Gleaming hammered copper handi brimming with vibrant slow-simmered spiced vegetarian delicacies by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "flow-preparation": {
    src: DRIVE_PHOTOS.diamondChefLiveGriddle,
    alt: "Diamond Hospitality chef in crisp crested white jacket preparing fresh dosa live on a dark stone griddle",
    objectPosition: "object-[50%_26%]",
  },
  "flow-occasion": {
    src: DRIVE_PHOTOS.goldenLanternBrassChafers,
    alt: "Twilight golden domed brass chafers glowing warmly beside pierced Moroccan brass lanterns during evening service",
    objectPosition: "object-center",
  },
  "flow-last-plate": {
    src: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
    alt: "Plated signature dark chocolate cylindrical dessert finished with crisp garnish by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-food-range": {
    src: DRIVE_PHOTOS.earthenHandiStoneHearth,
    alt: "Rustic hammered-copper and clay handis set over stone hearths beneath tropical palms by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-live-culinary": {
    src: DRIVE_PHOTOS.oliveGreenTrolley,
    alt: "Emerald-olive vintage live catering trolley framed by fairy-lit evening palms by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-scale": {
    src: DRIVE_PHOTOS.tablescapeChefBrigade,
    alt: "Coordinated Diamond Hospitality chef team prepared to serve substantial banquet gatherings with steady pacing",
    objectPosition: "object-[50%_30%]",
  },
  "diff-team": {
    src: DRIVE_PHOTOS.royalGreenChefBrigade,
    alt: "Full uniformed Diamond Hospitality chef brigade in crisp white toques standing ready behind gleaming golden chafers",
    objectPosition: "object-[50%_40%]",
  },
  "diff-menus": {
    src: DRIVE_PHOTOS.artisanOakPlatterFlatbread,
    alt: "Artisan gourmet flatbread plated on an engraved rustic oak wooden platter by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-infra": {
    src: DRIVE_PHOTOS.sunlitBallroomCopperLine,
    alt: "Sunlit modern hotel ballroom with floor-to-ceiling windows and a sweeping hammered-copper chafer line by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-heritage": {
    src: DRIVE_PHOTOS.royalHeritageCarvedBuffet,
    alt: "Ornate carved heritage buffet framed by jewel-toned drapes and glowing display arches reflecting four decades of craft",
    objectPosition: "object-center",
  },
  "sense-sight": {
    src: DRIVE_PHOTOS.foodSushiAvocadoRoll,
    alt: "Handcrafted vegetarian avocado sushi rolls plated with visual balance by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "sense-sound": {
    src: DRIVE_PHOTOS.foodOrientalWok,
    alt: "High-flame Oriental wok noodles tossed live to order by Diamond Hospitality chefs",
    objectPosition: "object-center",
  },
  "sense-smell": {
    src: DRIVE_PHOTOS.copperChafersLanternGlow,
    alt: "Warm glowing copper chafers and pierced brass lantern radiating the aroma of slow-simmered Indian gravies",
    objectPosition: "object-center",
  },
  "sense-taste": {
    src: DRIVE_PHOTOS.oliveTieredBrassStation,
    alt: "Olive-green tiered brass and floral tasting counter displaying handcrafted small plates by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "sense-touch": {
    src: DRIVE_PHOTOS.foodIndianNaanCurry,
    alt: "Warm blistered naan breads served alongside slow-simmered vegetarian curries in hammered copper vessels",
    objectPosition: "object-center",
  },
  "sixth-sense-service": {
    src: DRIVE_PHOTOS.tablescapeCopperChafersServe,
    alt: "Attentive uniformed Diamond Hospitality chefs standing ready behind gleaming domed copper chafers",
    objectPosition: "object-[50%_34%]",
  },
};
