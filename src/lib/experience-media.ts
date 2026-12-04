import diamondFeatured from "@/assets/diamond-featured.jpg";
import diamondHall from "@/assets/diamond-hall.jpg";
import diamondHero from "@/assets/diamond-hero.jpg";
import diamondLogoAsset from "@/assets/diamond-hospitality-logo.png.asset.json";
import diamondMenu from "@/assets/diamond-menu.jpg";
import diamondPhilosophy from "@/assets/diamond-philosophy-upload.jpg";
import upload3 from "@/assets/diamond-upload-3.jpg.asset.json";
import upload4 from "@/assets/diamond-upload-4.jpg.asset.json";
import upload8 from "@/assets/diamond-upload-8.jpg.asset.json";
import expBriefPlanning from "@/assets/images/exp_brief_planning_1796284597280.jpg";
import expChefMentoring from "@/assets/images/exp_chef_mentoring_1796285320234.jpg";
import expKitchenInfra from "@/assets/images/exp_kitchen_infra_1796284594998.jpg";
import expSixthSenseService from "@/assets/images/exp_sixth_sense_service_1796285320627.jpg";
import liveChaat from "@/assets/live-chaat.jpg";
import liveDessert from "@/assets/live-dessert.jpg";
import rangeAsianWok from "@/assets/range-asian-wok.jpg";
import rangeJainSatvik from "@/assets/range-jain-satvik.jpg";
import rangeModernIndian from "@/assets/range-modern-indian.jpg";
import rangeRegionalKitchens from "@/assets/range-regional-kitchens.jpg";
import rangeStreetFood from "@/assets/range-street-food.jpg";
import rangeWok from "@/assets/range-wok.jpg";
import { assetUrl } from "@/lib/asset-url";
import type { ExperienceMediaKey } from "@/lib/experience-data";

export interface ExperienceMediaItem {
  src: string;
  alt: string;
  objectPosition?: string;
}

export const DIAMOND_APPROVED_MARK_SRC = assetUrl(diamondLogoAsset.url);

/**
 * 20 completely unique, zero-repeat local photography slots for /diamond-experience.
 * Documented in /public/images/experience/manifest.json.
 */
export const experienceMedia: Record<ExperienceMediaKey, ExperienceMediaItem> = {
  "hero-hall": {
    src: diamondHall,
    alt: "A prepared evening banquet hall laid with candles, florals and glassware before guests arrive",
    objectPosition: "object-center",
  },
  "flow-brief": {
    src: expBriefPlanning,
    alt: "Event planning table arranged with banquet floorplans, textile swatches, floral stems and brassware samples",
    objectPosition: "object-center",
  },
  "flow-plan": {
    src: assetUrl(upload3.url),
    alt: "Banquet dining layout and floral staging coordinated into a considered event plan",
    objectPosition: "object-center",
  },
  "flow-table": {
    src: rangeModernIndian,
    alt: "Composed contemporary vegetarian courses arranged cleanly for the occasion table",
    objectPosition: "object-center",
  },
  "flow-preparation": {
    src: diamondPhilosophy,
    alt: "Culinary preparation and composed plating sequence coming together before service",
    objectPosition: "object-center",
  },
  "flow-occasion": {
    src: assetUrl(upload4.url),
    alt: "Guests gathered across a warmly lit banquet hall as hospitality unfolds around the room",
    objectPosition: "object-center",
  },
  "flow-last-plate": {
    src: liveDessert,
    alt: "Chef hands delicately garnishing handcrafted saffron sweets with rose petals on hammered brass",
    objectPosition: "object-center",
  },
  "diff-food-range": {
    src: diamondMenu,
    alt: "An abundant multi-dish vegetarian banquet spread presented across brass handis and marble risers",
    objectPosition: "object-center",
  },
  "diff-live-culinary": {
    src: rangeAsianWok,
    alt: "Chef hands tossing fresh noodles and vegetables over high flame at a live wok station",
    objectPosition: "object-[50%_38%]",
  },
  "diff-scale": {
    src: assetUrl(upload8.url),
    alt: "An expansive banquet hall arranged for a large-scale catered celebration",
    objectPosition: "object-center",
  },
  "diff-team": {
    src: rangeStreetFood,
    alt: "Two hospitality and culinary team members coordinating closely at a live counter",
    objectPosition: "object-[50%_20%]",
  },
  "diff-menus": {
    src: rangeJainSatvik,
    alt: "A curated variety of plated traditional and Satvik vegetarian dishes in brass bowls",
    objectPosition: "object-center",
  },
  "diff-infra": {
    src: expKitchenInfra,
    alt: "Commercial catering kitchen prep line with brass handis, spice mise en place and chefs working",
    objectPosition: "object-center",
  },
  "diff-heritage": {
    src: expChefMentoring,
    alt: "An experienced senior executive chef mentoring a younger chef over a hammered brass vessel",
    objectPosition: "object-[50%_22%]",
  },
  "sense-sight": {
    src: diamondHero,
    alt: "A long candlelit evening banquet table glowing with florals, brassware and composed place settings",
    objectPosition: "object-center",
  },
  "sense-sound": {
    src: rangeWok,
    alt: "Chef hands tossing fresh ingredients in a flaming wok over high heat with rising steam",
    objectPosition: "object-[50%_40%]",
  },
  "sense-smell": {
    src: rangeRegionalKitchens,
    alt: "Brass platters of freshly tempered spices, kadhi, curry leaves, khaman and warm flatbreads",
    objectPosition: "object-center",
  },
  "sense-taste": {
    src: diamondFeatured,
    alt: "Close-up of a richly spiced slow-cooked vegetarian dish garnished with herbs and pomegranate",
    objectPosition: "object-center",
  },
  "sense-touch": {
    src: liveChaat,
    alt: "Hands assembling crisp chaat to order over hammered brass bowls of fresh chutneys",
    objectPosition: "object-[50%_28%]",
  },
  "sixth-sense-service": {
    src: expSixthSenseService,
    alt: "An attentive hospitality server gently placing a plated vegetarian dish onto a candlelit dining table",
    objectPosition: "object-[50%_22%]",
  },
};
