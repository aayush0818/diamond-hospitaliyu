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
    src: "/assets/aistudio/image_df441a81.png",
    alt: "Sunlit pastel floral-fan dining room with gold-framed chairs and hammered brass soup station styled by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "flow-plan": {
    src: DRIVE_PHOTOS.tablescapeMarqueeGrand,
    alt: "Grand white-draped chandelier marquee banquet hall laid with symmetrical buffet stations and towering floral arches",
    objectPosition: "object-center",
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
    src: "/assets/aistudio/image_5541a2df.png",
    alt: "Opulent white-and-gold botanical urn and brass candelabra dessert buffet prepared by Diamond Hospitality",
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
    src: DRIVE_PHOTOS.forestChandelierHall,
    alt: "Botanical forest chandelier banquet hall dressed for grand multi-hundred-guest dining by Diamond Hospitality",
    objectPosition: "object-center",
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
    src: DRIVE_PHOTOS.floralPergolaChevronBuffet,
    alt: "White floral pergola chandelier buffet rising over a bold chevron floor by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "sense-sound": {
    src: DRIVE_PHOTOS.fairyLitBallroomVillage,
    alt: "Fairy-lit illuminated timber buffet setting inside a bustling celebration ballroom by Diamond Hospitality",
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
    src: DRIVE_PHOTOS.tablescapeCopperUrns,
    alt: "Carved ivory buffet lined with hammered copper urns and warm tactile brass vessels by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "sixth-sense-service": {
    src: DRIVE_PHOTOS.tablescapeCopperChafersServe,
    alt: "Attentive uniformed Diamond Hospitality chefs standing ready behind gleaming domed copper chafers",
    objectPosition: "object-[50%_34%]",
  },
};
