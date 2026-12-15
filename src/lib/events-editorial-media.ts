import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import type { EventCategorySlug } from "@/lib/events-data";

export interface EditorialFoodPhoto {
  src: string;
  alt: string;
  label: string;
  objectPosition?: string;
}

export interface CategoryEditorialConfig {
  /** Full-bleed Google Drive architectural/event atmosphere hero backdrop */
  heroBackdropPhoto: EditorialFoodPhoto;
  /** Featured signature studio dish paired inside the hero */
  heroPrimaryPhoto: EditorialFoodPhoto;
  heroSecondaryPhoto: EditorialFoodPhoto;
  typewriterEyebrow: string;
  typewriterPrefix: string;
  typewriterWords: readonly string[];
  closingPrefix: string;
  closingWords: readonly string[];
  closingPhoto: EditorialFoodPhoto;
  faqProofPhoto: EditorialFoodPhoto;
  proofMetrics: readonly [
    { value: number; suffix: string; label: string; note: string },
    { value: number; suffix: string; label: string; note: string },
  ];
  foodRibbonEyebrow: string;
  foodRibbonHeadline: string;
  foodRibbonPhotos: readonly EditorialFoodPhoto[];
  occasionBadges: Record<string, string>;
  occasionPhotos: Record<string, { src: string; alt: string; objectPosition?: string }>;
}

/**
 * Curated Diamond Hospitality photography combining verified Google Drive
 * archive frames (DRIVE_PHOTOS) and studio food WebP photography for /events
 * and all six /events/$category pages.
 */
export const EVENTS_LANDING_FOOD_MEDIA = {
  heroBackdrop: {
    src: "/images/diamond/official/thematic-events/victorian-crimson-candelabra-banquet.webp",
    alt: "Deep-crimson velvet evening celebration pavilion dressed with tall silver rose candelabras and candlelit round dining tables by Diamond Hospitality",
    label: "Crimson Candelabra Banquet",
    objectPosition: "50% 48%",
  },
  heroDishSpotlight: {
    src: DRIVE_PHOTOS.foodChaatCrystalCoupes,
    alt: "Signature Diamond Hospitality chaat composed in crystal coupes with pomegranate pearls and crisp sev",
    label: "Crystal Coupe Chaat",
    objectPosition: "50% 50%",
  },
  introPortrait: {
    src: DRIVE_PHOTOS.signatureBuffetChefPortrait,
    alt: "Uniformed Diamond Hospitality chef standing ready behind an ornate brass-and-black architectural catering buffet beneath twilight palms",
    label: "Signature Buffet Craft",
    objectPosition: "50% 34%",
  },
  introSecondary: {
    src: DRIVE_PHOTOS.royalGreenChefBrigade,
    alt: "Diamond Hospitality culinary brigade poised behind gleaming brass chafers on a pleated royal-green outdoor buffet",
    label: "On-Site Chef Brigade",
    objectPosition: "50% 44%",
  },
  introPlaque: "CRAFTED AROUND YOUR OCCASION",
  foodRibbon: [
    {
      src: DRIVE_PHOTOS.foodChaatCrystalCoupes,
      alt: "Freshly assembled Indian chaat layered in crystal coupes with curd, pomegranate pearls and crisp sev",
      label: "Crystal Coupe Chaat",
    },
    {
      src: DRIVE_PHOTOS.foodVegetarianSushi,
      alt: "Hand-rolled vegetarian sushi maki garnished with micro-herbs and pickled ginger",
      label: "Artisan Veg Sushi",
    },
    {
      src: DRIVE_PHOTOS.foodIndianPaneerRich,
      alt: "Rich slow-simmered Indian paneer course finished with saffron cream and roasted spices",
      label: "Royal Indian Mains",
    },
    {
      src: "/images/diamond/official/food/hearty-dim-sums.webp",
      alt: "Steamed vegetarian crystal dim sum baskets prepared fresh at live counters",
      label: "Steamed Dim Sum",
    },
    {
      src: DRIVE_PHOTOS.foodWoodFiredPizzeria,
      alt: "Blistered wood-fired artisan vegetarian pizza baked live to order",
      label: "Wood-Fired Ovens",
    },
    {
      src: "/images/diamond/official/food/dal-makhani.webp",
      alt: "Overnight slow-simmered signature dal makhani finished with hand-churned butter",
      label: "Overnight Dal Makhani",
    },
    {
      src: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
      alt: "Sculptural dark chocolate mousse cylinder plated with gold leaf and berry coulis",
      label: "Plated Patisserie",
    },
    {
      src: DRIVE_PHOTOS.sweetsArtisanJalebi,
      alt: "Crisp hand-spun saffron jalebi fried live and finished with pistachio slivers",
      label: "Live Saffron Jalebi",
    },
  ] as readonly EditorialFoodPhoto[],
  faqProofPhoto: {
    src: DRIVE_PHOTOS.foodIndianDalTadka,
    alt: "Slow-simmered heritage Indian dal finished with aromatic ghee tempering",
    label: "Signature Dal",
  },
  closingPhoto: {
    src: DRIVE_PHOTOS.foodFrenchPetite,
    alt: "Petite plated contemporary desserts and hors d'oeuvres crafted by Diamond Hospitality",
    label: "Plated Finales",
  },
} as const;

export const CATEGORY_EDITORIAL_CONFIG: Record<EventCategorySlug, CategoryEditorialConfig> = {
  weddings: {
    heroBackdropPhoto: {
      src: "/assets/aistudio/image_c36b1034.png",
      alt: "Couple embracing beneath a sunlit white floral wedding mandap",
      label: "Wedding Mandap",
      objectPosition: "50% 42%",
    },
    heroPrimaryPhoto: {
      src: "/images/diamond/official/food/artisan-mithai-platter.webp",
      alt: "Handcrafted Diamond Hospitality wedding mithai platter with rose-petal ghevar and rasmalai",
      label: "Artisan Wedding Mithai",
      objectPosition: "50% 48%",
    },
    heroSecondaryPhoto: {
      src: DRIVE_PHOTOS.foodIndianPaneerRich,
      alt: "Slow-simmered royal wedding paneer preparation served in hammered brass",
      label: "Royal Indian Classics",
      objectPosition: "50% 50%",
    },
    typewriterEyebrow: "A WORLD OF FLAVOURS",
    typewriterPrefix: "Explore our wedding menu or discuss your",
    typewriterWords: ["engagement", "sangeet", "haldi", "reception", "wedding"],
    closingPrefix: "Hospitality crafted with warmth for every",
    closingWords: ["ceremony.", "sangeet.", "reception.", "celebration."],
    closingPhoto: {
      src: "/images/diamond/official/food/delightful-rasmalai.webp",
      alt: "Saffron pistachio rasmalai prepared for wedding celebrations by Diamond Hospitality",
      label: "Saffron Rasmalai",
    },
    faqProofPhoto: {
      src: DRIVE_PHOTOS.foodChaatCrystalCoupes,
      alt: "Live wedding chaat coupes assembled fresh for wedding guests",
      label: "Live Chaat Service",
    },
    proofMetrics: [
      { value: 45, suffix: "+", label: "Years", note: "Four decades of family-led wedding craft" },
      {
        value: 5000,
        suffix: "+",
        label: "Events",
        note: "Celebrations hosted across Mumbai & beyond",
      },
    ],
    foodRibbonEyebrow: "THE WEDDING TABLE",
    foodRibbonHeadline: "Menus that shift naturally from sunlit mornings to midnight feasts.",
    foodRibbonPhotos: [
      {
        src: DRIVE_PHOTOS.foodIndianNaanCurry,
        alt: "Rich regional Indian vegetarian feast with blistered tandoor breads",
        label: "Royal Indian Classics",
      },
      {
        src: DRIVE_PHOTOS.foodChaatCrystalCoupes,
        alt: "Vibrant live chaat counter served in crystal coupes with crisp sev and pomegranate",
        label: "Live Chaat Bazaar",
      },
      {
        src: "/images/diamond/official/food/artisan-mithai-platter.webp",
        alt: "Handcrafted wedding mithai platter with rose petals and pistachios",
        label: "Artisan Mithai",
      },
      {
        src: DRIVE_PHOTOS.foodIndianPaneerRich,
        alt: "Slow-simmered royal wedding paneer makhani finished with saffron cream",
        label: "Royal Paneer Course",
      },
      {
        src: "/images/diamond/official/food/live-chaat-platter.webp",
        alt: "Freshly assembled Old Delhi live wedding chaat platter",
        label: "Mehendi Chaat",
      },
      {
        src: "/images/diamond/official/food/delightful-rasmalai.webp",
        alt: "Chilled saffron pistachio rasmalai for ceremonial wedding feasts",
        label: "Saffron Rasmalai",
      },
      {
        src: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
        alt: "Plated sculptural chocolate finale for wedding reception evenings",
        label: "Reception Patisserie",
      },
      {
        src: DRIVE_PHOTOS.sweetsArtisanJalebi,
        alt: "Crisp hand-spun saffron jalebi fried live for wedding dessert stations",
        label: "Live Saffron Jalebi",
      },
    ],
    occasionBadges: {
      engagement: "FIRST TOAST & CONVERSATION",
      mehendi: "UNHURRIED AFTERNOON GRAZING",
      haldi: "SUNLIT MORNINGS & BRIGHT FLAVOURS",
      sangeet: "HIGH-ENERGY LIVE COUNTERS",
      "wedding-ceremony": "TRADITION SERVED WITH GRACE",
      reception: "GRAND EVENING BANQUET",
    },
    occasionPhotos: {
      engagement: {
        src: "/assets/aistudio/image_509c5aac.png",
        alt: "Warm scalloped arch engagement stage framed with cascading pink bougainvillea and hanging amber bulbs",
        objectPosition: "50% 46%",
      },
      mehendi: {
        src: "/assets/aistudio/image_16c677e2.png",
        alt: "Colourful sunlit courtyard Mehendi lounge draped in saffron, magenta and marigold canopies",
        objectPosition: "50% 48%",
      },
      haldi: {
        src: "/assets/aistudio/image_f663683f.png",
        alt: "Sunlit golden marigold Haldi terrace seating with floral wreath backdrop and brass urlis",
        objectPosition: "50% 44%",
      },
      sangeet: {
        src: "/assets/aistudio/image_830a0e45.png",
        alt: "Starlit Sangeet Night outdoor stage glowing under draped string lights and candlelit lounge tables",
        objectPosition: "50% 48%",
      },
      "wedding-ceremony": {
        src: "/assets/aistudio/image_afbb0ab8.png",
        alt: "Carved sandstone outdoor wedding mandap adorned with cascading floral garlands by the water",
        objectPosition: "50% 48%",
      },
      reception: {
        src: "/assets/aistudio/image_98be9875.png",
        alt: "Airy white-draped chandelier reception marquee pavilion with rose linen tables and gold chargers",
        objectPosition: "50% 50%",
      },
    },
  },

  corporate: {
    heroBackdropPhoto: {
      src: "/assets/aistudio/image_4802a604.png",
      alt: "Grand corporate gala ballroom with draped ceiling, stage and dressed round banquet tables",
      label: "Executive Ballroom Service",
      objectPosition: "50% 50%",
    },
    heroPrimaryPhoto: {
      src: DRIVE_PHOTOS.foodVegetarianSushi,
      alt: "Cleanly plated vegetarian sushi maki crafted for executive corporate hospitality",
      label: "Executive Sushi",
      objectPosition: "50% 48%",
    },
    heroSecondaryPhoto: {
      src: "/images/diamond/official/food/hearty-dim-sums.webp",
      alt: "Artisan steamed dim sum baskets prepared for corporate lunches and conferences",
      label: "Asian Dim Sum",
      objectPosition: "50% 50%",
    },
    typewriterEyebrow: "PRECISION AT THE TABLE",
    typewriterPrefix: "Explore our corporate menu or plan your",
    typewriterWords: [
      "conference",
      "product launch",
      "boardroom dinner",
      "award night",
      "annual meet",
    ],
    closingPrefix: "Composed hospitality, crafted for every",
    closingWords: ["conference.", "boardroom.", "launch.", "gathering."],
    closingPhoto: {
      src: DRIVE_PHOTOS.foodWoodFiredPizzeria,
      alt: "Wood-fired artisan pizza prepared fresh for corporate receptions",
      label: "Artisan Ovens",
    },
    faqProofPhoto: {
      src: "/images/diamond/official/food/italian-bruschetta.webp",
      alt: "Cleanly plated bruschetta and passed hors d'oeuvres for corporate networking",
      label: "Passed Hors d'Oeuvres",
    },
    proofMetrics: [
      {
        value: 45,
        suffix: "+",
        label: "Years",
        note: "Trusted by Mumbai businesses & institutions",
      },
      {
        value: 100,
        suffix: "+",
        label: "Venues",
        note: "Five-star hotels, convention halls & offices",
      },
    ],
    foodRibbonEyebrow: "CULINARY CLARITY",
    foodRibbonHeadline: "Clean, effortless formats designed to keep working rooms energised.",
    foodRibbonPhotos: [
      {
        src: DRIVE_PHOTOS.foodSushiAvocadoRoll,
        alt: "Precision-rolled avocado vegetarian sushi for seamless networking receptions",
        label: "Networking Small Plates",
      },
      {
        src: DRIVE_PHOTOS.foodGlobalFusionBowl,
        alt: "Composed global fusion vegetarian bowl tailored for executive lunches",
        label: "Executive Bowls",
      },
      {
        src: "/images/diamond/official/food/hearty-dim-sums.webp",
        alt: "Warm steamed dim sum baskets for conference lunches",
        label: "Steamed Dim Sum",
      },
      {
        src: "/images/diamond/official/food/italian-bruschetta.webp",
        alt: "Heirloom tomato bruschetta plated cleanly for corporate aperitifs",
        label: "Passed Bruschetta",
      },
      {
        src: "/images/diamond/official/food/modern-indian-plated-curry.webp",
        alt: "Plated modern Indian fine-dining course for boardroom dinners",
        label: "Plated Indian",
      },
      {
        src: DRIVE_PHOTOS.foodFrenchPetite,
        alt: "Individual petite plated desserts for closing sessions",
        label: "Plated Finales",
      },
    ],
    occasionBadges: {
      "product-launches": "SHARP PRESENTATION, ZERO FRICTION",
      "brand-activations": "CURATED BITES ON BRAND",
      "annual-meets": "TIMED TO THE AGENDA",
      "award-nights": "FORMAL GALA DINING",
      conferences: "SEAMLESS BREAKS & LUNCHES",
      "town-halls": "FAST, COMPOSED SERVICE",
      "boardroom-dinners": "QUIET EXECUTIVE HOSPITALITY",
      "team-celebrations": "RELAXED SHARED TABLES",
      "institutional-gatherings": "DIGNIFIED HOSTING AT SCALE",
    },
    occasionPhotos: {
      "product-launches": {
        src: DRIVE_PHOTOS.forestGeometricCounter,
        alt: "Sleek geometric black-and-gold architectural buffet line under chandeliers for refined product launches",
        objectPosition: "50% 48%",
      },
      "brand-activations": {
        src: DRIVE_PHOTOS.canePavilionBrigade,
        alt: "Backlit woven-cane architectural pagoda counter staffed by Diamond Hospitality hosts for live brand activations",
        objectPosition: "50% 42%",
      },
      "award-nights": {
        src: DRIVE_PHOTOS.dubaiBallroomChandeliers,
        alt: "Grand chandelier ballroom dressed for formal corporate award galas",
        objectPosition: "50% 50%",
      },
      "annual-meets": {
        src: DRIVE_PHOTOS.royalGreenFlutedPizzaLine,
        alt: "Fluted backlit royal-green hospitality counter styled for company annual meets",
        objectPosition: "50% 48%",
      },
      conferences: {
        src: DRIVE_PHOTOS.tablescapeWhiteBrigade,
        alt: "Clean indoor white banquet buffet tended by uniformed chefs for multi-session conferences",
        objectPosition: "50% 44%",
      },
      "town-halls": {
        src: DRIVE_PHOTOS.rusticTeakPergola,
        alt: "Expansive handcrafted teakwood pergola catering counters built for high-energy town halls",
        objectPosition: "50% 44%",
      },
      "boardroom-dinners": {
        src: DRIVE_PHOTOS.intimateBuffetSteward,
        alt: "Boutique indoor copper-chafer service tended by a suited Diamond Hospitality steward for executive boardroom dinners",
        objectPosition: "50% 38%",
      },
      "team-celebrations": {
        src: DRIVE_PHOTOS.oliveGreenVintageTrolley,
        alt: "Floral-draped vintage emerald buffet trolley and garden counter for relaxed team celebrations",
        objectPosition: "50% 48%",
      },
      "institutional-gatherings": {
        src: DRIVE_PHOTOS.goldenBuffetPlateCrest,
        alt: "Architectural brass-and-gold Diamond Hospitality counter prepared for dignified institutional hosting",
        objectPosition: "50% 44%",
      },
    },
  },

  private: {
    heroBackdropPhoto: {
      src: "/assets/aistudio/image_0ad0ac3d.png",
      alt: "Private evening courtyard celebration with long velvet dining table and live catering counters",
      label: "Candlelit Private Table",
      objectPosition: "50% 58%",
    },
    heroPrimaryPhoto: {
      src: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
      alt: "Handcrafted dark chocolate cylinder dessert plated for intimate private dinners",
      label: "Artisan Patisserie",
      objectPosition: "50% 48%",
    },
    heroSecondaryPhoto: {
      src: DRIVE_PHOTOS.foodGlobalFusionBowl,
      alt: "Vibrant sharing bowl crafted for unhurried private gatherings",
      label: "Sharing Tables",
      objectPosition: "50% 50%",
    },
    typewriterEyebrow: "INTIMATE HOSPITALITY",
    typewriterPrefix: "Bring Diamond home for your",
    typewriterWords: [
      "anniversary",
      "birthday dinner",
      "baby shower",
      "family gathering",
      "house party",
    ],
    closingPrefix: "Personal warmth, crafted for every",
    closingWords: ["dinner.", "milestone.", "evening.", "gathering."],
    closingPhoto: {
      src: "/images/diamond/official/food/pita-falafel-tahini.webp",
      alt: "Warm pita, crisp herb falafel and tahini prepared for private hosting",
      label: "Mezze Table",
    },
    faqProofPhoto: {
      src: "/images/diamond/official/food/berry-glaze-cheesecake.webp",
      alt: "Berry-glazed cheesecake plated for intimate celebration tables",
      label: "Celebration Desserts",
    },
    proofMetrics: [
      {
        value: 45,
        suffix: "+",
        label: "Years",
        note: "Born from a 10-person home kitchen in 1981",
      },
      {
        value: 50,
        suffix: "+",
        label: "Occasions",
        note: "Tailored for apartments, villas & terraces",
      },
    ],
    foodRibbonEyebrow: "AT-HOME DINING",
    foodRibbonHeadline: "Generous, conversation-friendly menus prepared quietly for your space.",
    foodRibbonPhotos: [
      {
        src: "/images/diamond/official/food/manakish-zaatar.webp",
        alt: "Warm baked za'atar flatbreads and Mediterranean mezze for intimate evenings",
        label: "Levantine Mezze",
      },
      {
        src: "/images/diamond/official/food/italian-gnocchi.webp",
        alt: "Pillowy handmade Italian gnocchi in velvety herb sauce",
        label: "Italian Comforts",
      },
      {
        src: DRIVE_PHOTOS.foodArtisanStarterPatty,
        alt: "Crisp golden savoury starter patties garnished with herbs and chutneys",
        label: "Warm Small Plates",
      },
      {
        src: "/images/diamond/official/food/pita-falafel-tahini.webp",
        alt: "Warm pita, crisp herb falafel and creamy tahini mezze",
        label: "Artisan Mezze",
      },
      {
        src: "/images/diamond/official/food/berry-glaze-cheesecake.webp",
        alt: "Berry-glazed celebration cheesecake for private family tables",
        label: "Celebration Patisserie",
      },
      {
        src: "/images/diamond/official/food/chocolicious-churros.webp",
        alt: "Warm dusted churros served with rich dark chocolate dipping sauce",
        label: "Sweet Finishes",
      },
    ],
    occasionBadges: {
      birthdays: "JOYFUL & UNHURRIED",
      anniversaries: "CANDLELIT & PERSONAL",
      "baby-showers": "BRIGHT DAYTIME TREATS",
      "family-gatherings": "GENEROUS SHARED TABLES",
      "house-parties": "EFFORTLESS EVENING GRAZING",
    },
    occasionPhotos: {
      birthdays: {
        src: DRIVE_PHOTOS.qawaliCourtyardCabana,
        alt: "Warm draped twilight courtyard cabana lounge with crystal chandelier for milestone birthdays",
        objectPosition: "50% 48%",
      },
      anniversaries: {
        src: DRIVE_PHOTOS.qawaliCandlelitTable,
        alt: "Candlelit outdoor celebration dining table with brass lanterns and florals for milestone anniversaries",
        objectPosition: "50% 50%",
      },
      "baby-showers": {
        src: DRIVE_PHOTOS.greenFlowerTable,
        alt: "Sunlit sage-and-gold garden table dressed with fresh orchids for daytime baby showers",
        objectPosition: "50% 50%",
      },
      "family-gatherings": {
        src: DRIVE_PHOTOS.intimateTurbanedHosts,
        alt: "Warm charcoal-and-brass indoor catering buffet tended by turbaned Diamond hosts for multi-generational family tables",
        objectPosition: "50% 44%",
      },
      "house-parties": {
        src: DRIVE_PHOTOS.intimateCharcoalLanterns,
        alt: "Sleek candlelit intimate buffet with glowing lanterns and fresh spreads for home house parties",
        objectPosition: "50% 48%",
      },
    },
  },

  community: {
    heroBackdropPhoto: {
      src: "/assets/aistudio/image_124d1d06.png",
      alt: "Joyful community cultural celebration dancing on a lawn beneath warm evening string lights",
      label: "Community Celebration",
      objectPosition: "50% 44%",
    },
    heroPrimaryPhoto: {
      src: DRIVE_PHOTOS.foodJainSatvikSpread,
      alt: "Pure Jain and Satvik vegetarian spread prepared with strict kitchen discipline",
      label: "Jain & Satvik",
      objectPosition: "50% 48%",
    },
    heroSecondaryPhoto: {
      src: DRIVE_PHOTOS.sweetAffairNutMithai,
      alt: "Handcrafted celebration mithai prepared for festive community gatherings",
      label: "Festive Mithai",
      objectPosition: "50% 50%",
    },
    typewriterEyebrow: "SHARED TRADITIONS",
    typewriterPrefix: "Thoughtful vegetarian hospitality for your",
    typewriterWords: ["festival", "pangat", "religious gathering", "cultural evening", "community"],
    closingPrefix: "Honest kitchens, crafted for every",
    closingWords: ["tradition.", "festival.", "gathering.", "community."],
    closingPhoto: {
      src: "/images/diamond/official/food/artisan-coconut-laddoos.webp",
      alt: "Traditional handmade laddoos prepared for auspicious community celebrations",
      label: "Traditional Sweets",
    },
    faqProofPhoto: {
      src: "/images/diamond/official/food/palak-paneer.webp",
      alt: "Wholesome classic vegetarian Indian preparation served hot in generous batches",
      label: "Traditional Kitchens",
    },
    proofMetrics: [
      {
        value: 1,
        suffix: " Cr+",
        label: "Guests Fed",
        note: "Across four decades of pure vegetarian care",
      },
      {
        value: 45,
        suffix: "+",
        label: "Years",
        note: "Dedicated Jain & Satvik kitchen discipline",
      },
    ],
    foodRibbonEyebrow: "PURE VEGETARIAN CRAFT",
    foodRibbonHeadline: "Strict Jain and Satvik care paired with authentic regional depth.",
    foodRibbonPhotos: [
      {
        src: DRIVE_PHOTOS.foodJainSatvikSpread,
        alt: "Pure Jain and Satvik vegetarian dishes in traditional vessels",
        label: "Jain & Satvik Menus",
      },
      {
        src: "/images/diamond/official/food/gujarat-ni-rasoi-swati.webp",
        alt: "Authentic Gujarati regional heritage delicacies",
        label: "Regional Heritage",
      },
      {
        src: "/images/diamond/official/food/semiya-payasam.webp",
        alt: "Warm cardamom-scented semiya payasam garnished with roasted nuts",
        label: "Festive Payasam",
      },
      {
        src: "/images/diamond/official/food/palak-paneer.webp",
        alt: "Wholesome traditional Indian vegetarian mains served piping hot",
        label: "Heritage Mains",
      },
      {
        src: "/images/diamond/official/food/artisan-coconut-laddoos.webp",
        alt: "Hand-rolled festive coconut laddoos scented with cardamom",
        label: "Festive Laddoos",
      },
      {
        src: DRIVE_PHOTOS.sweetsArtisanJalebi,
        alt: "Crisp golden saffron jalebi fried live for festive occasions",
        label: "Live Mithai Counter",
      },
    ],
    occasionBadges: {
      "religious-cultural-gatherings": "PURE SATVIK DISCIPLINE",
      "community-feasts": "GENEROUS SHARED PANGAT",
      "festival-gatherings": "ABUNDANCE & CELEBRATION",
    },
    occasionPhotos: {
      "religious-cultural-gatherings": {
        src: DRIVE_PHOTOS.whiteWoodenLawnCurve,
        alt: "Sweeping sunlit curved white wooden buffet prepared for pure Satvik and religious gatherings",
        objectPosition: "50% 50%",
      },
      "community-feasts": {
        src: DRIVE_PHOTOS.tablescapeMarqueeGrand,
        alt: "Soaring draped marquee banquet pavilion with symmetrical multi-bay brass buffet lines arranged for grand community feasts",
        objectPosition: "50% 48%",
      },
      "festival-gatherings": {
        src: DRIVE_PHOTOS.rusticTimberTwilight,
        alt: "Warm amber-lit carved timber outdoor festive buffet glowing under evening trees",
        objectPosition: "50% 48%",
      },
    },
  },

  "large-scale": {
    heroBackdropPhoto: {
      src: "/assets/aistudio/image_f5477ae9.png",
      alt: "Large-scale evening festival and concert crowd beneath stage lights and confetti",
      label: "Large-Scale Events",
      objectPosition: "50% 52%",
    },
    heroPrimaryPhoto: {
      src: DRIVE_PHOTOS.foodOrientalWok,
      alt: "High-flame live oriental wok noodles tossed fresh to order for large gatherings",
      label: "Live High-Flame Wok",
      objectPosition: "50% 48%",
    },
    heroSecondaryPhoto: {
      src: "/images/diamond/official/food/mumbai-pav-bhaji.webp",
      alt: "Piping-hot Mumbai pav bhaji plated freshly at high-volume live counters",
      label: "Live Street Kitchen",
      objectPosition: "50% 50%",
    },
    typewriterEyebrow: "SYSTEMS THAT SCALE",
    typewriterPrefix: "High-volume catering engineered for your",
    typewriterWords: ["exhibition", "concert", "sports hospitality", "festival", "public event"],
    closingPrefix: "Every batch fresh, crafted for every",
    closingWords: ["exhibition.", "arena.", "festival.", "crowd."],
    closingPhoto: {
      src: "/images/diamond/official/food/thin-crust-pizza.webp",
      alt: "Crisp fresh-from-the-oven thin-crust pizzas for fast-moving event zones",
      label: "Live Oven Service",
    },
    faqProofPhoto: {
      src: DRIVE_PHOTOS.rusticWoodenCounterWide,
      alt: "Multi-bay illuminated outdoor catering counter engineered for clean guest flow",
      label: "Multi-Zone Flow",
    },
    proofMetrics: [
      {
        value: 5000,
        suffix: "+",
        label: "Events",
        note: "From NESCO exhibitions to stadium hospitality",
      },
      {
        value: 1,
        suffix: " Cr+",
        label: "Plates",
        note: "Consistent freshness at every guest count",
      },
    ],
    foodRibbonEyebrow: "BUILT FOR FLOW",
    foodRibbonHeadline:
      "Live stations and multi-zone menus built to stay fresh from first guest to last.",
    foodRibbonPhotos: [
      {
        src: DRIVE_PHOTOS.foodOrientalWok,
        alt: "High-heat live wok station noodles",
        label: "High-Flame Wok",
      },
      {
        src: "/images/diamond/official/food/khaugalli-mysore-pudla.webp",
        alt: "Fresh Mumbai khaugalli street specialities",
        label: "Khaugalli Live",
      },
      {
        src: DRIVE_PHOTOS.foodWoodFiredPizzeria,
        alt: "Wood-fired thin crust pizzas baked continuously",
        label: "Live Pizza Ovens",
      },
      {
        src: "/images/diamond/official/food/mumbai-pav-bhaji.webp",
        alt: "Piping-hot Mumbai pav bhaji served fresh from live tawas",
        label: "Mumbai Pav Bhaji",
      },
      {
        src: "/images/diamond/official/food/paneer-satay.webp",
        alt: "Char-grilled paneer satay skewers for hospitality suites",
        label: "Live Grill Skewers",
      },
      {
        src: "/images/diamond/official/food/benne-dosa-station.webp",
        alt: "Crisp golden benne dosa cooked fresh on live tawa stations",
        label: "Live Benne Dosa",
      },
    ],
    occasionBadges: {
      exhibitions: "ALL-DAY MULTI-ZONE SERVICE",
      "sports-events": "VIP SUITES & ARENA FLOW",
      concerts: "FAST, HIGH-ENERGY COUNTERS",
      festivals: "SCALE WITHOUT COMPROMISE",
    },
    occasionPhotos: {
      exhibitions: {
        src: DRIVE_PHOTOS.tablescapeAerialGala,
        alt: "High-angle view of a massive multi-bay hospitality floor and banquet seating engineered for exhibitions",
        objectPosition: "50% 50%",
      },
      "sports-events": {
        src: DRIVE_PHOTOS.royalGreenDiagonalSweep,
        alt: "Illuminated wide fluted royal-green hospitality counter styled for VIP sporting arenas",
        objectPosition: "50% 48%",
      },
      concerts: {
        src: DRIVE_PHOTOS.rusticTeakHosts,
        alt: "Wide illuminated handcrafted teakwood food counters tended by uniformed hosts for concert grounds",
        objectPosition: "50% 44%",
      },
      festivals: {
        src: DRIVE_PHOTOS.whiteWoodenLawnTables,
        alt: "Expansive twilight outdoor festival lawn filled with dressed round dining tables",
        objectPosition: "50% 52%",
      },
    },
  },

  destinations: {
    heroBackdropPhoto: {
      src: "/assets/aistudio/image_147fcc2c.png",
      alt: "Destination lakeside amphitheatre mandap overlooking mountains and water",
      label: "Destination Celebration",
      objectPosition: "50% 38%",
    },
    heroPrimaryPhoto: {
      src: DRIVE_PHOTOS.foodIndianNaanCurry,
      alt: "Signature Diamond Hospitality culinary craft travelling seamlessly to destination venues",
      label: "Heritage Travelling Kitchens",
      objectPosition: "50% 48%",
    },
    heroSecondaryPhoto: {
      src: DRIVE_PHOTOS.qawaliGoldenCanopy,
      alt: "Evening destination courtyard canopy styled with golden lighting and lounge tables",
      label: "Destination Dining",
      objectPosition: "50% 50%",
    },
    typewriterEyebrow: "MULTI-DAY CONTINUITY",
    typewriterPrefix: "Bring Diamond's travelling kitchen to",
    typewriterWords: ["Udaipur", "Jaipur", "Goa", "Alibaug", "your destination"],
    closingPrefix: "Seamless hospitality, wherever you",
    closingWords: ["gather.", "travel.", "celebrate.", "host."],
    closingPhoto: {
      src: "/images/diamond/official/food/thai-sticky-rice-mango.webp",
      alt: "Resort-inspired mango sticky rice plated for destination brunches",
      label: "Resort Brunches",
    },
    faqProofPhoto: {
      src: "/images/diamond/official/food/turkish-tea-baklava.webp",
      alt: "Sunlit afternoon tea and baklava service at destination estates",
      label: "Afternoon Tea",
    },
    proofMetrics: [
      {
        value: 20,
        suffix: "+",
        label: "Cities",
        note: "Palaces, beach resorts & hillside estates",
      },
      {
        value: 45,
        suffix: "+",
        label: "Years",
        note: "Self-contained brigades & trusted sourcing",
      },
    ],
    foodRibbonEyebrow: "ACROSS EVERY MEAL",
    foodRibbonHeadline:
      "From sunrise breakfasts to midnight after-parties, never repeating a note.",
    foodRibbonPhotos: [
      {
        src: "/images/diamond/official/food/thai-sticky-rice-mango.webp",
        alt: "Fresh tropical mango sticky rice for resort afternoons",
        label: "Poolside Brunches",
      },
      {
        src: DRIVE_PHOTOS.foodBangkokBlueRice,
        alt: "Vibrant Bangkok blue rice and Asian fusion plates for twilight destination lounges",
        label: "Twilight Lounges",
      },
      {
        src: DRIVE_PHOTOS.foodIndianNaanCurry,
        alt: "Heritage Indian banquet feast for palace gala evenings",
        label: "Palace Banquets",
      },
      {
        src: "/images/diamond/official/food/turkish-tea-baklava.webp",
        alt: "Sunlit afternoon Turkish tea and pistachio baklava service",
        label: "Afternoon Tea",
      },
      {
        src: DRIVE_PHOTOS.foodChaatCrystalCoupes,
        alt: "Live crystal coupe chaat served under destination courtyards",
        label: "Courtyard Chaat",
      },
      {
        src: "/images/diamond/official/food/crepes-suzette.webp",
        alt: "Warm flambéed crepes for destination dessert counters",
        label: "Live Dessert Counters",
      },
    ],
    occasionBadges: {},
    occasionPhotos: {},
  },
};
