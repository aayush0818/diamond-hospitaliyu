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
    src: DRIVE_PHOTOS.diamondChefLiveGriddle,
    alt: "Diamond Hospitality chef in crisp crested white jacket preparing fresh dosa live on a dark stone griddle",
    label: "Signature Chef Craft",
    objectPosition: "50% 24%",
  },
  introSecondary: {
    src: DRIVE_PHOTOS.royalGreenChefBrigade,
    alt: "Diamond Hospitality culinary brigade poised behind gleaming golden domed chafers",
    label: "On-Site Chef Brigade",
    objectPosition: "50% 44%",
  },
  introPlaque: "CRAFTED AROUND YOUR OCCASION",
  foodRibbon: [
    {
      src: "/images/diamond/official/food/dal-makhani.webp",
      alt: "Overnight slow-simmered signature dal makhani finished with hand-churned butter and cream",
      label: "Overnight Dal Makhani",
    },
    {
      src: DRIVE_PHOTOS.copperHandiSpicedMacro,
      alt: "Gleaming copper handi brimming with rich slow-simmered spiced vegetarian delicacy",
      label: "Royal Copper Handi",
    },
    {
      src: DRIVE_PHOTOS.artisanOakPlatterFlatbread,
      alt: "Gourmet wood-fired artisan flatbread plated on an engraved oak board",
      label: "Artisan Flatbread",
    },
    {
      src: "/images/diamond/official/food/hearty-dim-sums.webp",
      alt: "Steamed vegetarian crystal dim sum baskets prepared fresh at live counters",
      label: "Steamed Dim Sum",
    },
    {
      src: "/images/diamond/official/food/palak-paneer.webp",
      alt: "Vibrant slow-simmered palak paneer served in hammered kadhai beside blistered garlic naan",
      label: "Indian Classics",
    },
    {
      src: "/images/diamond/official/food/mumbai-pav-bhaji.webp",
      alt: "Mumbai special butter-topped spiced pav bhaji served piping hot with toasted pav",
      label: "Live Street Kitchen",
    },
    {
      src: "/images/diamond/official/food/tantalizing-tiramisu.webp",
      alt: "Layered Italian tiramisu dusted in dark cocoa plated on dark slate",
      label: "Plated Patisserie",
    },
    {
      src: "/images/diamond/official/food/delightful-rasmalai.webp",
      alt: "Chilled saffron-steeped rasmalai garnished with crimson saffron strands and pistachios",
      label: "Saffron Rasmalai",
    },
  ] as readonly EditorialFoodPhoto[],
  faqProofPhoto: {
    src: DRIVE_PHOTOS.copperChafersLanternGlow,
    alt: "Warm glowing copper chafers beside a pierced brass lantern during evening service",
    label: "Copper Chafer Service",
  },
  closingPhoto: {
    src: DRIVE_PHOTOS.goldenLanternBrassChafers,
    alt: "Twilight golden domed brass chafers glowing beside pierced Moroccan brass lanterns",
    label: "Evening Hospitality",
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
        src: "/images/diamond/official/food/dal-makhani.webp",
        alt: "Velvety slow-simmered Punjabi dal makhani prepared for royal wedding feasts",
        label: "Royal Indian Classics",
      },
      {
        src: "/images/diamond/official/food/chaat-bazaar-panipuri.jpg",
        alt: "Crisp golden pani puri arranged on hammered brass with spiced mint pani and chutneys",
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
        src: "/images/diamond/official/food/classic-dahi-vada.webp",
        alt: "Chilled saffron dahi vada garnished with roasted cumin and tamarind",
        label: "Heritage Chaat",
      },
      {
        src: "/images/diamond/official/food/delightful-rasmalai.webp",
        alt: "Chilled saffron pistachio rasmalai for ceremonial wedding feasts",
        label: "Saffron Rasmalai",
      },
      {
        src: "/images/diamond/official/food/tantalizing-tiramisu.webp",
        alt: "Rich espresso-dusted tiramisu plated on dark slate for wedding reception evenings",
        label: "Reception Patisserie",
      },
      {
        src: DRIVE_PHOTOS.copperHandiSpicedMacro,
        alt: "Gleaming hammered copper handi brimming with fragrant wedding delicacies",
        label: "Royal Handi Service",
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
      src: DRIVE_PHOTOS.artisanOakPlatterFlatbread,
      alt: "Artisan gourmet flatbread plated cleanly on an engraved oak board for executive hospitality",
      label: "Artisan Flatbread",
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
      src: DRIVE_PHOTOS.copperHandiSpicedMacro,
      alt: "Gleaming hammered copper handi brimming with vibrant slow-simmered cuisine for executive lunches",
      label: "Copper Handi Service",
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
        src: "/images/diamond/official/food/savory-vegan-dumplings.webp",
        alt: "Hand-folded sesame-glazed vegetarian dumplings for seamless networking receptions",
        label: "Networking Small Plates",
      },
      {
        src: "/images/diamond/official/food/japanese-soba-noodle-bowl.webp",
        alt: "Composed sesame soba noodle bowl tailored for executive lunches",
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
        src: "/images/diamond/official/food/tantalizing-tiramisu.webp",
        alt: "Espresso mascarpone tiramisu plated cleanly for closing sessions",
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
        src: DRIVE_PHOTOS.glasshouseFloralBuffet,
        alt: "Marble-and-botanical glasshouse pavilion buffet crowned with cascading white florals for refined product launches",
        objectPosition: "50% 48%",
      },
      "brand-activations": {
        src: DRIVE_PHOTOS.oliveTieredBrassStation,
        alt: "Sculptural olive-green tiered brass tasting station designed for live brand activations",
        objectPosition: "50% 44%",
      },
      "award-nights": {
        src: DRIVE_PHOTOS.fairyLitBallroomVillage,
        alt: "Illuminated luxury hotel ballroom dressed for formal corporate award galas by Diamond Hospitality",
        objectPosition: "50% 48%",
      },
      "annual-meets": {
        src: "/assets/aistudio/image_68fb9f6f.png",
        alt: "Sunlit carved white paneled buffet lined with sculptural teakwood bowls overlooking the Mumbai skyline",
        objectPosition: "50% 60%",
      },
      conferences: {
        src: DRIVE_PHOTOS.sunlitBallroomCopperLine,
        alt: "Soaring sunlit modern ballroom lined with gleaming hammered copper chafers for multi-session conferences",
        objectPosition: "50% 48%",
      },
      "town-halls": {
        src: DRIVE_PHOTOS.tablescapeCopperUrns,
        alt: "Carved ivory hospitality counter lined with hammered copper urns built for high-energy town halls",
        objectPosition: "50% 48%",
      },
      "boardroom-dinners": {
        src: "/assets/aistudio/image_df441a81.png",
        alt: "Refined indoor dining table with gold-framed chairs and hammered brass soup station for executive dinners",
        objectPosition: "50% 50%",
      },
      "team-celebrations": {
        src: DRIVE_PHOTOS.oliveGreenTrolley,
        alt: "Emerald-olive vintage buffet trolley and garden counter under evening palms for relaxed team celebrations",
        objectPosition: "50% 48%",
      },
      "institutional-gatherings": {
        src: "/assets/aistudio/image_5541a2df.png",
        alt: "Opulent white-and-gold botanical urn and candelabra buffet styled for dignified institutional hosting",
        objectPosition: "50% 50%",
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
      src: DRIVE_PHOTOS.nauticalTieredPatisserie,
      alt: "Sculptural tiered celebration patisserie tower crafted for private milestone gatherings",
      label: "Artisan Patisserie",
      objectPosition: "50% 48%",
    },
    heroSecondaryPhoto: {
      src: DRIVE_PHOTOS.copperHandiSpicedMacro,
      alt: "Gleaming copper handi brimming with slow-simmered vegetarian cuisine for private tables",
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
      src: "/images/diamond/official/food/fluffy-chocolate-mousse.webp",
      alt: "Whipped dark chocolate mousse plated for intimate celebration tables",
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
        src: "/images/diamond/official/food/mexican-burrito-wraps.webp",
        alt: "Crisp spiced black-bean wraps and warm sharing platters",
        label: "Warm Small Plates",
      },
      {
        src: "/images/diamond/official/food/pita-falafel-tahini.webp",
        alt: "Warm pita, crisp herb falafel and creamy tahini mezze",
        label: "Artisan Mezze",
      },
      {
        src: "/images/diamond/official/food/fluffy-chocolate-mousse.webp",
        alt: "Whipped dark chocolate mousse for private family tables",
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
        src: DRIVE_PHOTOS.floralPergolaChevronBuffet,
        alt: "White floral pergola chandelier buffet rising over a chevron floor for milestone birthdays",
        objectPosition: "50% 48%",
      },
      anniversaries: {
        src: "/images/diamond/official/thematic-events/victorian-rose-candelabra-portrait.webp",
        alt: "Candlelit crimson rose candelabra dinner table dressed in velvet linen and crystal stemware for milestone anniversaries",
        objectPosition: "50% 44%",
      },
      "baby-showers": {
        src: "/assets/aistudio/image_df441a81.png",
        alt: "Sunlit pastel floral-fan dining room with gold-framed chairs and hammered brass soup station for daytime baby showers",
        objectPosition: "50% 50%",
      },
      "family-gatherings": {
        src: DRIVE_PHOTOS.royalHeritageCarvedBuffet,
        alt: "Ornate carved heritage buffet with glowing arched niches and brass vessels for multi-generational family tables",
        objectPosition: "50% 48%",
      },
      "house-parties": {
        src: DRIVE_PHOTOS.copperChafersLanternGlow,
        alt: "Warm glowing copper chafers and pierced brass lantern prepared for intimate evening house parties",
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
      src: DRIVE_PHOTOS.copperHandiSpicedMacro,
      alt: "Gleaming copper handi vegetarian preparation crafted with strict kitchen discipline",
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
        src: DRIVE_PHOTOS.copperHandiSpicedMacro,
        alt: "Pure Jain and Satvik vegetarian dishes in traditional copper handis",
        label: "Jain & Satvik Menus",
      },
      {
        src: DRIVE_PHOTOS.foodIndianKajuCurry,
        alt: "Authentic regional rich cashew curry delicacies",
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
        src: DRIVE_PHOTOS.sunlitLawnWhiteBuffet,
        alt: "Expansive sunlit carved white garden lawn buffet prepared for pure Satvik and religious gatherings",
        objectPosition: "50% 50%",
      },
      "community-feasts": {
        src: DRIVE_PHOTOS.tablescapeMarqueeGrand,
        alt: "Soaring draped marquee banquet pavilion with symmetrical multi-bay brass buffet lines arranged for grand community feasts",
        objectPosition: "50% 48%",
      },
      "festival-gatherings": {
        src: DRIVE_PHOTOS.goldenDrapedTwilightBuffet,
        alt: "Warm golden-draped open-air twilight banquet buffet glowing for festive community gatherings",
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
        src: "/images/diamond/official/food/spicy-tofu-stir-fry.webp",
        alt: "Chilli-garlic stir-fried wok tofu at live counters",
        label: "Live Wok Tofu",
      },
      {
        src: "/images/diamond/official/food/thin-crust-pizza.webp",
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
        src: "/images/diamond/official/food/chinese-spring-rolls.webp",
        alt: "Crisp vegetarian cigar spring rolls served hot from live bays",
        label: "Live Crispy Rolls",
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
        src: DRIVE_PHOTOS.sunlitBallroomCopperLine,
        alt: "Soaring sunlit hall fitted with a sweeping hammered-copper chafer line engineered for exhibitions",
        objectPosition: "50% 50%",
      },
      "sports-events": {
        src: "/assets/aistudio/image_68fb9f6f.png",
        alt: "Sunlit carved white hospitality buffet overlooking Mumbai's Turf Club skyline for VIP sporting arenas",
        objectPosition: "50% 60%",
      },
      concerts: {
        src: DRIVE_PHOTOS.coastalPalmHandiCounter,
        alt: "Expansive waterfront palm-shaded earthen handi counters built for high-energy outdoor concerts",
        objectPosition: "50% 48%",
      },
      festivals: {
        src: DRIVE_PHOTOS.botanicalLawnLiveCounters,
        alt: "Sunlit botanical outdoor festival lawn lined with sculptural live catering stations",
        objectPosition: "50% 50%",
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
      src: DRIVE_PHOTOS.copperHandiSpicedMacro,
      alt: "Gleaming copper handi brimming with vibrant slow-simmered cuisine prepared by Diamond's travelling kitchen",
      label: "Heritage Travelling Kitchens",
      objectPosition: "50% 48%",
    },
    heroSecondaryPhoto: {
      src: DRIVE_PHOTOS.mountainValleyLawnBuffet,
      alt: "Sweeping destination hillside lawn outdoor buffet framed by misty green mountains",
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
        src: DRIVE_PHOTOS.foodOrientalHakkaNoodles,
        alt: "High-flame twilight noodles and Asian grill plates for destination lounges",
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
