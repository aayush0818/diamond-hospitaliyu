import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import type { MenuImageKey } from "@/lib/menu-data";

export interface MenuMediaAsset {
  src: string;
  alt: string;
  objectPosition?: string;
}

export const menuMedia: Record<MenuImageKey, MenuMediaAsset> = {
  hero: {
    src: DRIVE_PHOTOS.royalGreenFloralArch,
    alt: "Twilight emerald-and-gold Diamond Hospitality outdoor banquet counter framed by a glowing floral arch and gleaming brass chafing vessels",
    objectPosition: "object-center",
  },
  "closing-detail": {
    src: DRIVE_PHOTOS.redRoseCandelabraBanquet,
    alt: "Deep-crimson evening dining pavilion by Diamond Hospitality laid with silver rose candelabras and candlelit round tables",
    objectPosition: "object-center",
  },
  "theme-temples": {
    src: "/images/diamond/official/food/benne-dosa-station.webp",
    alt: "Crisp golden South Indian benne dosa served with fresh coconut chutney, sambar and spiced podi by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "theme-victorian": {
    src: "/images/diamond/official/thematic-events/victorian-crimson-dining-tables.webp",
    alt: "Victorian evening banquet pavilion by Diamond Hospitality dressed in deep crimson velvet drapes, burgundy round tables laid with silver chargers, crisp white napkins, crystal stemware and tall silver candelabra overflowing with crimson roses",
    objectPosition: "object-center",
  },
  "theme-global-street": {
    src: DRIVE_PHOTOS.foodBangkokBlueRice,
    alt: "Bangkok Street culinary spread by Diamond Hospitality featuring butterfly-pea blue jasmine rice and golden Thai yellow curry",
    objectPosition: "object-center",
  },
  "theme-indian-street": {
    src: DRIVE_PHOTOS.foodChaatCrystalCoupes,
    alt: "Jewel-like layered Indian chaat presented in crystal coupes on a hammered brass tray by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "theme-silk-route": {
    src: DRIVE_PHOTOS.qawaliCandlelitTable,
    alt: "Silk Route evening dining tablescape by Diamond Hospitality with pierced antique brass lantern, cobalt-blue napkins, silver chargers and warm candlelit bokeh",
    objectPosition: "object-center",
  },
  "theme-havelis": {
    src: "/images/diamond/official/thematic-events/haveli-brass-arch-buffet.webp",
    alt: "Architectural carved jali-arch ivory-and-gold banquet counter by Diamond Hospitality topped with hammered brass domed chafing vessels and warm heritage lanterns",
    objectPosition: "object-center",
  },
  "theme-royal-india": {
    src: DRIVE_PHOTOS.goldenBuffetChefs,
    alt: "Royal India heritage banquet buffet by Diamond Hospitality with golden architectural lattice, uniformed chefs and gleaming copper chafing vessels",
    objectPosition: "object-center",
  },
  "theme-around-world": {
    src: DRIVE_PHOTOS.canePavilionCounter,
    alt: "Woven-cane and teak international live-cooking pavilion illuminated beneath evening fairy lights by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "theme-gujarat": {
    src: DRIVE_PHOTOS.foodIndianDalTadka,
    alt: "Authentic regional Indian homestyle dal and vegetarian specialities plated in sunlit ceramics by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "theme-seoul": {
    src: "/images/diamond/official/food/korean-kimchi.webp",
    alt: "Spicy fermented house-style Korean kimchi served in a hand-turned wooden bowl with chopsticks and fresh Napa cabbage by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "theme-cherry-blossom": {
    src: DRIVE_PHOTOS.foodVegetarianSushi,
    alt: "Handcrafted blue-pea and vegetarian sushi maki rolls plated delicately on porcelain by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-indian-classics": {
    src: DRIVE_PHOTOS.foodIndianNaanCurry,
    alt: "Indian classics spread by Diamond Hospitality with slow-simmered vegetarian curries and blistered garlic naan",
    objectPosition: "object-center",
  },
  "cuisine-european": {
    src: DRIVE_PHOTOS.foodWoodFiredPizzeria,
    alt: "Artisan wood-fired pizzas and European bakes presented freshly from Diamond Hospitality's ovens",
    objectPosition: "object-center",
  },
  "cuisine-oriental": {
    src: DRIVE_PHOTOS.foodOrientalWok,
    alt: "Glossy high-flame Oriental wok vegetables and mushrooms plated in porcelain by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-american": {
    src: "/images/diamond/official/food/mexican-burrito-wraps.webp",
    alt: "Char-grilled Mexican burrito wraps overflowing with black beans, roasted sweet corn, bell peppers and fresh herbs on a timber board by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-mediterranean": {
    src: "/images/diamond/official/food/exotic-greek-salad.webp",
    alt: "Exotic Greek salad of crisp romaine, feta cubes, kalamata olives and ripe tomatoes drizzled with golden olive oil by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-molecular": {
    src: DRIVE_PHOTOS.foodSushiAvocadoRoll,
    alt: "Contemporary plated avocado and vegetable maki rolls with artisan sauces by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-modern-indian": {
    src: DRIVE_PHOTOS.foodGlobalFusionBowl,
    alt: "Contemporary plated fusion bowl layered with crispy aromatics and herb dressings by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-chaat-bazaar": {
    src: DRIVE_PHOTOS.foodArtisanStarterPatty,
    alt: "Crisp golden artisan chaat patty served with fresh mint chutney on dark stoneware by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-jain-satvik": {
    src: DRIVE_PHOTOS.foodJainSatvikSpread,
    alt: "Pure Jain and Satvik vegetarian spread arranged with seasonal sabzi, slow-simmered curry and warm breads by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-desserts": {
    src: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
    alt: "Sculpted fine-dining chocolate cylinder dessert finished with delicate cocoa dusting by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "plate-beginning": {
    src: "/images/diamond/official/food/artisan-dumpling-soup.webp",
    alt: "Steaming clear Asian dumpling soup paired with delicate steamed dim-sum beside the official Diamond Hospitality Dumpling Soup card",
    objectPosition: "object-[50%_68%]",
  },
  "plate-preparation": {
    src: "/images/diamond/official/food/khaugalli-mysore-pudla.webp",
    alt: "Crisp golden Mumbai Khaugalli Mysore Pudla prepared fresh and plated beneath the Diamond Hospitality card",
    objectPosition: "object-[50%_82%]",
  },
  "plate-building": {
    src: "/images/diamond/official/food/diamond-chaat-cones.webp",
    alt: "Architectural brass display tree holding crisp filled chaat cones beside the official gold-monogrammed Diamond Hospitality card",
    objectPosition: "object-[50%_62%]",
  },
  "plate-finishing": {
    src: DRIVE_PHOTOS.foodFrenchPetite,
    alt: "Finely finished French petite patisserie plates with glazed mousse and delicate cocoa accents by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "plate-complete": {
    src: DRIVE_PHOTOS.foodIndianPaneerRich,
    alt: "The finished Indian course plated cleanly in artisan ceramic bowls by Diamond Hospitality",
    objectPosition: "object-center",
  },
};
