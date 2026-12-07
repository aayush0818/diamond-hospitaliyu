import diamondLogoAsset from "@/assets/diamond-hospitality-logo.png.asset.json";
import upload3 from "@/assets/diamond-upload-3.jpg.asset.json";
import upload4 from "@/assets/diamond-upload-4.jpg.asset.json";
import upload8 from "@/assets/diamond-upload-8.jpg.asset.json";
import { assetUrl } from "@/lib/asset-url";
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
    src: assetUrl(upload3.url),
    alt: "Banquet dining layout and floral staging coordinated into a considered event plan",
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
    src: assetUrl(upload4.url),
    alt: "Guests gathered across a warmly lit banquet hall as hospitality unfolds around the room",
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
    src: "/images/diamond/official/food/oriental-wok-noodles.webp",
    alt: "Glossy stir-fried Oriental wok noodles and crisp vegetables prepared fresh with dipping sauces by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-scale": {
    src: assetUrl(upload8.url),
    alt: "An expansive banquet hall arranged for a large-scale catered celebration",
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
    src: "/images/diamond/official/food/gujarat-ni-rasoi-swati.webp",
    alt: "Authentic Gujarati Swati-inspired vegetarian speciality garnished with fresh herbs, grated coconut and green chutney by Diamond Hospitality",
    objectPosition: "object-[50%_72%]",
  },
  "sense-taste": {
    src: "/images/diamond/official/food/diamond-chaat-cones.webp",
    alt: "Architectural brass display tree holding crisp filled chaat cones beside the official gold-monogrammed Diamond Hospitality card",
    objectPosition: "object-[50%_62%]",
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
