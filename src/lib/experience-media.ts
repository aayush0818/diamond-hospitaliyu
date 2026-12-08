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
 * Documented in /public/images/diamond/official/manifest.json.
 */
export const experienceMedia: Record<ExperienceMediaKey, ExperienceMediaItem> = {
  "hero-hall": {
    src: "/images/diamond/official/thematic-events/chandelier-pavilion-dining.webp",
    alt: "Grand Diamond Hospitality evening dining pavilion laid with crystal chandeliers, gold-draped columns and candlelit tables before guests arrive",
    objectPosition: "object-center",
  },
  "flow-brief": {
    src: "/images/diamond/official/events/royal-green-floral-buffet.webp",
    alt: "Wide evening emerald-and-gold banquet counter crowned by a glowing floral arch, brass domed chafers and architectural uplighting by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "flow-plan": {
    src: DRIVE_PHOTOS.oliveGreenTrolley,
    alt: "Architectural olive-green outdoor buffet trolley and spatial counter plan arranged beneath twilight palms by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "flow-table": {
    src: "/images/diamond/official/thematic-events/candlelit-silk-table-closeup.webp",
    alt: "Formal candlelit dining table by Diamond Hospitality dressed in textured taupe linen with silver chargers, slate-blue napkins, amber hurricane candles and golden florals",
    objectPosition: "object-center",
  },
  "flow-preparation": {
    src: "/images/diamond/official/events/rustic-wood-soup-station.webp",
    alt: "Illuminated rustic timber-and-cane outdoor Soup Station live counter glowing beneath lush palms with vintage lanterns and copper urns by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "flow-occasion": {
    src: DRIVE_PHOTOS.redRoseCandelabraBanquet,
    alt: "Warmly lit crimson evening banquet pavilion dressed with rose candelabras as hospitality unfolds around the room",
    objectPosition: "object-center",
  },
  "flow-last-plate": {
    src: "/images/diamond/official/food/french-petite-plated-desserts.webp",
    alt: "Finely finished French petite patisserie desserts plated with dark chocolate mousse, gold-leaf accents and berry coulis by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-food-range": {
    src: "/images/diamond/official/food/golden-garden-salad-buffet.webp",
    alt: "Abundant golden-draped twilight garden buffet spread by Diamond Hospitality with fresh salads, cold starters on brass risers and stacked porcelain plates",
    objectPosition: "object-center",
  },
  "diff-live-culinary": {
    src: DRIVE_PHOTOS.canePavilionCounter,
    alt: "Woven-cane and teak live culinary station illuminated beneath evening fairy lights by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-scale": {
    src: DRIVE_PHOTOS.forestCanopyChandeliers,
    alt: "Expansive botanical chandelier banquet hall prepared by Diamond Hospitality for large-scale catered celebrations",
    objectPosition: "object-center",
  },
  "diff-team": {
    src: "/images/diamond/official/events/white-gold-lawn-banquet-chefs.webp",
    alt: "Uniformed Diamond Hospitality chefs in white coats and toques tending an illuminated outdoor kitchen pavilion behind white-and-gold banquet tables",
    objectPosition: "object-center",
  },
  "diff-menus": {
    src: "/images/diamond/official/food/jain-satvik-indian-spread.webp",
    alt: "Clean multi-bowl vegetarian Indian spread of palak, seasonal sabzi, golden kadhi and spiced lentil curry by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-infra": {
    src: "/images/diamond/official/events/outdoor-soup-service-counter.webp",
    alt: "Outdoor Diamond Hospitality catering infrastructure with stacked gold-rimmed porcelain soup bowls, kettles, patio heaters and draped twilight dining pavilion",
    objectPosition: "object-center",
  },
  "diff-heritage": {
    src: "/images/diamond/official/events/small-gathering-chef-team.webp",
    alt: "Three uniformed Diamond Hospitality chefs in white coats and toques standing ready behind an intimate black-and-gold draped buffet counter",
    objectPosition: "object-[50%_25%]",
  },
  "sense-sight": {
    src: "/images/diamond/official/thematic-events/silk-route-evening-tablescape.webp",
    alt: "Candlelit evening banquet table by Diamond Hospitality glowing with a pierced brass lantern, cobalt napkins, silver chargers and warm florals",
    objectPosition: "object-center",
  },
  "sense-sound": {
    src: "/images/diamond/official/food/khaugalli-mysore-pudla.webp",
    alt: "Crisp golden Mumbai Khaugalli Mysore Pudla prepared fresh and plated beneath the Diamond Hospitality menu card",
    objectPosition: "object-[50%_82%]",
  },
  "sense-smell": {
    src: DRIVE_PHOTOS.foodBangkokBlueRice,
    alt: "Aromatic butterfly-pea blue jasmine rice paired with fragrant golden Thai yellow curry by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "sense-taste": {
    src: DRIVE_PHOTOS.foodChaatCrystalCoupes,
    alt: "Jewel-like layered Indian chaat presented in crystal coupes on a hammered brass tray by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "sense-touch": {
    src: "/images/diamond/official/food/live-chaat-platter.webp",
    alt: "Crisp papdi and dahi chaat garnished with ruby pomegranate seeds, golden sev, whipped curd and fresh chutneys by Diamond Hospitality",
    objectPosition: "object-[50%_62%]",
  },
  "sixth-sense-service": {
    src: "/images/diamond/official/events/small-gathering-copper-service.webp",
    alt: "Attentive suited Diamond Hospitality banquet captain standing behind gleaming copper-domed chafing dishes in a warm wood-paneled dining room",
    objectPosition: "object-[50%_20%]",
  },
};
