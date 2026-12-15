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
    src: "/images/diamond/official/thematic-events/candlelit-silk-table-closeup.webp",
    alt: "Candlelit Diamond Hospitality evening dining table dressed in textured taupe linen with amber hurricane candles, warm golden florals and soft evening bokeh",
    objectPosition: "object-[62%_46%]",
  },
  "flow-brief": {
    src: "/images/diamond/official/thematic-events/diwan-brass-lantern-table.webp",
    alt: "Warm candlelit brass-lantern host lounge table arranged for an intimate gathering conversation",
    objectPosition: "object-center",
  },
  "flow-plan": {
    src: "/images/diamond/official/thematic-events/crimson-long-banquet-table.webp",
    alt: "Architecturally aligned long banquet table with precise place settings, glassware and floral sightlines planned down to the inch",
    objectPosition: "object-center",
  },
  "flow-table": {
    src: "/images/diamond/official/food/indian-classics-paneer-feast.webp",
    alt: "Curated Indian vegetarian table spread with rich paneer gravies, warm breads and traditional accompaniments",
    objectPosition: "object-center",
  },
  "flow-preparation": {
    src: "/images/diamond/official/events/crimson-pavilion-chefs-wide.webp",
    alt: "Uniformed Diamond Hospitality culinary brigade aligning vessels, garnishes and hot lines in sequence before guests arrive",
    objectPosition: "object-center",
  },
  "flow-occasion": {
    src: "/images/diamond/official/events/grand-twilight-banquet-pavilion-buffet.webp",
    alt: "Evening banquet pavilion alive with hospitality service, dressed dining tables and attentive staff moving across the room",
    objectPosition: "object-center",
  },
  "flow-last-plate": {
    src: "/images/diamond/official/food/french-petite-plated-desserts.webp",
    alt: "Finely finished French petite patisserie desserts plated with dark chocolate mousse, gold-leaf accents and berry coulis by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "diff-food-range": {
    src: "/images/diamond/official/food/asian-dimsum-sushi-lawn-counter.webp",
    alt: "Expansive multi-cuisine culinary counter showcasing vegetarian sushi, steamed dim sum and international grazing plates",
    objectPosition: "object-center",
  },
  "diff-live-culinary": {
    src: "/images/diamond/official/food/oriental-wok-noodles.webp",
    alt: "High-flame live oriental wok noodles tossed fresh to order right in front of guests",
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
    alt: "Clean multi-bowl vegetarian Indian spread of palak, seasonal sabzi, golden kadhi and spiced lentil curry crafted for Jain and regional diets",
    objectPosition: "object-center",
  },
  "diff-infra": {
    src: "/images/diamond/official/events/small-gathering-copper-service.webp",
    alt: "Gleaming row of copper and brass service vessels, chafers and disciplined catering infrastructure arranged for seamless service",
    objectPosition: "object-center",
  },
  "diff-heritage": {
    src: "/images/diamond/official/thematic-events/royal-india-banquet-buffet.webp",
    alt: "Traditional royal Indian brass banquet service reflecting over four decades of Diamond Hospitality heritage since 1981",
    objectPosition: "object-center",
  },
  "sense-sight": {
    src: DRIVE_PHOTOS.dubaiBallroomChandeliers,
    alt: "Sweeping chandelier-lit Diamond Hospitality banquet hall arranged with luminous table settings and architectural floral splendour before guests arrive",
    objectPosition: "object-center",
  },
  "sense-sound": {
    src: "/images/diamond/official/thematic-events/sangeet-outdoor-stage-lounge.webp",
    alt: "Evening celebration stage beneath a radial gold satin canopy dressed with acoustic tabla, harmonium, microphones and glowing hospitality lounges",
    objectPosition: "object-center",
  },
  "sense-smell": {
    src: "/images/diamond/official/food/palak-paneer.webp",
    alt: "Simmering spiced Indian palak paneer in a hammered brass kadhai beside blistered warm tandoori garlic naan and fresh green herbs",
    objectPosition: "object-center",
  },
  "sense-taste": {
    src: "/images/diamond/official/food/paneer-satay.webp",
    alt: "Char-grilled spiced paneer satay skewers plated on dark slate with cool green mint chutney and crisp tangy slaw by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "sense-touch": {
    src: "/images/diamond/official/food/dal-makhani.webp",
    alt: "Warm hand-turned wooden bowl of velvety slow-simmered dal makhani resting on folded woven ochre linen with fresh cream swirl",
    objectPosition: "object-center",
  },
  "sixth-sense-service": {
    src: "/images/diamond/official/thematic-events/haveli-brass-arch-buffet.webp",
    alt: "Poised uniformed Diamond Hospitality stewards and turbaned hosts standing ready behind a carved gold jali-arch counter with gleaming brass chafing domes",
    objectPosition: "object-[50%_26%]",
  },
};
