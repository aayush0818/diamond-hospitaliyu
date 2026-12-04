import upload2 from "@/assets/diamond-upload-2.jpg.asset.json";
import upload3 from "@/assets/diamond-upload-3.jpg.asset.json";
import upload4 from "@/assets/diamond-upload-4.jpg.asset.json";
import upload5 from "@/assets/diamond-upload-5.jpg.asset.json";
import upload6 from "@/assets/diamond-upload-6.jpg.asset.json";
import upload7 from "@/assets/diamond-upload-7.jpg.asset.json";
import upload8 from "@/assets/diamond-upload-8.jpg.asset.json";
import diamondWedding from "@/assets/diamond-wedding.jpg";
import diamondHall from "@/assets/diamond-hall.jpg";
import diamondHero from "@/assets/diamond-hero.jpg";
import diamondMenu from "@/assets/diamond-menu.jpg";
import diamondFeatured from "@/assets/diamond-featured.jpg";
import diamondDrinks from "@/assets/diamond-drinks.jpg";
import diamondDrinks2 from "@/assets/diamond-drinks-2.jpg";
import diamondGift from "@/assets/diamond-gift.jpg";
import diamondPhilosophy from "@/assets/diamond-philosophy-upload.jpg";
import liveChaat from "@/assets/live-chaat.jpg";
import liveDessert from "@/assets/live-dessert.jpg";
import rangeIndianClassics from "@/assets/range-indian-classics.jpg";
import rangeRegionalKitchens from "@/assets/range-regional-kitchens.jpg";
import rangeAsianWok from "@/assets/range-asian-wok.jpg";
import rangeItalian from "@/assets/range-italian.jpg";
import rangeMediterranean from "@/assets/range-mediterranean.jpg";
import rangeStreetFood from "@/assets/range-street-food.jpg";
import rangeModernIndian from "@/assets/range-modern-indian.jpg";
import rangeJainSatvik from "@/assets/range-jain-satvik.jpg";
import rangeDesserts from "@/assets/range-desserts.jpg";
import rangeWokAlt from "@/assets/range-wok.jpg";
import diamondGem from "@/assets/diamond-gem.jpg";
import venueDestination from "@/assets/venue-destination.jpg";
import themeHavelis from "@/assets/images/theme_havelis_rajasthan_1796061228218.jpg";
import themeCherry from "@/assets/images/theme_cherry_blossom_1796061231133.jpg";
import themeSeoul from "@/assets/images/theme_seoul_to_soul_1796061229864.jpg";
import cuisineAmerican from "@/assets/images/cuisine_american_1796061232355.jpg";
import cuisineMolecular from "@/assets/images/cuisine_molecular_gastronomy_1796061233446.jpg";
import platePrep from "@/assets/images/plate_stage_beginning_1796061236154.jpg";
import { assetUrl } from "@/lib/asset-url";
import type { EventCategorySlug, EventImageKey } from "@/lib/events-data";

export interface EventMediaAsset {
  src: string;
  alt: string;
  caption?: string;
  categoryLabel?: string;
  objectPosition?: string;
  /** True when the asset is an illustrative editorial stand-in rather than a verified on-site Diamond event photo */
  illustrative?: boolean;
}

export const eventMedia: Record<EventImageKey, EventMediaAsset> = {
  "events-hero": {
    src: assetUrl(upload3.url),
    alt: "An outdoor Diamond Hospitality event dining setup arranged for guests",
    caption: "Outdoor dining prepared by Diamond Hospitality",
    categoryLabel: "Events",
    objectPosition: "object-center",
  },
  "wedding-main": {
    src: assetUrl(upload4.url),
    alt: "A wedding celebration catered by Diamond Hospitality",
    caption: "Wedding celebration hospitality",
    categoryLabel: "Weddings",
    objectPosition: "object-center",
  },
  "wedding-hall": {
    src: diamondHall,
    alt: "A grand banquet hall arranged with warm candlelight for an evening celebration",
    caption: "Evening banquet dining room",
    categoryLabel: "Weddings",
    objectPosition: "object-center",
  },
  "wedding-table": {
    src: diamondWedding,
    alt: "A formally laid wedding table with tableware and warm lighting",
    caption: "Wedding table presentation",
    categoryLabel: "Weddings",
    objectPosition: "object-center",
  },
  "wedding-chaat": {
    src: liveChaat,
    alt: "A live Indian chaat counter prepared freshly for guests",
    caption: "Live chaat counter service",
    categoryLabel: "Live Stations",
    objectPosition: "object-center",
  },
  "wedding-dessert": {
    src: liveDessert,
    alt: "Handcrafted desserts finished to order at a celebration counter",
    caption: "Live dessert finishing",
    categoryLabel: "Presentation",
    objectPosition: "object-center",
  },
  "wedding-thali": {
    src: rangeIndianClassics,
    alt: "Traditional Indian vegetarian dishes arranged in brass serving vessels",
    caption: "Traditional Indian brass service",
    categoryLabel: "Indian Classics",
    objectPosition: "object-center",
  },
  "corporate-main": {
    src: assetUrl(upload5.url),
    alt: "A corporate gathering catered with structured buffet presentation",
    caption: "Corporate event hospitality",
    categoryLabel: "Corporate",
    objectPosition: "object-center",
  },
  "corporate-dining": {
    src: diamondHero,
    alt: "A composed dining room set for a formal evening meal",
    caption: "Composed evening dining setting",
    categoryLabel: "Corporate",
    objectPosition: "object-center",
  },
  "corporate-modern": {
    src: rangeModernIndian,
    alt: "Contemporary plated vegetarian dish with crisp garnishes",
    caption: "Contemporary plated presentation",
    categoryLabel: "Presentation",
    objectPosition: "object-center",
  },
  "corporate-drinks": {
    src: diamondDrinks,
    alt: "Refreshment glasses prepared neatly for guest arrival service",
    caption: "Arrival refreshment service",
    categoryLabel: "Corporate",
    objectPosition: "object-center",
  },
  "corporate-italian": {
    src: rangeItalian,
    alt: "Artisan pastas, salads and freshly baked breads laid on a sharing table",
    caption: "European sharing spread",
    categoryLabel: "Corporate",
    objectPosition: "object-center",
  },
  "private-main": {
    src: assetUrl(upload6.url),
    alt: "An intimate private dinner table prepared for family and friends",
    caption: "Private celebration table",
    categoryLabel: "Private",
    objectPosition: "object-center",
  },
  "private-home": {
    src: assetUrl(upload2.url),
    alt: "A warm celebration setting styled for personal hospitality",
    caption: "Intimate celebration setting",
    categoryLabel: "Private",
    objectPosition: "object-center",
  },
  "private-sweets": {
    src: rangeDesserts,
    alt: "Handcrafted Indian sweets and celebration desserts arranged for sharing",
    caption: "Celebration sweets and desserts",
    categoryLabel: "Private",
    objectPosition: "object-center",
  },
  "private-mediterranean": {
    src: rangeMediterranean,
    alt: "Fresh roasted vegetables, dips and flatbreads laid out for relaxed gathering",
    caption: "Mediterranean sharing table",
    categoryLabel: "Private",
    objectPosition: "object-center",
  },
  "private-gift": {
    src: diamondGift,
    alt: "Thoughtfully presented celebration sweets and hospitality details",
    caption: "Celebration hospitality detail",
    categoryLabel: "Private",
    objectPosition: "object-center",
  },
  "community-main": {
    src: assetUrl(upload7.url),
    alt: "A community gathering hosted with generous vegetarian hospitality",
    caption: "Community gathering service",
    categoryLabel: "Community",
    objectPosition: "object-center",
  },
  "community-feast": {
    src: diamondMenu,
    alt: "An abundant traditional vegetarian spread prepared for shared dining",
    caption: "Shared banquet spread",
    categoryLabel: "Community",
    objectPosition: "object-center",
  },
  "community-satvik": {
    src: rangeJainSatvik,
    alt: "Thoughtfully prepared Jain and Satvik vegetarian dishes in brass bowls",
    caption: "Satvik & traditional preparations",
    categoryLabel: "Community",
    objectPosition: "object-center",
  },
  "community-regional": {
    src: rangeRegionalKitchens,
    alt: "Regional Indian specialities arranged in traditional serving ware",
    caption: "Regional kitchen traditions",
    categoryLabel: "Community",
    objectPosition: "object-center",
  },
  "largescale-main": {
    src: assetUrl(upload8.url),
    alt: "A large-scale Diamond Hospitality catering operation arranged for high attendance",
    caption: "Large-scale catering service",
    categoryLabel: "Large Scale",
    objectPosition: "object-center",
  },
  "largescale-outdoor": {
    src: assetUrl(upload3.url),
    alt: "An expansive outdoor event venue prepared for guest service",
    caption: "Outdoor venue service layout",
    categoryLabel: "Large Scale",
    objectPosition: "object-center",
  },
  "largescale-wok": {
    src: rangeAsianWok,
    alt: "A chef tossing fresh vegetables over high flame at a live wok station",
    caption: "Live high-flame wok counter",
    categoryLabel: "Large Scale",
    objectPosition: "object-center",
  },
  "largescale-street": {
    src: rangeStreetFood,
    alt: "Vibrant Indian street food plates assembled freshly for busy gatherings",
    caption: "High-energy street food counter",
    categoryLabel: "Large Scale",
    objectPosition: "object-center",
  },
  "destination-main": {
    src: venueDestination,
    alt: "Illustrative outdoor hospitality setting representing destination event environments",
    caption: "Illustrative destination setting",
    categoryLabel: "Destinations",
    objectPosition: "object-center",
    illustrative: true,
  },
  "destination-setting": {
    src: assetUrl(upload2.url),
    alt: "An event dining atmosphere adapted to a distinctive venue setting",
    caption: "Setting-led table arrangement",
    categoryLabel: "Destinations",
    objectPosition: "object-center",
  },
  "detail-philosophy": {
    src: diamondPhilosophy,
    alt: "Culinary preparation and attentive table craft behind a Diamond event",
    caption: "Preparation and craft",
    categoryLabel: "Behind the Table",
    objectPosition: "object-center",
  },
  "detail-featured": {
    src: diamondFeatured,
    alt: "A finely plated vegetarian dish with balanced garnishes",
    caption: "Plated culinary detail",
    categoryLabel: "Presentation",
    objectPosition: "object-center",
  },
  "detail-menu": {
    src: diamondMenu,
    alt: "A generous Diamond Hospitality banquet spread ready for guests",
    caption: "Banquet menu spread",
    categoryLabel: "Menu",
    objectPosition: "object-center",
  },
  "detail-drinks-2": {
    src: diamondDrinks2,
    alt: "Freshly garnished welcome beverages prepared for daytime service",
    caption: "Daytime welcome refreshments",
    categoryLabel: "Service",
    objectPosition: "object-center",
  },
  "detail-gem": {
    src: diamondGem,
    alt: "Warm celebratory hospitality table detail with refined tableware",
    caption: "Evening table composition",
    categoryLabel: "Table Craft",
    objectPosition: "object-center",
  },
  "detail-prep": {
    src: platePrep,
    alt: "Fresh culinary ingredients prepared and arranged ahead of service",
    caption: "Kitchen preparation ahead of service",
    categoryLabel: "Preparation",
    objectPosition: "object-center",
  },
  "detail-molecular": {
    src: cuisineMolecular,
    alt: "Finely composed contemporary vegetarian course plated with precision",
    caption: "Contemporary plated presentation",
    categoryLabel: "Modern Culinary",
    objectPosition: "object-center",
  },
  "detail-american": {
    src: cuisineAmerican,
    alt: "Generous sharing plates and handheld savoury options for lively gatherings",
    caption: "Contemporary sharing spread",
    categoryLabel: "Menu",
    objectPosition: "object-center",
  },
  "detail-seoul": {
    src: themeSeoul,
    alt: "Dark slate dining presentation with vibrant contemporary Asian flavours",
    caption: "Evening dark-slate dining detail",
    categoryLabel: "Presentation",
    objectPosition: "object-center",
  },
  "detail-cherry": {
    src: themeCherry,
    alt: "Light daytime celebration table with delicate botanical presentation",
    caption: "Daytime celebration setting",
    categoryLabel: "Daytime Setting",
    objectPosition: "object-center",
  },
  "detail-haveli": {
    src: themeHavelis,
    alt: "Warm sandstone and brass traditional hospitality spread in courtyard light",
    caption: "Heritage courtyard hospitality",
    categoryLabel: "Tradition",
    objectPosition: "object-center",
  },
  "detail-wok-alt": {
    src: rangeWokAlt,
    alt: "Aromatic live Asian cooking station prepared to order for guests",
    caption: "Live kitchen preparation",
    categoryLabel: "Live Counter",
    objectPosition: "object-center",
  },
};

export const eventImages: Record<EventCategorySlug, { src: string; alt: string }> = {
  weddings: {
    src: eventMedia["wedding-main"].src,
    alt: eventMedia["wedding-main"].alt,
  },
  corporate: {
    src: eventMedia["corporate-main"].src,
    alt: eventMedia["corporate-main"].alt,
  },
  private: {
    src: eventMedia["private-main"].src,
    alt: eventMedia["private-main"].alt,
  },
  community: {
    src: eventMedia["community-main"].src,
    alt: eventMedia["community-main"].alt,
  },
  "large-scale": {
    src: eventMedia["largescale-main"].src,
    alt: eventMedia["largescale-main"].alt,
  },
  destinations: {
    src: eventMedia["destination-main"].src,
    alt: eventMedia["destination-main"].alt,
  },
};

/**
 * Editorial photography checklist noting occasion-specific Diamond photographs
 * to capture and swap in as additional approved media becomes available.
 */
export const missingPhotographyChecklist = [
  {
    category: "Weddings",
    needed:
      "Dedicated on-site Haldi daytime courtyard service & Sangeet stage-side dining photographs",
  },
  {
    category: "Corporate",
    needed:
      "Dedicated product launch reveal hospitality, conference foyer breaks & boardroom dinner service photographs",
  },
  {
    category: "Private",
    needed: "Dedicated at-home residence dining console & daytime baby shower brunch photographs",
  },
  {
    category: "Community",
    needed:
      "Dedicated large seated community pangat / shared feast & festival gathering photographs",
  },
  {
    category: "Large Scale",
    needed:
      "Dedicated exhibition floor food zone, stadium hospitality & concert service counter photographs",
  },
  {
    category: "Destinations",
    needed:
      "Verified on-location Diamond destination event photographs (currently using clearly labelled illustrative setting imagery)",
  },
] as const;
