import diamondMenu from "@/assets/diamond-menu.jpg";
import rangeJain from "@/assets/range-jain.jpg";
import diamondHall from "@/assets/diamond-hall.jpg";
import rangeWok from "@/assets/range-wok.jpg";
import liveChaat from "@/assets/live-chaat.jpg";
import diamondFeatured from "@/assets/diamond-featured.jpg";
import diamondHero from "@/assets/diamond-hero.jpg";
import diamondPhilosophy from "@/assets/diamond-philosophy-upload.jpg";
import rangeRegional from "@/assets/range-regional-kitchens.jpg";
import rangeIndianClassics from "@/assets/range-indian-classics.jpg";
import rangeItalian from "@/assets/range-italian.jpg";
import rangeAsianWok from "@/assets/range-asian-wok.jpg";
import rangeMediterranean from "@/assets/range-mediterranean.jpg";
import rangeModernIndian from "@/assets/range-modern-indian.jpg";
import rangeStreetFood from "@/assets/range-street-food.jpg";
import rangeJainSatvik from "@/assets/range-jain-satvik.jpg";
import rangeDesserts from "@/assets/range-desserts.jpg";
import liveDessert from "@/assets/live-dessert.jpg";

import themeHavelisRajasthan from "@/assets/images/theme_havelis_rajasthan_1796061228218.jpg";
import themeSeoulToSoul from "@/assets/images/theme_seoul_to_soul_1796061229864.jpg";
import themeCherryBlossom from "@/assets/images/theme_cherry_blossom_1796061231133.jpg";
import cuisineAmerican from "@/assets/images/cuisine_american_1796061232355.jpg";
import cuisineMolecular from "@/assets/images/cuisine_molecular_gastronomy_1796061233446.jpg";
import plateBeginning from "@/assets/images/plate_stage_beginning_1796061236154.jpg";

import type { MenuImageKey } from "@/lib/menu-data";

export interface MenuMediaAsset {
  src: string;
  alt: string;
  objectPosition?: string;
}

export const menuMedia: Record<MenuImageKey, MenuMediaAsset> = {
  hero: {
    src: diamondMenu,
    alt: "An abundant Diamond Hospitality vegetarian culinary table with brass vessels, saffron rice, rich curries and contemporary chaat bites",
    objectPosition: "object-center",
  },
  "closing-detail": {
    src: diamondHero,
    alt: "Candlelit long hospitality dining table arranged with brass tableware and florals",
    objectPosition: "object-center",
  },
  "theme-temples": {
    src: rangeJain,
    alt: "Traditional Satvik thali served in hammered brass vessels with katoris, warm breads and temple-inspired sweets",
    objectPosition: "object-center",
  },
  "theme-victorian": {
    src: diamondHall,
    alt: "Candlelit Victorian-inspired dining hall with long formal table, crystal glassware, taper candles and rich floral arrangements",
    objectPosition: "object-center",
  },
  "theme-global-street": {
    src: rangeWok,
    alt: "Chef tossing vibrant vegetables and spices over open flame at a live global street fusion station",
    objectPosition: "object-center",
  },
  "theme-indian-street": {
    src: liveChaat,
    alt: "Chef finishing crispy katori chaat by hand with golden sev over brass and terracotta bowls of fresh chutneys",
    objectPosition: "object-[50%_28%]",
  },
  "theme-silk-route": {
    src: diamondFeatured,
    alt: "Spice-rich dish topped with ruby pomegranate seeds and fresh coriander beside fragrant rice in warm lantern light",
    objectPosition: "object-center",
  },
  "theme-havelis": {
    src: themeHavelisRajasthan,
    alt: "Traditional Rajasthani vegetarian feast with dal baati churma, ker sangri and bajra rotis in hammered brass thali lit through sandstone jali",
    objectPosition: "object-center",
  },
  "theme-royal-india": {
    src: diamondHero,
    alt: "Candlelit royal Indian banquet table set with brass tableware and jewel-toned florals beneath a sculpted palace arch",
    objectPosition: "object-center",
  },
  "theme-around-world": {
    src: diamondPhilosophy,
    alt: "Curated international vegetarian tasting bites and savoury tartlets arranged on tiered wooden platters",
    objectPosition: "object-center",
  },
  "theme-gujarat": {
    src: rangeRegional,
    alt: "Generous Gujarati feast featuring khaman dhokla, fragrant kadhi, seasonal undhiyu, puffed puris and warm rotis in brass bowls",
    objectPosition: "object-center",
  },
  "theme-seoul": {
    src: themeSeoulToSoul,
    alt: "Steaming stone-bowl vegetarian bibimbap with gochujang, japchae glass noodles, scallion pancakes and ceramic banchan bowls on dark slate",
    objectPosition: "object-center",
  },
  "theme-cherry-blossom": {
    src: themeCherryBlossom,
    alt: "Delicate Japanese spring vegetarian kaiseki plates with botanical maki, lotus tempura, soba noodles, wagashi and a cherry blossom branch",
    objectPosition: "object-center",
  },
  "cuisine-indian-classics": {
    src: rangeIndianClassics,
    alt: "Indian classics spread with paneer gravy, tempered dal, jeera rice, seasonal vegetables and tandoor naan in hammered brass vessels",
    objectPosition: "object-center",
  },
  "cuisine-european": {
    src: rangeItalian,
    alt: "European vegetarian table with basil pasta, roasted aubergine, heirloom tomato caprese and artisanal focaccia and sourdough",
    objectPosition: "object-center",
  },
  "cuisine-oriental": {
    src: rangeAsianWok,
    alt: "Chef tossing noodles and crisp vegetables over high heat at a live Oriental wok station",
    objectPosition: "object-[50%_30%]",
  },
  "cuisine-american": {
    src: cuisineAmerican,
    alt: "Contemporary American vegetarian table with toasted brioche sliders, charred sweetcorn ribs, cast-iron skillet mac and cheese and rosemary fries",
    objectPosition: "object-center",
  },
  "cuisine-mediterranean": {
    src: rangeMediterranean,
    alt: "Sunlit Mediterranean spread of olive-oil hummus, pomegranate tabbouleh, marinated olives, charred vegetables and warm pita",
    objectPosition: "object-center",
  },
  "cuisine-molecular": {
    src: cuisineMolecular,
    alt: "Vegetarian molecular gastronomy course with saffron spheres, botanical herb foam, crisp tuiles and cool aromatic vapor on matte dark stoneware",
    objectPosition: "object-center",
  },
  "cuisine-modern-indian": {
    src: rangeModernIndian,
    alt: "Contemporary plated Modern Indian dish with charred spiced paneer, emerald herb emulsion, crisp lace tuile and pearl grain salad",
    objectPosition: "object-center",
  },
  "cuisine-chaat-bazaar": {
    src: rangeStreetFood,
    alt: "Chef spooning fresh green chutney into crispy pani puri at a live brass Chaat Bazaar counter",
    objectPosition: "object-[50%_20%]",
  },
  "cuisine-jain-satvik": {
    src: rangeJainSatvik,
    alt: "Pure Jain and Satvik thali arranged in brass bowls with freshly cooked vegetables, dal, rice, puris and mithai",
    objectPosition: "object-center",
  },
  "cuisine-desserts": {
    src: rangeDesserts,
    alt: "Assortment of traditional Indian mithai including gulab jamun, kaju katli and laddoos alongside a plated contemporary dessert",
    objectPosition: "object-center",
  },
  "plate-beginning": {
    src: plateBeginning,
    alt: "Empty matte charcoal stoneware plate resting on a dark preparation table in warm candlelight, ready for plating",
    objectPosition: "object-center",
  },
  "plate-preparation": {
    src: rangeAsianWok,
    alt: "Chef's hands tossing fresh ingredients over live flame during culinary preparation",
    objectPosition: "object-[50%_42%]",
  },
  "plate-building": {
    src: liveChaat,
    alt: "Chef's hands layering crisp textures and fresh accompaniments over bowls of vibrant chutneys",
    objectPosition: "object-[50%_32%]",
  },
  "plate-finishing": {
    src: liveDessert,
    alt: "Close-up of a chef's hands delicately placing a final rose petal garnish on a brass plate",
    objectPosition: "object-[50%_35%]",
  },
  "plate-complete": {
    src: rangeModernIndian,
    alt: "The finished matte charcoal stoneware plate complete with charred spiced paneer, herb emulsion, lace tuile and edible blooms",
    objectPosition: "object-center",
  },
};
