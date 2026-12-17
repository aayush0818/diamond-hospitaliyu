/**
 * Curated Google Drive + Official Archive food items, hero backdrops, and
 * Drive event atmosphere photography for all 27 individual sub-event pages
 * (/events/:category/:sub).
 *
 * Keeps culinary curation decoupled and unit-testable so every single one of
 * the 27 sub-events features 6 distinct, occasion-tailored vegetarian food items
 * and verified Drive photography.
 */

import { DRIVE_PHOTOS } from "./drive-highlights";

export type DishCourseGroup = "starters" | "mains" | "sweets";

export interface SubEventDishItem {
  id: string;
  name: string;
  courseLabel: string;
  courseGroup: DishCourseGroup;
  note: string;
  src: string;
  alt: string;
}

export interface SubEventDriveMedia {
  /** Full-bleed Google Drive event/tablescape/counter photograph for the dark hero */
  heroBackdrop: {
    src: string;
    alt: string;
    label: string;
    objectPosition?: string;
  };
  /** Featured signature studio food dish paired inside the hero */
  heroDishSpotlight: {
    src: string;
    alt: string;
    label: string;
    course: string;
  };
  /** 6 distinct, occasion-specific plated vegetarian food items */
  signatureDishes: readonly [
    SubEventDishItem,
    SubEventDishItem,
    SubEventDishItem,
    SubEventDishItem,
    SubEventDishItem,
    SubEventDishItem,
  ];
  /** 3 curated Google Drive event atmosphere / counter photographs */
  driveAtmosphere: readonly [
    { src: string; alt: string; caption: string },
    { src: string; alt: string; caption: string },
    { src: string; alt: string; caption: string },
  ];
  /** Occasion-tailored closing typewriter words */
  closingWords: readonly string[];
}

/* -------------------------------------------------------------------------- */
/* Reusable verified culinary dish library (Google Drive + Official Food WebP) */
/* -------------------------------------------------------------------------- */

const DISHES = {
  crystalCoupeChaat: {
    id: "crystal-coupe-chaat",
    name: "Crystal Coupe Dahi Chaat",
    courseLabel: "Live Chaat Counter",
    courseGroup: "starters" as const,
    note: "Crisp papdi layered with whipped curd, tamarind glaze, pomegranate jewels and fine sev.",
    src: DRIVE_PHOTOS.foodChaatCrystalCoupes,
    alt: "Signature Diamond Hospitality chaat assembled in crystal coupes with pomegranate and crisp sev",
  },
  diamondChaatCones: {
    id: "diamond-chaat-cones",
    name: "Monogrammed Savoury Cones",
    courseLabel: "Passed Small Plate",
    courseGroup: "starters" as const,
    note: "Crisp savoury cones filled to order with spiced avocado, herb curd and micro-greens.",
    src: "/images/diamond/official/food/diamond-chaat-cones.webp",
    alt: "Diamond Hospitality savoury chaat cones served in gold-rimmed presentation ware",
  },
  vegSushiMaki: {
    id: "veg-sushi-maki",
    name: "Artisan Vegetarian Sushi Maki",
    courseLabel: "Live Sushi Bar",
    courseGroup: "starters" as const,
    note: "Precision-rolled seasonal vegetable maki paired with house ginger and toasted sesame.",
    src: DRIVE_PHOTOS.foodVegetarianSushi,
    alt: "Hand-rolled vegetarian sushi maki garnished with micro-herbs",
  },
  avocadoSushiRoll: {
    id: "avocado-sushi-roll",
    name: "Avocado & Truffle Uramaki",
    courseLabel: "Passed Small Plate",
    courseGroup: "starters" as const,
    note: "Silky avocado and crisp cucumber rolls finished with light soy emulsion.",
    src: DRIVE_PHOTOS.foodSushiAvocadoRoll,
    alt: "Avocado vegetarian sushi roll plated for refined gatherings",
  },
  cherryBlossomMaki: {
    id: "cherry-blossom-maki",
    name: "Cherry Blossom Sushi Platter",
    courseLabel: "Cold Bar",
    courseGroup: "starters" as const,
    note: "Colourful vegetarian maki bites plated cleanly for effortless mingling.",
    src: "/images/diamond/official/food/cherry-blossom-sushi-maki.webp",
    alt: "Artisan vegetarian cherry blossom sushi maki platter",
  },
  artisanStarterPatty: {
    id: "artisan-starter-patty",
    name: "Herb-Crusted Tikki & Chutney",
    courseLabel: "Warm Starter",
    courseGroup: "starters" as const,
    note: "Golden crisp spiced medallions finished with mint crema and roasted cumin.",
    src: DRIVE_PHOTOS.foodArtisanStarterPatty,
    alt: "Golden artisan vegetarian starter patty garnished with herbs",
  },
  steamedDimSum: {
    id: "steamed-dim-sum",
    name: "Steamed Crystal Dim Sum",
    courseLabel: "Live Steamer",
    courseGroup: "starters" as const,
    note: "Delicate handmade dumplings served piping hot from bamboo baskets with chilli oil.",
    src: "/images/diamond/official/food/hearty-dim-sums.webp",
    alt: "Warm steamed vegetarian dim sum baskets by Diamond Hospitality",
  },
  paneerSatay: {
    id: "paneer-satay",
    name: "Char-Grilled Paneer Satay",
    courseLabel: "Live Grill",
    courseGroup: "starters" as const,
    note: "Smoky skewered cottage cheese glazed with roasted peanut and lemongrass marinade.",
    src: "/images/diamond/official/food/paneer-satay.webp",
    alt: "Char-grilled paneer satay skewers plated cleanly",
  },
  italianBruschetta: {
    id: "italian-bruschetta",
    name: "Heirloom Tomato Bruschetta",
    courseLabel: "Passed Aperitif",
    courseGroup: "starters" as const,
    note: "Toasted sourdough topped with basil-marinated tomatoes, olive oil and aged balsamic.",
    src: "/images/diamond/official/food/italian-bruschetta.webp",
    alt: "Crisp Italian bruschetta garnished with basil and heirloom tomatoes",
  },
  pitaFalafelMezze: {
    id: "pita-falafel-mezze",
    name: "Herb Falafel & Warm Pita",
    courseLabel: "Mezze Table",
    courseGroup: "starters" as const,
    note: "Crisp chickpea falafel served alongside smoky tahini, pickled turnip and warm pita.",
    src: "/images/diamond/official/food/pita-falafel-tahini.webp",
    alt: "Warm pita, herb falafel and creamy tahini mezze platter",
  },
  manakishZaatar: {
    id: "manakish-zaatar",
    name: "Wood-Baked Manakish Za'atar",
    courseLabel: "Levantine Oven",
    courseGroup: "starters" as const,
    note: "Fragrant thyme-and-sesame flatbreads baked crisp and served with strained labneh.",
    src: "/images/diamond/official/food/manakish-zaatar.webp",
    alt: "Freshly baked Levantine manakish za'atar flatbread",
  },
  liveChaatPlatter: {
    id: "live-chaat-platter",
    name: "Old Delhi Live Chaat",
    courseLabel: "Chaat Bazaar",
    courseGroup: "starters" as const,
    note: "Freshly assembled crisp chaat balancing sweet date chutney, spiced yogurt and sev.",
    src: "/images/diamond/official/food/live-chaat-platter.webp",
    alt: "Vibrant Indian chaat platter prepared live with curd and pomegranate",
  },
  classicDahiVada: {
    id: "classic-dahi-vada",
    name: "Chilled Saffron Dahi Vada",
    courseLabel: "Heritage Chaat",
    courseGroup: "starters" as const,
    note: "Feather-light lentil dumplings steeped in chilled yogurt with roasted jeera and pomegranate.",
    src: "/images/diamond/official/food/classic-dahi-vada.webp",
    alt: "Chilled classic dahi vada garnished with pomegranate pearls",
  },
  curryMartini: {
    id: "curry-martini",
    name: "Contemporary Curry Coupe",
    courseLabel: "Modern Indian",
    courseGroup: "starters" as const,
    note: "Aromatic veloute curry served in a chilled coupe with crisp tuile and micro-herbs.",
    src: "/images/diamond/official/food/international-curry-martini.webp",
    alt: "Modern plated vegetarian curry served in a stemmed glass",
  },
  croquettesPlatter: {
    id: "croquettes-platter",
    name: "Crisp Cheese & Herb Croquettes",
    courseLabel: "Passed Small Plate",
    courseGroup: "starters" as const,
    note: "Golden bite-sized savoury croquettes paired with house roasted-pepper dip.",
    src: "/images/diamond/official/food/artisan-starters-croquettes.webp",
    alt: "Golden crisp savoury vegetarian croquettes",
  },
  khaugalliPudla: {
    id: "khaugalli-pudla",
    name: "Mumbai Khaugalli Mysore Pudla",
    courseLabel: "Live Street Counter",
    courseGroup: "starters" as const,
    note: "Savoury spiced gram-flour crepes griddle-cooked live with butter and house chutneys.",
    src: "/images/diamond/official/food/khaugalli-mysore-pudla.webp",
    alt: "Mumbai style khaugalli Mysore pudla cooked live",
  },
  indianNaanCurry: {
    id: "indian-naan-curry",
    name: "Heritage Paneer & Blistered Naan",
    courseLabel: "Signature Main",
    courseGroup: "mains" as const,
    note: "Slow-simmered velvet Indian gravies served alongside tandoor-blistered garlic naan.",
    src: DRIVE_PHOTOS.foodIndianNaanCurry,
    alt: "Signature Diamond Hospitality Indian vegetarian curry with blistered naan",
  },
  indianPaneerRich: {
    id: "indian-paneer-rich",
    name: "Royal Saffron Paneer Makhani",
    courseLabel: "Signature Main",
    courseGroup: "mains" as const,
    note: "Soft malai paneer simmered in heirloom tomato, cashew and Kashmiri chilli gravy.",
    src: DRIVE_PHOTOS.foodIndianPaneerRich,
    alt: "Rich slow-simmered Indian paneer course finished with saffron cream",
  },
  indianDalTadka: {
    id: "indian-dal-tadka",
    name: "Smoked Ghee Dal Tadka",
    courseLabel: "Heritage Main",
    courseGroup: "mains" as const,
    note: "Comforting yellow lentils tempered at service with toasted cumin, ghee and red chillies.",
    src: DRIVE_PHOTOS.foodIndianDalTadka,
    alt: "Aromatic Indian dal tadka finished with ghee tempering",
  },
  dalMakhani: {
    id: "dal-makhani",
    name: "Overnight Signature Dal Makhani",
    courseLabel: "House Classic",
    courseGroup: "mains" as const,
    note: "Black lentils slow-cooked overnight over gentle heat and finished with hand-churned butter.",
    src: "/images/diamond/official/food/dal-makhani.webp",
    alt: "Slow-simmered Diamond Hospitality dal makhani in hand-turned timber bowl",
  },
  jainSatvikSpread: {
    id: "jain-satvik-spread",
    name: "Pure Jain & Satvik Thaal",
    courseLabel: "Jain & Satvik",
    courseGroup: "mains" as const,
    note: "Root-free seasonal vegetarian preparations crafted in dedicated vessels with full purity.",
    src: DRIVE_PHOTOS.foodJainSatvikSpread,
    alt: "Pure Jain and Satvik vegetarian spread in traditional brass ware",
  },
  gujaratiRasoi: {
    id: "gujarati-rasoi",
    name: "Gujarat Ni Rasoi Classics",
    courseLabel: "Regional Kitchen",
    courseGroup: "mains" as const,
    note: "Authentic farsan, seasonal shaak and warm phulkas balancing sweet, tangy and spiced notes.",
    src: "/images/diamond/official/food/gujarat-ni-rasoi-swati.webp",
    alt: "Authentic Gujarati regional heritage vegetarian dishes",
  },
  modernPlatedCurry: {
    id: "modern-plated-curry",
    name: "Plated Modern Indian Course",
    courseLabel: "Plated Sit-Down",
    courseGroup: "mains" as const,
    note: "Composed single-plate Indian course garnished with saffron emulsion and crisp lotus root.",
    src: "/images/diamond/official/food/modern-indian-plated-curry.webp",
    alt: "Contemporary plated modern Indian vegetarian course",
  },
  bangkokBlueRice: {
    id: "bangkok-blue-rice",
    name: "Butterfly-Pea Jasmine Rice & Thai Curry",
    courseLabel: "Asian Fusion",
    courseGroup: "mains" as const,
    note: "Fragrant blue-pea jasmine rice paired with vibrant kaffir-lime vegetable curry.",
    src: DRIVE_PHOTOS.foodBangkokBlueRice,
    alt: "Vibrant Bangkok blue jasmine rice and Asian fusion vegetarian dish",
  },
  orientalWok: {
    id: "oriental-wok",
    name: "High-Flame Oriental Wok Noodles",
    courseLabel: "Live Wok Station",
    courseGroup: "mains" as const,
    note: "Hand-tossed noodles with charred wok vegetables, burnt garlic and house soy glaze.",
    src: DRIVE_PHOTOS.foodOrientalWok,
    alt: "High-flame live oriental wok noodles tossed fresh to order",
  },
  globalFusionBowl: {
    id: "global-fusion-bowl",
    name: "Harvest Global Grain Bowl",
    courseLabel: "Executive Main",
    courseGroup: "mains" as const,
    note: "Roasted seasonal produce, toasted grains and bright citrus-herb dressing.",
    src: DRIVE_PHOTOS.foodGlobalFusionBowl,
    alt: "Composed global fusion vegetarian harvest bowl",
  },
  woodFiredPizza: {
    id: "wood-fired-pizza",
    name: "Wood-Fired Artisan Pizzeria",
    courseLabel: "Live Stone Oven",
    courseGroup: "mains" as const,
    note: "Hand-stretched sourdough crusts blistered fresh with San Marzano sauce and buffalo mozzarella.",
    src: DRIVE_PHOTOS.foodWoodFiredPizzeria,
    alt: "Wood-fired artisan vegetarian pizza freshly baked",
  },
  italianGnocchi: {
    id: "italian-gnocchi",
    name: "Handmade Sage & Pomodoro Gnocchi",
    courseLabel: "European Kitchen",
    courseGroup: "mains" as const,
    note: "Light potato gnocchi folded into slow-roasted tomato sauce and fresh garden herbs.",
    src: "/images/diamond/official/food/italian-gnocchi.webp",
    alt: "Handmade Italian gnocchi garnished with fresh herbs",
  },
  spinachLasagna: {
    id: "spinach-lasagna",
    name: "Baked Spinach & Ricotta Lasagna",
    courseLabel: "European Kitchen",
    courseGroup: "mains" as const,
    note: "Silky pasta sheets layered with roasted spinach, nutmeg bechamel and aged cheese.",
    src: "/images/diamond/official/food/creamy-spinach-lasagna.webp",
    alt: "Golden baked creamy spinach vegetarian lasagna",
  },
  sobaNoodleBowl: {
    id: "soba-noodle-bowl",
    name: "Chilled Sesame Soba Bowl",
    courseLabel: "Pan-Asian Bar",
    courseGroup: "mains" as const,
    note: "Buckwheat soba noodles tossed with crisp greens, nori and roasted sesame dressing.",
    src: "/images/diamond/official/food/japanese-soba-noodle-bowl.webp",
    alt: "Japanese soba noodle bowl with sesame and crisp greens",
  },
  thaiGreenCurry: {
    id: "thai-green-curry",
    name: "Aromatic Thai Green Curry",
    courseLabel: "Asian Kitchen",
    courseGroup: "mains" as const,
    note: "Freshly pounded green chilli, sweet basil and coconut milk simmered with crisp vegetables.",
    src: "/images/diamond/official/food/thai-green-curry.webp",
    alt: "Fragrant Thai green vegetable curry served warm",
  },
  benneDosa: {
    id: "benne-dosa",
    name: "Live Golden Benne Dosa",
    courseLabel: "South Indian Tawa",
    courseGroup: "mains" as const,
    note: "Lacy butter-crisped dosas griddled live with coconut chutney and spiced potato palya.",
    src: "/images/diamond/official/food/benne-dosa-station.webp",
    alt: "Crisp golden benne dosa cooked fresh at live tawa counter",
  },
  mumbaiPavBhaji: {
    id: "mumbai-pav-bhaji",
    name: "Heritage Mumbai Pav Bhaji",
    courseLabel: "Live Tawa Counter",
    courseGroup: "mains" as const,
    note: "Velvety butter-simmered vegetable bhaji served hot with toasted brioche pav.",
    src: "/images/diamond/official/food/mumbai-pav-bhaji.webp",
    alt: "Piping-hot Mumbai pav bhaji served with buttered pav",
  },
  chocolateCylinder: {
    id: "chocolate-cylinder",
    name: "Dark Chocolate Mousse Cylinder",
    courseLabel: "Plated Patisserie",
    courseGroup: "sweets" as const,
    note: "Belgian dark chocolate mousse cylinder finished with edible gold leaf and berry coulis.",
    src: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
    alt: "Sculptural dark chocolate mousse cylinder dessert",
  },
  frenchPetite: {
    id: "french-petite",
    name: "French Petite Patisserie",
    courseLabel: "Dessert Gallery",
    courseGroup: "sweets" as const,
    note: "Delicate single-bite tarts, entremets and macarons curated for effortless dessert service.",
    src: DRIVE_PHOTOS.foodFrenchPetite,
    alt: "Refined French petite plated desserts by Diamond Hospitality",
  },
  artisanJalebi: {
    id: "artisan-jalebi",
    name: "Live Saffron Kesar Jalebi",
    courseLabel: "Live Mithai Counter",
    courseGroup: "sweets" as const,
    note: "Hand-spun crisp jalebis dipped warm in Kashmiri saffron syrup and paired with rabdi.",
    src: DRIVE_PHOTOS.sweetsArtisanJalebi,
    alt: "Crisp golden saffron jalebi prepared live by Diamond Hospitality",
  },
  nutMithai: {
    id: "nut-mithai",
    name: "Diamond Sweet Affair Mithai",
    courseLabel: "House Mithai",
    courseGroup: "sweets" as const,
    note: "Roasted pistachio, almond and fig mithai crafted fresh in our in-house sweet studio.",
    src: DRIVE_PHOTOS.sweetAffairNutMithai,
    alt: "Handcrafted Diamond Sweet Affair dry-fruit mithai",
  },
  saffronRasmalai: {
    id: "saffron-rasmalai",
    name: "Chilled Saffron Pistachio Rasmalai",
    courseLabel: "Traditional Sweet",
    courseGroup: "sweets" as const,
    note: "Soft chenna discs steeped in saffron-infused reduced milk with crushed Iranian pistachios.",
    src: "/images/diamond/official/food/delightful-rasmalai.webp",
    alt: "Saffron pistachio rasmalai served chilled",
  },
  berryCheesecake: {
    id: "berry-cheesecake",
    name: "Wild Berry Glaze Cheesecake",
    courseLabel: "Celebration Dessert",
    courseGroup: "sweets" as const,
    note: "Velvety baked cheesecake finished with macerated berries and mint.",
    src: "/images/diamond/official/food/berry-glaze-cheesecake.webp",
    alt: "Wild berry glazed cheesecake plated for celebrations",
  },
  tiramisuCup: {
    id: "tiramisu-cup",
    name: "Espresso Mascarpone Tiramisu",
    courseLabel: "Plated Finale",
    courseGroup: "sweets" as const,
    note: "Layers of espresso-kissed sponge and whipped mascarpone dusted with dark cocoa.",
    src: "/images/diamond/official/food/tantalizing-tiramisu.webp",
    alt: "Handcrafted espresso mascarpone tiramisu",
  },
  warmChurros: {
    id: "warm-churros",
    name: "Cinnamon Churros & Dark Ganache",
    courseLabel: "Live Dessert Bar",
    courseGroup: "sweets" as const,
    note: "Crisp warm pastry ribbons dusted with cinnamon sugar and served with melted chocolate.",
    src: "/images/diamond/official/food/chocolicious-churros.webp",
    alt: "Crisp warm churros served with rich dark chocolate dip",
  },
  mangoStickyRice: {
    id: "mango-sticky-rice",
    name: "Thai Mango Sticky Rice",
    courseLabel: "Daytime Finale",
    courseGroup: "sweets" as const,
    note: "Sweet coconut glutinous rice paired with ripe Alphonso mango and toasted sesame.",
    src: "/images/diamond/official/food/thai-sticky-rice-mango.webp",
    alt: "Thai mango sticky rice plated for sunlit gatherings",
  },
  turkishBaklava: {
    id: "turkish-baklava",
    name: "Pistachio Baklava & Spiced Tea",
    courseLabel: "Tea & Sweet Bar",
    courseGroup: "sweets" as const,
    note: "Crisp honeyed phyllo layered with roasted green pistachios served alongside warm tea.",
    src: "/images/diamond/official/food/turkish-tea-baklava.webp",
    alt: "Crisp pistachio baklava served with warm tea",
  },
  semiyaPayasam: {
    id: "semiya-payasam",
    name: "Cardamom Semiya Payasam",
    courseLabel: "Auspicious Sweet",
    courseGroup: "sweets" as const,
    note: "Slow-simmered vermicelli kheer fragrant with green cardamom, saffron and golden cashews.",
    src: "/images/diamond/official/food/semiya-payasam.webp",
    alt: "Traditional cardamom semiya payasam garnished with nuts",
  },
  rubyCooler: {
    id: "ruby-cooler",
    name: "Botanical Ruby Welcome Pour",
    courseLabel: "Welcome Drink",
    courseGroup: "sweets" as const,
    note: "Chilled pomegranate, hibiscus and citrus infusion served in stemmed glassware on arrival.",
    src: "/images/diamond/official/food/ruby-welcome-refreshments.webp",
    alt: "Chilled ruby botanical welcome refreshments",
  },
  gardenCooler: {
    id: "garden-cooler",
    name: "Sunlit Citrus & Herb Coolers",
    courseLabel: "Daytime Bar",
    courseGroup: "sweets" as const,
    note: "Freshly pressed seasonal citrus, mint and ginger coolers chilled for bright daytime lawns.",
    src: "/images/diamond/official/food/daytime-garden-coolers.webp",
    alt: "Fresh citrus and herb daytime welcome coolers",
  },
  mocktailSangria: {
    id: "mocktail-sangria",
    name: "Orchard Fruit Botanical Sangria",
    courseLabel: "Artisan Mocktail",
    courseGroup: "sweets" as const,
    note: "Zero-proof spiced orchard fruit sangria poured over clear ice with fresh rosemary.",
    src: "/images/diamond/official/food/mocktail-sangria.webp",
    alt: "Zero-proof orchard fruit botanical sangria mocktail",
  },
  crepesSuzette: {
    id: "crepes-suzette",
    name: "Live Orange Crepes Suzette",
    courseLabel: "Live Flambé Bar",
    courseGroup: "sweets" as const,
    note: "Paper-thin French crepes folded warm in caramelised citrus glaze to order.",
    src: "/images/diamond/official/food/crepes-suzette.webp",
    alt: "Warm live crepes suzette finished with caramelised citrus",
  },
  coconutLaddoo: {
    id: "coconut-laddoo",
    name: "Hand-Rolled Coconut & Rose Laddoo",
    courseLabel: "Festive Mithai",
    courseGroup: "sweets" as const,
    note: "Soft fresh-coconut laddoos scented with cardamom and dried rose petals.",
    src: "/images/diamond/official/food/artisan-coconut-laddoos.webp",
    alt: "Handmade coconut laddoos prepared by Diamond Hospitality",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Curated per-occasion Drive backdrops, 6 signature dishes & Drive atmosphere*/
/* -------------------------------------------------------------------------- */

export const SUB_EVENT_DRIVE_MEDIA: Record<string, SubEventDriveMedia> = {
  /* ------------------------------- WEDDINGS ------------------------------- */
  "weddings/engagement": {
    heroBackdrop: {
      src: "/assets/aistudio/image_509c5aac.png",
      alt: "Warm scalloped arch engagement stage framed with cascading pink bougainvillea and hanging amber bulbs",
      label: "Engagement Pavilion",
      objectPosition: "50% 46%",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.foodChaatCrystalCoupes,
      alt: "Crystal coupe chaat plated for an engagement toast",
      label: "Crystal Coupe Dahi Chaat",
      course: "Passed Signature",
    },
    signatureDishes: [
      DISHES.crystalCoupeChaat,
      DISHES.avocadoSushiRoll,
      DISHES.curryMartini,
      DISHES.indianPaneerRich,
      DISHES.chocolateCylinder,
      DISHES.rubyCooler,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.lavenderBuffetArch,
        alt: "Illuminated floral buffet arch for an engagement celebration",
        caption: "Floral-arched live buffet corridor prepared for guest arrival",
      },
      {
        src: DRIVE_PHOTOS.goldenLanternBrassChafers,
        alt: "Candlelit round engagement tablescape with pierced brass lanterns",
        caption: "Candlelit family tables designed for warm first conversations",
      },
      {
        src: DRIVE_PHOTOS.sweetAffair2025Boxes,
        alt: "Curated Diamond Sweet Affair engagement gifting hampers",
        caption: "Bespoke Diamond Sweet Affair boxes presented to departing guests",
      },
    ],
    closingWords: ["engagement.", "toast.", "evening.", "celebration."],
  },

  "weddings/mehendi": {
    heroBackdrop: {
      src: "/assets/aistudio/image_16c677e2.png",
      alt: "Colourful sunlit courtyard Mehendi lounge draped in saffron, magenta and marigold canopies",
      label: "Courtyard Mehendi Lounge",
      objectPosition: "50% 48%",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/live-chaat-platter.webp",
      alt: "Fresh live chaat platter assembled for a joyful Mehendi afternoon",
      label: "Old Delhi Live Chaat",
      course: "Afternoon Grazing",
    },
    signatureDishes: [
      DISHES.liveChaatPlatter,
      DISHES.diamondChaatCones,
      DISHES.pitaFalafelMezze,
      DISHES.bangkokBlueRice,
      DISHES.mangoStickyRice,
      DISHES.gardenCooler,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.caneLiveStation,
        alt: "Bespoke cane live station prepared for afternoon grazing",
        caption: "Airy cane-framed live counters suited to effortless afternoon movement",
      },
      {
        src: DRIVE_PHOTOS.greenFlowerTable,
        alt: "Sunlit botanical dining tablescape with fresh florals",
        caption: "Botanical daytime tables keeping the lawn bright and unhurried",
      },
      {
        src: DRIVE_PHOTOS.oliveGreenTrolley,
        alt: "Roasting and refreshment mobile hospitality trolley",
        caption: "Roving chilled refreshment service so guests with henna stay comfortable",
      },
    ],
    closingWords: ["mehendi.", "afternoon.", "courtyard.", "gathering."],
  },

  "weddings/haldi": {
    heroBackdrop: {
      src: "/assets/aistudio/image_f663683f.png",
      alt: "Sunlit golden marigold Haldi terrace seating with floral wreath backdrop and brass urlis",
      label: "Sunlit Marigold Haldi",
      objectPosition: "50% 44%",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/daytime-garden-coolers.webp",
      alt: "Bright citrus and botanical coolers for a morning Haldi lawn",
      label: "Sunlit Citrus & Herb Coolers",
      course: "Morning Refreshment",
    },
    signatureDishes: [
      DISHES.gardenCooler,
      DISHES.classicDahiVada,
      DISHES.manakishZaatar,
      DISHES.gujaratiRasoi,
      DISHES.artisanJalebi,
      DISHES.mangoStickyRice,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.tablescapeSunlitLawn,
        alt: "Bright sunlit lawn tables arranged for a joyful morning gathering",
        caption: "Morning lawn tables dressed in crisp natural tones for daytime light",
      },
      {
        src: DRIVE_PHOTOS.oliveGreenGardenSetup,
        alt: "Outdoor garden buffet line surrounded by lush greenery",
        caption: "Fresh open-air breakfast and brunch counters across the garden",
      },
      {
        src: DRIVE_PHOTOS.greenFlowerPavilion,
        alt: "Airy sunlit floral dining canopy for daytime hospitality",
        caption: "Shaded floral pavilion welcoming families straight from the rituals",
      },
    ],
    closingWords: ["haldi.", "morning.", "brunch.", "celebration."],
  },

  "weddings/sangeet": {
    heroBackdrop: {
      src: "/assets/aistudio/image_830a0e45.png",
      alt: "Starlit Sangeet Night outdoor stage glowing under draped string lights and candlelit lounge tables",
      label: "Sangeet Evening Stage",
      objectPosition: "50% 48%",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/paneer-satay.webp",
      alt: "Char-grilled paneer satay skewers plated fresh for an energetic Sangeet night",
      label: "Char-Grilled Paneer Satay",
      course: "Live Grill Signature",
    },
    signatureDishes: [
      DISHES.crystalCoupeChaat,
      DISHES.vegSushiMaki,
      DISHES.paneerSatay,
      DISHES.bangkokBlueRice,
      DISHES.woodFiredPizza,
      DISHES.warmChurros,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.mountainValleyLawnBuffet,
        alt: "Glowing evening golden canopy over lounge seating and live stage",
        caption: "Warm lantern-lit lounge canopy balancing the dance floor and food theatre",
      },
      {
        src: DRIVE_PHOTOS.royalGreenEveningCounter,
        alt: "Illuminated evening live cooking counter for high-energy service",
        caption: "High-energy evening live stations keeping plates hot between performances",
      },
      {
        src: DRIVE_PHOTOS.qawaliLanternDetail,
        alt: "Pierced brass lanterns glowing across twilight cocktail tables",
        caption: "Twilight cocktail tables paced for roving small plates all evening",
      },
    ],
    closingWords: ["sangeet.", "evening.", "after-party.", "celebration."],
  },

  "weddings/wedding-ceremony": {
    heroBackdrop: {
      src: "/assets/aistudio/image_afbb0ab8.png",
      alt: "Carved sandstone outdoor wedding mandap adorned with cascading floral garlands by the water",
      label: "Ceremonial Mandap",
      objectPosition: "50% 48%",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.foodIndianNaanCurry,
      alt: "Traditional Indian ceremonial vegetarian feast with warm breads",
      label: "Heritage Paneer & Blistered Naan",
      course: "Ceremonial Feast",
    },
    signatureDishes: [
      DISHES.classicDahiVada,
      DISHES.indianNaanCurry,
      DISHES.jainSatvikSpread,
      DISHES.dalMakhani,
      DISHES.saffronRasmalai,
      DISHES.artisanJalebi,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.goldenBuffetBrass,
        alt: "Gleaming brass chafing dishes lined along a golden ceremonial buffet",
        caption: "Hand-polished brass and copper chafers honouring traditional wedding hospitality",
      },
      {
        src: DRIVE_PHOTOS.goldenBuffetChefs,
        alt: "Uniformed chefs standing attentively behind the golden ceremonial buffet",
        caption: "Attentive culinary brigade maintaining unhurried service across generations",
      },
      {
        src: DRIVE_PHOTOS.tablescapeCopperUrns,
        alt: "Traditional copper vessels prepared for warm ceremonial dining",
        caption: "Dedicated Jain, Satvik and regional family counters managed with quiet care",
      },
    ],
    closingWords: ["ceremony.", "feast.", "tradition.", "wedding."],
  },

  "weddings/reception": {
    heroBackdrop: {
      src: "/assets/aistudio/image_98be9875.png",
      alt: "Airy white-draped chandelier reception marquee pavilion with rose linen tables and gold chargers",
      label: "Chandelier Reception Pavilion",
      objectPosition: "50% 50%",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
      alt: "Sculptural dark chocolate cylinder dessert plated for a grand reception",
      label: "Dark Chocolate Mousse Cylinder",
      course: "Reception Patisserie",
    },
    signatureDishes: [
      DISHES.avocadoSushiRoll,
      DISHES.artisanStarterPatty,
      DISHES.modernPlatedCurry,
      DISHES.indianPaneerRich,
      DISHES.chocolateCylinder,
      DISHES.crepesSuzette,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.royalHeritageCarvedBuffet,
        alt: "Candlelit crimson banquet tables with tall silver candelabra",
        caption: "Formal candelabra dining tables composed for an unhurried evening reception",
      },
      {
        src: DRIVE_PHOTOS.fairyLitBallroomVillage,
        alt: "Grand chandelier ballroom reception layout",
        caption: "Expansive ballroom floor balanced for seamless welcome, dining and dessert flow",
      },
      {
        src: DRIVE_PHOTOS.goldenBuffetArch,
        alt: "Architectural golden buffet arch welcoming reception guests",
        caption: "Architectural buffet arches framing world-cuisine and heritage Indian stations",
      },
    ],
    closingWords: ["reception.", "banquet.", "evening.", "celebration."],
  },

  /* ------------------------------ CORPORATE ------------------------------- */
  "corporate/product-launches": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.forestGeometricCounter,
      alt: "Sleek geometric black-and-gold architectural buffet line under chandeliers for a refined product launch",
      label: "Launch Hospitality Floor",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.foodVegetarianSushi,
      alt: "Precision-plated vegetarian sushi bites for a brand reveal",
      label: "Artisan Vegetarian Sushi Maki",
      course: "Passed Reveal Bite",
    },
    signatureDishes: [
      DISHES.vegSushiMaki,
      DISHES.diamondChaatCones,
      DISHES.italianBruschetta,
      DISHES.curryMartini,
      DISHES.frenchPetite,
      DISHES.rubyCooler,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.tablescapeIndoorBrass,
        alt: "Minimal indoor hospitality line with crisp linen and brass accents",
        caption: "Clean-lined service bays engineered to complement brand stage design",
      },
      {
        src: DRIVE_PHOTOS.tablescapeChefBrigade,
        alt: "Uniformed Diamond culinary team ready prior to media arrival",
        caption: "Precision-briefed culinary and service brigade timed to the reveal schedule",
      },
      {
        src: DRIVE_PHOTOS.oliveGreenBuffetLine,
        alt: "Modern olive-toned hospitality station with crisp lighting",
        caption: "Unobtrusive passed-bite and refreshment stations built for standing rooms",
      },
    ],
    closingWords: ["launch.", "reveal.", "showcase.", "evening."],
  },

  "corporate/brand-activations": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.canePavilionBrigade,
      alt: "Backlit woven-cane architectural pagoda pavilion staffed by uniformed hosts for brand activations",
      label: "Experiential Pavilion",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/diamond-chaat-cones.webp",
      alt: "Sculptural savoury cones served at live brand activations",
      label: "Monogrammed Savoury Cones",
      course: "Interactive Bite",
    },
    signatureDishes: [
      DISHES.diamondChaatCones,
      DISHES.cherryBlossomMaki,
      DISHES.manakishZaatar,
      DISHES.woodFiredPizza,
      DISHES.warmChurros,
      DISHES.mocktailSangria,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.caneLiveStation,
        alt: "Custom textured live tasting counter for brand guests",
        caption: "Bespoke tactile counters adapted to match campaign architecture",
      },
      {
        src: DRIVE_PHOTOS.oliveGreenTrolley,
        alt: "Mobile hospitality cart designed for open-floor activations",
        caption: "Mobile tasting trolleys engaging guests across multi-zone venues",
      },
      {
        src: DRIVE_PHOTOS.rusticWoodenHosts,
        alt: "Warm hospitality hosts greeting attendees at the counter",
        caption: "Poised front-of-house teams delivering consistent brand presence",
      },
    ],
    closingWords: ["activation.", "pop-up.", "experience.", "campaign."],
  },

  "corporate/annual-meets": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.royalGreenFlutedPizzaLine,
      alt: "Fluted backlit royal-green multi-bay buffet line prepared for an annual corporate meet",
      label: "Annual Meet Dining",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.foodGlobalFusionBowl,
      alt: "Balanced harvest grain bowl crafted for all-day corporate agendas",
      label: "Harvest Global Grain Bowl",
      course: "Working Lunch",
    },
    signatureDishes: [
      DISHES.steamedDimSum,
      DISHES.paneerSatay,
      DISHES.globalFusionBowl,
      DISHES.indianDalTadka,
      DISHES.tiramisuCup,
      DISHES.gardenCooler,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.tablescapeBallroomBuffet,
        alt: "Synchronised hotel ballroom buffet arranged for large delegate groups",
        caption: "Dual-sided buffet layouts keeping break windows punctual and uncrowded",
      },
      {
        src: DRIVE_PHOTOS.tablescapeChefBrigade,
        alt: "Culinary brigade inspecting warm chafers prior to lunch release",
        caption: "Continuous batch replenishment from morning coffee through closing dinner",
      },
      {
        src: DRIVE_PHOTOS.floralPergolaChevronBuffet,
        alt: "Evening networking terrace buffet after conference sessions",
        caption: "Effortless shift from daytime working meals to evening networking",
      },
    ],
    closingWords: ["annual meet.", "summit.", "offsite.", "gathering."],
  },

  "corporate/award-nights": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.forestGrandChandelierBanquet,
      alt: "Grand chandelier ballroom dressed for a formal corporate awards gala",
      label: "Awards Gala Ballroom",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
      alt: "Fine plated dark chocolate dessert for formal award galas",
      label: "Dark Chocolate Mousse Cylinder",
      course: "Gala Finale",
    },
    signatureDishes: [
      DISHES.avocadoSushiRoll,
      DISHES.curryMartini,
      DISHES.modernPlatedCurry,
      DISHES.italianGnocchi,
      DISHES.chocolateCylinder,
      DISHES.rubyCooler,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.royalHeritageCarvedBuffet,
        alt: "Royal carved heritage buffet prepared for evening award honours",
        caption: "Quietly choreographed table service paused smoothly around stage presentations",
      },
      {
        src: DRIVE_PHOTOS.redRoseTwilightTables,
        alt: "Twilight gala tables arranged with crisp glassware and candlelight",
        caption: "Balanced evening dining layout with clear sightlines to the awards stage",
      },
      {
        src: DRIVE_PHOTOS.goldenBuffetArch,
        alt: "Grand illuminated gala dinner buffet gallery",
        caption: "Elevated post-ceremony banquet counters keeping every course piping hot",
      },
    ],
    closingWords: ["awards night.", "gala.", "honour.", "celebration."],
  },

  "corporate/conferences": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.tablescapeWhiteBrigade,
      alt: "Clean indoor white conference buffet corridor tended by uniformed Diamond Hospitality chefs",
      label: "Conference Dining Corridor",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/hearty-dim-sums.webp",
      alt: "Warm steamed dim sum baskets for conference delegate lunches",
      label: "Steamed Crystal Dim Sum",
      course: "Delegate Lunch",
    },
    signatureDishes: [
      DISHES.steamedDimSum,
      DISHES.italianBruschetta,
      DISHES.globalFusionBowl,
      DISHES.sobaNoodleBowl,
      DISHES.frenchPetite,
      DISHES.gardenCooler,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.tablescapeBallroomBuffet,
        alt: "Multi-station conference lunch corridor for rapid delegate throughput",
        caption: "High-efficiency dual-lane stations built around tight session intervals",
      },
      {
        src: DRIVE_PHOTOS.oliveGreenBuffetLine,
        alt: "Clean tea, coffee and refreshment break stations",
        caption: "Energising mid-session break stations refreshed between every keynote",
      },
      {
        src: DRIVE_PHOTOS.tablescapeChefBrigade,
        alt: "Uniformed service brigade coordinating multi-hall hospitality",
        caption: "Dedicated floor captains synchronised directly with event producers",
      },
    ],
    closingWords: ["conference.", "keynote.", "symposium.", "forum."],
  },

  "corporate/town-halls": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.rusticTeakPergola,
      alt: "Expansive multi-bay handcrafted teakwood pergola catering counter built for company town halls",
      label: "Multi-Bay Town Hall Line",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.foodWoodFiredPizzeria,
      alt: "Freshly baked artisan pizzas for energetic company town halls",
      label: "Wood-Fired Artisan Pizzeria",
      course: "Live Oven",
    },
    signatureDishes: [
      DISHES.croquettesPlatter,
      DISHES.pitaFalafelMezze,
      DISHES.woodFiredPizza,
      DISHES.orientalWok,
      DISHES.tiramisuCup,
      DISHES.mocktailSangria,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.oliveGreenGardenSetup,
        alt: "Open-plan courtyard dining bays for large internal teams",
        caption: "Zero-bottleneck service zones accommodating hundreds within one lunch hour",
      },
      {
        src: DRIVE_PHOTOS.caneLiveStation,
        alt: "Interactive live counter for informal team mingling",
        caption: "Approachable live counters encouraging cross-team conversation",
      },
      {
        src: DRIVE_PHOTOS.tablescapeChefBrigade,
        alt: "Coordinated culinary team replenishing fresh batches",
        caption: "Fresh batch turnover so the final attendee receives the exact same quality",
      },
    ],
    closingWords: ["town hall.", "all-hands.", "company day.", "gathering."],
  },

  "corporate/boardroom-dinners": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.intimateBuffetSteward,
      alt: "Boutique indoor copper-chafer buffet tended by a suited steward for private boardroom dinners",
      label: "Executive Private Table",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/modern-indian-plated-curry.webp",
      alt: "Composed single-plate modern Indian course for executive dining",
      label: "Plated Modern Indian Course",
      course: "Coursed Dinner",
    },
    signatureDishes: [
      DISHES.avocadoSushiRoll,
      DISHES.artisanStarterPatty,
      DISHES.modernPlatedCurry,
      DISHES.italianGnocchi,
      DISHES.chocolateCylinder,
      DISHES.turkishBaklava,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.qawaliLanternDetail,
        alt: "Warm understated table detail for private leadership dinners",
        caption: "Discreet, unhurried tablescapes tailored to executive conversation",
      },
      {
        src: DRIVE_PHOTOS.tablescapeIndoorBrass,
        alt: "Refined indoor plated service counter outside the boardroom",
        caption: "Silent coursed service paced around leadership discussions",
      },
      {
        src: DRIVE_PHOTOS.sweetAffairNutMithai,
        alt: "Artisan mithai boxes offered as executive parting gifts",
        caption: "Thoughtful parting confections crafted in Diamond's sweet studio",
      },
    ],
    closingWords: ["boardroom dinner.", "leadership table.", "hosting.", "evening."],
  },

  "corporate/team-celebrations": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.oliveGreenVintageTrolley,
      alt: "Floral-draped vintage emerald buffet trolley and twilight garden setup for relaxed corporate team celebrations",
      label: "Team Celebration Lawn",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/paneer-satay.webp",
      alt: "Char-grilled paneer satay sharing platters for team evenings",
      label: "Char-Grilled Paneer Satay",
      course: "Live Grill",
    },
    signatureDishes: [
      DISHES.paneerSatay,
      DISHES.liveChaatPlatter,
      DISHES.woodFiredPizza,
      DISHES.orientalWok,
      DISHES.warmChurros,
      DISHES.mocktailSangria,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.rusticSetupLights,
        alt: "Warmly lit outdoor celebration counters under evening fairy lights",
        caption: "Relaxed evening counters encouraging teams to mingle naturally",
      },
      {
        src: DRIVE_PHOTOS.forestBanquetGathering,
        alt: "Convivial outdoor dining tables beneath green foliage",
        caption: "Open seating clusters built for lively conversation and shared platters",
      },
      {
        src: DRIVE_PHOTOS.rusticWoodenBrass,
        alt: "Warm timber and brass live food station",
        caption: "Interactive grill, wok and chaat stations keeping energy high all night",
      },
    ],
    closingWords: ["celebration.", "milestone.", "team night.", "gathering."],
  },

  "corporate/institutional-gatherings": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.goldenBuffetPlateCrest,
      alt: "Architectural brass-and-gold Diamond Hospitality counter prepared for dignified institutional hosting",
      label: "Institutional Banquet Line",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.foodIndianDalTadka,
      alt: "Classic heritage vegetarian Indian cuisine for institutional hosts",
      label: "Smoked Ghee Dal Tadka",
      course: "Heritage Table",
    },
    signatureDishes: [
      DISHES.classicDahiVada,
      DISHES.indianNaanCurry,
      DISHES.indianDalTadka,
      DISHES.jainSatvikSpread,
      DISHES.saffronRasmalai,
      DISHES.rubyCooler,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.tablescapeIndoorBrass,
        alt: "Formal indoor institutional dining arrangement with gleaming brass vessels",
        caption: "Composed, protocol-aware hospitality tailored for academic and civic hosts",
      },
      {
        src: DRIVE_PHOTOS.tablescapeCopperUrns,
        alt: "Traditional copper urns and neat service ware",
        caption: "Generous multi-dietary spreads including dedicated Jain and Satvik lines",
      },
      {
        src: DRIVE_PHOTOS.goldenBuffetChefs,
        alt: "Uniformed hospitality brigade ready for formal guest arrival",
        caption: "Senior captains ensuring calm, punctual service for dignitaries and guests",
      },
    ],
    closingWords: ["convocation.", "gathering.", "assembly.", "hosting."],
  },

  /* ------------------------------- PRIVATE -------------------------------- */
  "private/birthdays": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.qawaliCourtyardCabana,
      alt: "Warm evening courtyard cabana lounge prepared for a milestone birthday dinner",
      label: "Birthday Courtyard Lounge",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/berry-glaze-cheesecake.webp",
      alt: "Celebration berry-glazed cheesecake for milestone birthdays",
      label: "Wild Berry Glaze Cheesecake",
      course: "Celebration Finale",
    },
    signatureDishes: [
      DISHES.crystalCoupeChaat,
      DISHES.cherryBlossomMaki,
      DISHES.woodFiredPizza,
      DISHES.thaiGreenCurry,
      DISHES.berryCheesecake,
      DISHES.warmChurros,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.rusticSetupLights,
        alt: "Warm festoon lights glowing above intimate birthday grazing stations",
        caption: "Warmly illuminated live stations scaled comfortably for family and friends",
      },
      {
        src: DRIVE_PHOTOS.goldenLanternBrassChafers,
        alt: "Intimate celebration table dressed with brass chafers and glowing lanterns",
        caption: "Personalised seating and roving bites so the host enjoys every toast",
      },
      {
        src: DRIVE_PHOTOS.caneLiveStation,
        alt: "Bespoke live dessert and small-plate bar",
        caption: "Interactive dessert and small-plate counters loved across all age groups",
      },
    ],
    closingWords: ["birthday.", "milestone.", "toast.", "celebration."],
  },

  "private/anniversaries": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.goldenDrapedTwilightBuffet,
      alt: "Warm golden-draped twilight reception buffet styled for an anniversary evening",
      label: "Twilight Anniversary Table",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/tantalizing-tiramisu.webp",
      alt: "Intimate espresso mascarpone tiramisu for anniversary dining",
      label: "Espresso Mascarpone Tiramisu",
      course: "Plated Finale",
    },
    signatureDishes: [
      DISHES.italianBruschetta,
      DISHES.avocadoSushiRoll,
      DISHES.italianGnocchi,
      DISHES.modernPlatedCurry,
      DISHES.tiramisuCup,
      DISHES.crepesSuzette,
    ],
    driveAtmosphere: [
      {
        src: "/images/diamond/official/thematic-events/victorian-rose-candelabra-portrait.webp",
        alt: "Victorian rose candelabra intimate dining table with crystal and candlelight",
        caption: "Unhurried candlelit tables paced around family toasts and stories",
      },
      {
        src: DRIVE_PHOTOS.copperChafersLanternGlow,
        alt: "Hammered copper chafers beside glowing golden lanterns for milestone dinners",
        caption: "Timeless warm metal and floral styling tailored to milestone decades",
      },
      {
        src: DRIVE_PHOTOS.qawaliLanternDetail,
        alt: "Glowing brass lantern table accents at dusk",
        caption: "Quiet, attentive service that lets the evening linger naturally",
      },
    ],
    closingWords: ["anniversary.", "evening.", "milestone.", "dinner."],
  },

  "private/baby-showers": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.greenFlowerPavilion,
      alt: "Soft sunlit botanical pavilion styled for a daytime baby shower brunch",
      label: "Botanical Brunch Pavilion",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/mocktail-sangria.webp",
      alt: "Refreshing botanical orchard mocktail for a sunlit baby shower",
      label: "Orchard Fruit Botanical Sangria",
      course: "Daytime Pour",
    },
    signatureDishes: [
      DISHES.mocktailSangria,
      DISHES.manakishZaatar,
      DISHES.croquettesPlatter,
      DISHES.spinachLasagna,
      DISHES.frenchPetite,
      DISHES.mangoStickyRice,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.greenFlowerTable,
        alt: "Fresh botanical daytime tablescape with pastel accents",
        caption: "Light, airy botanical tables designed for relaxed daytime brunching",
      },
      {
        src: DRIVE_PHOTOS.whiteWoodenGardenArch,
        alt: "White lattice garden counter adorned with soft florals",
        caption: "Fresh tea, mocktail and petite patisserie bars built for daytime grace",
      },
      {
        src: DRIVE_PHOTOS.sweetAffair2025Boxes,
        alt: "Celebratory sweet hampers crafted as baby shower keepsakes",
        caption: "Custom Diamond Sweet Affair return boxes celebrating the new arrival",
      },
    ],
    closingWords: ["baby shower.", "brunch.", "afternoon.", "gathering."],
  },

  "private/family-gatherings": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.intimateTurbanedHosts,
      alt: "Warm charcoal-and-brass indoor catering buffet tended by turbaned hosts for multi-generational family gatherings",
      label: "Family Hospitality Table",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.foodIndianPaneerRich,
      alt: "Generous slow-cooked Indian paneer classic for family lunches",
      label: "Royal Saffron Paneer Makhani",
      course: "Shared Classic",
    },
    signatureDishes: [
      DISHES.liveChaatPlatter,
      DISHES.indianPaneerRich,
      DISHES.dalMakhani,
      DISHES.jainSatvikSpread,
      DISHES.saffronRasmalai,
      DISHES.turkishBaklava,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.tablescapeSunlitLawn,
        alt: "Welcoming family lawn tables bathed in afternoon sunlight",
        caption: "Generous seating designed so elders and children dine comfortably together",
      },
      {
        src: DRIVE_PHOTOS.tablescapeCopperUrns,
        alt: "Warm copper vessels keeping home-style favourites fresh",
        caption: "Comforting heritage menus with thoughtful Jain and spice-level care",
      },
      {
        src: DRIVE_PHOTOS.sunlitLawnWhiteBuffet,
        alt: "Sunlit lawn white architectural buffet for extended family gatherings",
        caption: "Seamless setup and clear-down so hosts stay present with family",
      },
    ],
    closingWords: ["family lunch.", "reunion.", "Sunday table.", "gathering."],
  },

  "private/house-parties": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.intimateCharcoalLanterns,
      alt: "Candlelit charcoal-linen intimate buffet with glowing lanterns styled for home house parties",
      label: "Intimate Evening Setup",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/cherry-blossom-sushi-maki.webp",
      alt: "Artisan sushi platter and small bites for home house parties",
      label: "Cherry Blossom Sushi Platter",
      course: "Evening Grazing",
    },
    signatureDishes: [
      DISHES.cherryBlossomMaki,
      DISHES.pitaFalafelMezze,
      DISHES.paneerSatay,
      DISHES.bangkokBlueRice,
      DISHES.warmChurros,
      DISHES.mocktailSangria,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.qawaliLanternDetail,
        alt: "Intimate lantern-lit cocktail table detail for apartment terraces",
        caption: "Compact, stylish service setups designed to respect home spaces",
      },
      {
        src: DRIVE_PHOTOS.rusticWoodenBrass,
        alt: "Warm brass-accented grazing counter for evening entertaining",
        caption: "Effortless small-plate flows that keep conversations moving",
      },
      {
        src: DRIVE_PHOTOS.oliveGreenTrolley,
        alt: "Mobile hospitality bar cart for living room or terrace service",
        caption: "Self-contained prep and spotless post-event kitchen restoration",
      },
    ],
    closingWords: ["house party.", "terrace night.", "soiree.", "evening."],
  },

  /* ------------------------------ COMMUNITY ------------------------------- */
  "community/religious-cultural-gatherings": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.sunlitLawnWhiteBuffet,
      alt: "Sweeping sunlit curved white wooden buffet prepared for pure Satvik and religious gatherings",
      label: "Pure Satvik Hospitality",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.foodJainSatvikSpread,
      alt: "Pure Jain and Satvik vegetarian spread prepared with dedicated care",
      label: "Pure Jain & Satvik Thaal",
      course: "Satvik Kitchen",
    },
    signatureDishes: [
      DISHES.jainSatvikSpread,
      DISHES.gujaratiRasoi,
      DISHES.indianDalTadka,
      DISHES.classicDahiVada,
      DISHES.semiyaPayasam,
      DISHES.coconutLaddoo,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.tablescapeSunlitLawn,
        alt: "Serene sunlit dining lawn arranged for religious and cultural assemblies",
        caption: "Calm, well-paced seating and serving lanes respecting ceremonial timings",
      },
      {
        src: DRIVE_PHOTOS.goldenBuffetBrass,
        alt: "Polished brass chafing stations for Satvik and Jain service",
        caption: "Dedicated root-free kitchens and utensils maintained with strict discipline",
      },
      {
        src: DRIVE_PHOTOS.sweetAffairNutMithai,
        alt: "Traditional handmade prasad and festive mithai",
        caption: "Pure ghee mithai and prasad boxes prepared fresh in-house",
      },
    ],
    closingWords: ["prayer meet.", "gathering.", "tradition.", "occasion."],
  },

  "community/community-feasts": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.tablescapeMarqueeGrand,
      alt: "Soaring draped marquee banquet pavilion with symmetrical multi-bay brass buffet lines arranged for grand community feasts",
      label: "Community Feast Line",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/gujarat-ni-rasoi-swati.webp",
      alt: "Generous regional heritage vegetarian dishes prepared for community feasts",
      label: "Gujarat Ni Rasoi Classics",
      course: "Regional Feast",
    },
    signatureDishes: [
      DISHES.gujaratiRasoi,
      DISHES.indianNaanCurry,
      DISHES.dalMakhani,
      DISHES.benneDosa,
      DISHES.artisanJalebi,
      DISHES.saffronRasmalai,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.tablescapeChefBrigade,
        alt: "Synchronised culinary brigade serving hundreds in warm batches",
        caption: "High-capacity batch cooking keeping every phulka, dal and farsan piping hot",
      },
      {
        src: DRIVE_PHOTOS.oliveGreenGardenSetup,
        alt: "Spacious open-air community dining grounds",
        caption: "Clear circulation lanes designed for multi-generational comfort",
      },
      {
        src: DRIVE_PHOTOS.goldenBuffetArch,
        alt: "Generous festive buffet arches ready for pangat and community seating",
        caption: "Abundant replenishment from the very first sitting to the final family",
      },
    ],
    closingWords: ["community feast.", "pangat.", "celebration.", "table."],
  },

  "community/festival-gatherings": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.rusticTimberTwilight,
      alt: "Warm amber-lit carved timber outdoor festive buffet glowing under evening trees",
      label: "Festive Evening Buffet",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.sweetsArtisanJalebi,
      alt: "Warm hand-spun saffron jalebi fried live for festive celebrations",
      label: "Live Saffron Kesar Jalebi",
      course: "Festive Mithai",
    },
    signatureDishes: [
      DISHES.liveChaatPlatter,
      DISHES.khaugalliPudla,
      DISHES.indianPaneerRich,
      DISHES.jainSatvikSpread,
      DISHES.artisanJalebi,
      DISHES.nutMithai,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.royalGreenFloralArch,
        alt: "Festive marigold and green architectural entrance pavilion",
        caption: "Warm festive lighting and fragrant floral entrances welcoming every family",
      },
      {
        src: DRIVE_PHOTOS.rusticSetupLights,
        alt: "Glowing festive evening food bazaar counters",
        caption: "Lively chaat, jalebi and regional bazaar counters full of aroma and colour",
      },
      {
        src: DRIVE_PHOTOS.sweetAffair2025Boxes,
        alt: "Festive Diwali and celebration sweet boxes by Diamond Sweet Affair",
        caption: "Handcrafted festive mithai boxes ready for community gifting",
      },
    ],
    closingWords: ["festival.", "Diwali.", "Navratri.", "celebration."],
  },

  /* ----------------------------- LARGE SCALE ------------------------------ */
  "large-scale/exhibitions": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.tablescapeAerialGala,
      alt: "High-angle view of a massive multi-zone exhibition hospitality floor and banquet layout by Diamond Hospitality",
      label: "Multi-Zone Exhibition Floor",
    },
    heroDishSpotlight: {
      src: DRIVE_PHOTOS.foodOrientalWok,
      alt: "High-flame live wok station built for brisk exhibition footfall",
      label: "High-Flame Oriental Wok Noodles",
      course: "Live High-Throughput",
    },
    signatureDishes: [
      DISHES.steamedDimSum,
      DISHES.khaugalliPudla,
      DISHES.orientalWok,
      DISHES.woodFiredPizza,
      DISHES.benneDosa,
      DISHES.gardenCooler,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.tablescapeChefBrigade,
        alt: "Large-format Diamond Hospitality culinary brigade across exhibition bays",
        caption: "Zoned service brigades handling continuous all-day visitor footfall",
      },
      {
        src: DRIVE_PHOTOS.oliveGreenBuffetLine,
        alt: "VIP exhibitor lounge dining line",
        caption: "Dedicated VIP and exhibitor hospitality lounges separate from public zones",
      },
      {
        src: DRIVE_PHOTOS.caneLiveStation,
        alt: "Cleanly organised live preparation counter",
        caption: "Rapid fresh-batch cooking engineered for zero queue stagnation",
      },
    ],
    closingWords: ["exhibition.", "trade show.", "expo.", "pavilion."],
  },

  "large-scale/sports-events": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.royalGreenDiagonalSweep,
      alt: "Illuminated wide fluted royal-green hospitality buffet line styled for live sporting arenas",
      label: "Arena Hospitality Suite",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/paneer-satay.webp",
      alt: "Cleanly plated grilled starters for VIP sports hospitality boxes",
      label: "Char-Grilled Paneer Satay",
      course: "Suite Grazing",
    },
    signatureDishes: [
      DISHES.paneerSatay,
      DISHES.croquettesPlatter,
      DISHES.vegSushiMaki,
      DISHES.woodFiredPizza,
      DISHES.tiramisuCup,
      DISHES.rubyCooler,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.tablescapeIndoorBrass,
        alt: "Refined VIP box buffet counter styled for match-day hosting",
        caption: "Precision-timed innings and half-time replenishment in VIP suites",
      },
      {
        src: DRIVE_PHOTOS.oliveGreenTrolley,
        alt: "Mobile hospitality service cart for terrace boxes",
        caption: "Agile refreshment service so guests never miss a live moment",
      },
      {
        src: "/assets/aistudio/image_68fb9f6f.png",
        alt: "Open-air turf club hospitality buffet line overlooking the Mumbai skyline",
        caption: "Smooth transition from match-day bites to celebratory open-air dining",
      },
    ],
    closingWords: ["match day.", "hospitality suite.", "tournament.", "arena."],
  },

  "large-scale/concerts": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.rusticTeakHosts,
      alt: "Illuminated handcrafted teakwood concert grounds food counters tended by uniformed hosts",
      label: "Concert Grounds Service",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/khaugalli-mysore-pudla.webp",
      alt: "Fast-moving live Mumbai street specialities for concert crowds",
      label: "Mumbai Khaugalli Mysore Pudla",
      course: "Fast-Move Counter",
    },
    signatureDishes: [
      DISHES.khaugalliPudla,
      DISHES.mumbaiPavBhaji,
      DISHES.orientalWok,
      DISHES.woodFiredPizza,
      DISHES.warmChurros,
      DISHES.mocktailSangria,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.rusticWoodenCounterWide,
        alt: "Wide illuminated food bays serving concertgoers swiftly",
        caption: "High-visibility live food bays built for peak pre-show and encore rushes",
      },
      {
        src: DRIVE_PHOTOS.qawaliCourtyardCabana,
        alt: "Artist greenroom and VIP backstage lounge hospitality",
        caption: "Dedicated artist, crew and VIP backstage dining managed seamlessly",
      },
      {
        src: DRIVE_PHOTOS.rusticWoodenHosts,
        alt: "Attentive hosts keeping high-energy counters orderly",
        caption: "Seasoned crowd-flow captains keeping every counter crisp and welcoming",
      },
    ],
    closingWords: ["concert.", "live night.", "arena.", "festival."],
  },

  "large-scale/festivals": {
    heroBackdrop: {
      src: DRIVE_PHOTOS.whiteWoodenLawnTables,
      alt: "Expansive twilight outdoor festival lawn filled with dressed round dining tables by Diamond Hospitality",
      label: "Grand Festival Grounds",
    },
    heroDishSpotlight: {
      src: "/images/diamond/official/food/benne-dosa-station.webp",
      alt: "Crisp golden benne dosa griddled fresh at high-volume festival stations",
      label: "Live Golden Benne Dosa",
      course: "Live Tawa Theatre",
    },
    signatureDishes: [
      DISHES.liveChaatPlatter,
      DISHES.benneDosa,
      DISHES.mumbaiPavBhaji,
      DISHES.orientalWok,
      DISHES.artisanJalebi,
      DISHES.gardenCooler,
    ],
    driveAtmosphere: [
      {
        src: DRIVE_PHOTOS.tablescapeChefBrigade,
        alt: "Full-strength festival culinary brigade serving thousands smoothly",
        caption: "Multi-kitchen satellite prep ensuring peak-hour freshness at scale",
      },
      {
        src: DRIVE_PHOTOS.royalGreenEveningCounter,
        alt: "Glowing evening festival culinary stalls",
        caption: "Theatrical live cooking stations anchoring the energy of the grounds",
      },
      {
        src: DRIVE_PHOTOS.forestBanquetGathering,
        alt: "Expansive festival hospitality seating zones",
        caption: "Thoughtful family dining zones balanced with grab-and-go street counters",
      },
    ],
    closingWords: ["festival.", "city gathering.", "carnival.", "celebration."],
  },
};

export function getSubEventDriveMedia(
  categorySlug: string,
  occasionSlug: string,
): SubEventDriveMedia {
  const key = `${categorySlug}/${occasionSlug}`;
  return SUB_EVENT_DRIVE_MEDIA[key] ?? SUB_EVENT_DRIVE_MEDIA["weddings/sangeet"]!;
}
