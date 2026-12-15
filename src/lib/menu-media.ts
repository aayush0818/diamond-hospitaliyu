import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import type { MenuEventImageKey, MenuFoodImageKey, MenuImageKey } from "@/lib/menu-data";

export interface MenuMediaAsset {
  src: string;
  alt: string;
  objectPosition?: string;
}

/** Real overhead thali plating video for the One Plate, Many Hands section. */
export const ONE_PLATE_VIDEO_SRC =
  "/assets/aistudio/From_Klickpin.com-_Explore_Unique_packing_list_ideas_that_feel_fresh_practical_and_surprisingly_easy_to_try_for_ideas_worth_saving_right_now-pin-i_e911483d.mp4";
export const ONE_PLATE_POSTER_SRC = "/images/diamond/menu-one-plate-poster.jpg";

/** Thematic artwork & hospitality atmosphere photography for /menu. */
export const menuEventMedia: Record<MenuEventImageKey, MenuMediaAsset> = {
  hero: {
    src: "/images/diamond/official/food/dal-makhani.webp",
    alt: "Slow-simmered signature Dal Makhani presented in a hand-turned timber bowl on warm gold linen by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "closing-detail": {
    src: DRIVE_PHOTOS.redRoseCandelabraBanquet,
    alt: "Deep-crimson evening dining pavilion by Diamond Hospitality laid with silver rose candelabras and candlelit round tables",
    objectPosition: "object-center",
  },
  "theme-temples": {
    src: "/assets/aistudio/image_39a7164b.png",
    alt: "Temples of India editorial illustration depicting a Satvik banana-leaf thali with brass ladle pouring dal, marigold garlands, brass diya, temple bell and warm hospitality",
    objectPosition: "object-center",
  },
  "theme-victorian": {
    src: "/assets/aistudio/image_e3cd7e1a.png",
    alt: "Victorian editorial illustration depicting a tiered floral porcelain afternoon tea stand, silver teapot pouring tea, warm scones, finger sandwiches and candlelit crimson linen",
    objectPosition: "object-center",
  },
  "theme-global-street": {
    src: "/assets/aistudio/image_73be6c30.png",
    alt: "Global Street Fusion editorial illustration depicting tacos, steamed bao buns in bamboo baskets, dumplings, loaded fries, elote corn, churros and boba tea shared around a vibrant table",
    objectPosition: "object-center",
  },
  "theme-indian-street": {
    src: "/assets/aistudio/image_cb296e61.png",
    alt: "Indian Street Carnival editorial illustration depicting pani puri trays, buttered pav bhaji, crisp jalebi, samosas, chaat, kulhad chai, roasted corn and festive bunting",
    objectPosition: "object-center",
  },
  "theme-silk-route": {
    src: "/assets/aistudio/image_9c9b1fbf.png",
    alt: "Silk Route editorial illustration depicting saffron plov with apricots, steamed dumplings, tandoor flatbread, copper teapot pouring tea, skewers and woven ikat textiles",
    objectPosition: "object-center",
  },
  "theme-havelis": {
    src: "/assets/aistudio/image_7d349dd1.png",
    alt: "Havelis of Rajasthan editorial illustration depicting brass thalis with dal baati churma, ghewar, bajra rotis, brass lassi tumblers, earthen diyas and bandhani textiles",
    objectPosition: "object-center",
  },
  "theme-royal-india": {
    src: "/assets/aistudio/image_f9b2face.png",
    alt: "Royal India editorial illustration depicting ornate silver handis with saffron biryani, shahi tukda, kebabs, rasmalai, silver surahi and rose petals on emerald and crimson silk",
    objectPosition: "object-center",
  },
  "theme-around-world": {
    src: "/assets/aistudio/image_451f84ab.png",
    alt: "Around the World editorial illustration depicting wood-fired pizza, vegetable paella, falafel and hummus, bamboo dim sum, sushi rolls, tacos, Ethiopian injera and churros shared together",
    objectPosition: "object-center",
  },
  "theme-gujarat": {
    src: "/assets/aistudio/image_5949a7e0.png",
    alt: "Gujarat ni Rasoi editorial illustration depicting brass thalis with khaman dhokla, khandvi, patra, undhiyu, fafda, jalebi, warm theplas, shrikhand and buttermilk on festive bandhani textiles",
    objectPosition: "object-center",
  },
  "theme-seoul": {
    src: "/assets/aistudio/image_005143c9.png",
    alt: "Seoul to Soul editorial illustration depicting cast-iron kimchi mac and cheese, cheesy tteokbokki, gochujang cauliflower, cornbread, biscuits and sliders on gingham and Korean patchwork",
    objectPosition: "object-center",
  },
  "theme-cherry-blossom": {
    src: "/assets/aistudio/image_b0b4d75d.png",
    alt: "Cherry Blossom editorial illustration depicting lacquer sakura bento boxes, chirashi sushi with lotus root, tricolor dango, sakura mochi, soba, onigiri and sakura tea pouring amid blossoms",
    objectPosition: "object-center",
  },
};

/** Culinary photography for cuisine categories and thematic culinary notes. */
export const menuFoodMedia: Record<MenuFoodImageKey, MenuMediaAsset> = {
  "note-temples": {
    src: "/images/diamond/official/food/benne-dosa-station.webp",
    alt: "Crisp golden South Indian benne dosa served with fresh coconut chutney, sambar and spiced podi by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "note-global-street": {
    src: DRIVE_PHOTOS.foodBangkokBlueRice,
    alt: "Bangkok Street culinary spread by Diamond Hospitality featuring butterfly-pea blue jasmine rice and golden Thai yellow curry",
    objectPosition: "object-center",
  },
  "note-indian-street": {
    src: DRIVE_PHOTOS.foodChaatCrystalCoupes,
    alt: "Jewel-like layered Indian chaat presented in crystal coupes on a hammered brass tray by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "note-gujarat": {
    src: DRIVE_PHOTOS.foodIndianDalTadka,
    alt: "Authentic regional Indian homestyle dal and vegetarian specialities plated in sunlit ceramics by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "note-seoul": {
    src: "/images/diamond/official/food/korean-kimchi.webp",
    alt: "Spicy fermented house-style Korean kimchi served in a hand-turned wooden bowl with chopsticks and fresh Napa cabbage by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "note-cherry-blossom": {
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
    src: "/images/diamond/official/food/international-curry-martini.webp",
    alt: "Contemporary American and Tex-Mex loaded bowls topped with crisp tortilla chips, melted cheese and fresh tomato salsa by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-mediterranean": {
    src: "/images/diamond/official/food/mediterranean-fusion-bowl.webp",
    alt: "Vibrant plated Mediterranean sharing bowl with pomegranate, fresh herbs and accompanying dipping bowls by Diamond Hospitality",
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
};

export const menuMedia: Record<MenuImageKey, MenuMediaAsset> = {
  ...menuEventMedia,
  ...menuFoodMedia,
};
