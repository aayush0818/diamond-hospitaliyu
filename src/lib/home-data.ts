import { DRIVE_PHOTOS } from "./drive-highlights";

export interface HomeRangeItem {
  number: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export interface HomeGalleryShot {
  index: string;
  category: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export interface HomeOffering {
  number: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export interface HomeVenueLogo {
  id: string;
  name: string;
  logo?: string;
  sublabel?: string;
  /** Applied when an official transparent PNG is white-only and needs dark ink rendering on ivory. */
  invertOnLight?: boolean;
  /** Fine-tunes optical balance across wide wordmarks vs taller crests. */
  heightClass?: string;
  /** Clean subtle rounding for full-bleed square venue emblem assets. */
  framedBadge?: boolean;
}

export const HOME_HERO_COPY = {
  headlineLines: ["Catering Worth", "Celebrating"] as const,
  supporting:
    "45+ years of bringing exceptional food and thoughtful service to life's most meaningful celebrations.",
} as const;

export const HOME_ABOUT_COPY = {
  eyebrow: "02 / About us",
  headlineLines: ["More than four decades", "of food and family."] as const,
  paragraphs: [
    "Founded in 1981, Diamond began with a small kitchen in Matunga, preparing food for just ten people.",
    "Over the years, the work grew across weddings, private celebrations, corporate gatherings, community events and large-scale celebrations. The settings and scale have changed, but the focus has remained on thoughtful food, careful preparation and the people gathered around it.",
    "Today, the next generation carries that story forward, building on the foundations laid by the family.",
  ] as const,
  closingLine: "More than four decades later, the story continues.",
} as const;

export const HOME_RANGE_SECTION = {
  eyebrow: "03 / THE RANGE",
  headlineLines: ["A world of flavour.", "One signature craft."] as const,
  supporting:
    "From Indian classics and regional favourites to global influences and contemporary creations, explore ten selected directions from the Diamond menu.",
} as const;

export const HOME_RANGE_ITEMS: readonly HomeRangeItem[] = [
  {
    number: "01",
    name: "Indian Classics",
    description:
      "Timeless North and regional Indian preparations — slow-simmered gravies, fragrant dals and tandoor breads made for gatherings of every kind.",
    image: DRIVE_PHOTOS.foodIndianNaanCurry,
    alt: "Indian classics spread by Diamond Hospitality with slow-simmered vegetarian curries and blistered garlic naan",
    objectPosition: "50% 50%",
  },
  {
    number: "02",
    name: "European",
    description:
      "Artisan wood-fired pizzas, baked pastas and refined continental plates shaped by seasonal European kitchens.",
    image: DRIVE_PHOTOS.foodWoodFiredPizzeria,
    alt: "Artisan wood-fired pizzas and European bakes presented freshly from Diamond Hospitality's ovens",
    objectPosition: "50% 50%",
  },
  {
    number: "03",
    name: "Oriental",
    description:
      "Steamed dim sum baskets, crisp aromatics, wok-tossed noodles and layered Asian flavours balanced with clarity and restraint.",
    image: DRIVE_PHOTOS.foodOrientalWok,
    alt: "Glossy high-flame Oriental wok vegetables and mushrooms plated in porcelain by Diamond Hospitality",
    objectPosition: "50% 50%",
  },
  {
    number: "04",
    name: "American",
    description:
      "Bold comfort-food favourites, char-grilled wraps, golden starters and hearty contemporary plates crafted for lively evening service.",
    image: "/images/diamond/official/food/mexican-burrito-wraps.webp",
    alt: "Char-grilled wraps overflowing with roasted vegetables, black beans, sweet corn and fresh herbs by Diamond Hospitality",
    objectPosition: "56% 56%",
  },
  {
    number: "05",
    name: "Mediterranean",
    description:
      "Crisp herb falafel, warm flatbreads, bright olive oil, fresh herbs and generous mezze tables built around shared abundance.",
    image: "/images/diamond/official/food/pita-falafel-tahini.webp",
    alt: "Warm pita bread, crisp herb falafel and creamy tahini dip plated on rustic timber by Diamond Hospitality",
    objectPosition: "74% 50%",
  },
  {
    number: "06",
    name: "Molecular Gastronomy",
    description:
      "Playful technique, layered textures and unexpected plated vessels that give familiar ingredients a contemporary expression.",
    image: "/images/diamond/official/food/diamond-chaat-cones.webp",
    alt: "Sculptural spiral tasting stand presenting crisp savoury cones in banana leaf by Diamond Hospitality",
    objectPosition: "56% 52%",
  },
  {
    number: "07",
    name: "Modern Indian",
    description:
      "Recognisable regional Indian flavours reimagined with refined plating, bright contemporary finishes and thoughtful balance.",
    image: "/images/diamond/official/food/modern-indian-plated-curry.webp",
    alt: "Contemporary Modern Indian plated dish with saffron drizzle, microgreens and warm flatbread on terracotta",
    objectPosition: "50% 58%",
  },
  {
    number: "08",
    name: "Chaat Bazaar",
    description:
      "Sweet, tangy, crisp and spiced — freshly assembled pani puri, classic dahi vada and nostalgic live street bazaar counters.",
    image: "/images/diamond/official/food/chaat-bazaar-panipuri.jpg",
    alt: "Crisp golden Indian pani puri filled with spiced potato, pomegranate and sev on hammered brass beside mint pani and tamarind chutney by Diamond Hospitality",
    objectPosition: "50% 54%",
  },
  {
    number: "09",
    name: "Jain & Satvik",
    description:
      "Pure vegetarian dishes prepared with strict care for Jain and Satvik culinary traditions, without compromising depth of flavour.",
    image: DRIVE_PHOTOS.foodJainSatvikSpread,
    alt: "Pure Jain and Satvik vegetarian spread arranged with seasonal sabzi, slow-simmered curry and warm breads",
    objectPosition: "50% 50%",
  },
  {
    number: "10",
    name: "Desserts and more",
    description:
      "Handcrafted mithai, warm Indian classics, plated patisserie and indulgent finales that linger well past the last course.",
    image: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
    alt: "Sculpted fine-dining dark chocolate cylinder dessert plated on porcelain by Diamond Hospitality",
    objectPosition: "50% 50%",
  },
];

export const HOME_GALLERY_SECTION = {
  eyebrow: "04 / GALLERY",
  headline: "A glimpse of Diamond.",
  supporting: "Food, settings and moments from the celebrations we bring together.",
  ctaLabel: "Explore the gallery",
} as const;

/**
 * Twelve strongest genuine Diamond Hospitality photographs arranged across
 * two calm opposing horizontal moving ribbons (6 per row).
 */
export const HOME_GALLERY_SHOTS: readonly HomeGalleryShot[] = [
  {
    index: "01",
    category: "Signature Buffets",
    image: DRIVE_PHOTOS.goldenBuffetArch,
    alt: "Twilight illuminated golden jali-arch catering buffet stretching across a grand celebration venue by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
  {
    index: "02",
    category: "Grand Banquets",
    image: DRIVE_PHOTOS.forestChandelierBuffet,
    alt: "Botanical forest chandelier banquet pavilion featuring geometric black-and-gold architectural buffet counters by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
  {
    index: "03",
    category: "Architectural Buffets",
    image: DRIVE_PHOTOS.royalGreenDiagonalSweep,
    alt: "Backlit royal-green fluted catering buffet crowned with a fresh floral arch and gleaming brass chafers under evening trees",
    objectPosition: "50% 48%",
  },
  {
    index: "04",
    category: "Live Food Experiences",
    image: DRIVE_PHOTOS.oliveGreenVintageTrolley,
    alt: "Floral-draped vintage emerald catering trolley and live garden buffet framed by fairy-lit twilight palms",
    objectPosition: "50% 48%",
  },
  {
    index: "05",
    category: "Woven Cane Pavilions",
    image: DRIVE_PHOTOS.canePavilionBrigade,
    alt: "Backlit woven-cane pagoda catering pavilion tended by uniformed turbaned Diamond Hospitality stewards",
    objectPosition: "50% 42%",
  },
  {
    index: "06",
    category: "Garden Buffets",
    image: DRIVE_PHOTOS.whiteWoodenTwilightBuffet,
    alt: "Warm amber-lit carved white wooden lattice buffet glowing beneath fairy-lit palms by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
  {
    index: "07",
    category: "Hospitality & Service",
    image: DRIVE_PHOTOS.rusticTeakPergola,
    alt: "Handcrafted teakwood A-frame pergola catering counters with floral beams and uniformed Diamond Hospitality hosts",
    objectPosition: "50% 44%",
  },
  {
    index: "08",
    category: "Culinary Brigade",
    image: DRIVE_PHOTOS.royalGreenChefBrigade,
    alt: "Uniformed Diamond Hospitality chef brigade in crisp white toques standing ready behind gleaming brass chafers",
    objectPosition: "50% 44%",
  },
  {
    index: "09",
    category: "Evening Tablescapes",
    image: DRIVE_PHOTOS.qawaliCandlelitTable,
    alt: "Candlelit outdoor celebration table laid with silver chargers, cobalt napkins, pierced brass lanterns and warm florals",
    objectPosition: "50% 52%",
  },
  {
    index: "10",
    category: "Weddings & Celebrations",
    image: DRIVE_PHOTOS.redRoseLongTable,
    alt: "Deep-crimson velvet evening wedding banquet pavilion styled with tall rose candelabras and candlelit dining tables",
    objectPosition: "50% 50%",
  },
  {
    index: "11",
    category: "Heritage Brass Service",
    image: DRIVE_PHOTOS.signatureBuffetBrassChafers,
    alt: "Opulent night-lit brass-lattice catering buffet with domed copper chafers beneath evening palms",
    objectPosition: "50% 48%",
  },
  {
    index: "12",
    category: "Artisan Mithai",
    image: DRIVE_PHOTOS.sweetAffair2025Boxes,
    alt: "Handcrafted Diamond Sweet Affair embossed celebration mithai gift boxes prepared for weddings and festive gifting",
    objectPosition: "50% 50%",
  },
];

export const HOME_EVENTS_SECTION = {
  eyebrow: "05 / EVENTS",
  headline: "Bringing every kind of celebration to life",
  supporting:
    "Weddings, corporate gatherings, private celebrations, community events and large-scale productions. Each calls for a different approach, pace and attention to detail.",
  ctaLabel: "Plan your event",
} as const;

export const HOME_OFFERINGS_SECTION = {
  eyebrow: "06 / Signature offerings",
  headline: "More than what is on the plate.",
} as const;

export const HOME_SIGNATURE_OFFERINGS: readonly HomeOffering[] = [
  {
    number: "01",
    title: "Catering",
    body: "Food and service shaped around the occasion, from the first menu conversation to the final plate.",
    image: DRIVE_PHOTOS.signatureBuffetBrassSpotlight,
    alt: "Luxury ballroom catering buffet framed by geometric brass arches, gleaming copper chafers and warm spotlights by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
  {
    number: "02",
    title: "Venue Booking",
    body: "A considered selection of venue settings to help connect an occasion with the right space, atmosphere and scale.",
    image: "/images/venues/empanelled/samarambh-01.webp",
    alt: "Grand Lawn at Samarambh Lawn and Banquets illuminated at twilight with arched pavilion and fountain",
    objectPosition: "50% 48%",
  },
  {
    number: "03",
    title: "Tie-ups with 5-Star Hotels",
    body: "Catering across selected luxury hotel settings, bringing Diamond's food and service into established hospitality environments.",
    image: "/images/venues/five-star/sahara-star-atrium.webp",
    alt: "Hotel Sahara Star Mumbai tropical glass-domed lagoon atrium prepared for a grand celebration",
    objectPosition: "50% 48%",
  },
  {
    number: "04",
    title: "Artisan Mithai",
    body: "Traditional Indian sweets and handcrafted mithai made to bring a special finish to celebrations, festivities and thoughtful gifting.",
    image: DRIVE_PHOTOS.sweetAffair2025Boxes,
    alt: "Handcrafted Diamond Sweet Affair embossed celebration mithai gift boxes prepared for weddings and festive gifting",
    objectPosition: "50% 50%",
  },
  {
    number: "05",
    title: "Tailored Menu",
    body: "Menus shaped around the occasion, guest preferences and the experience the host wants to create.",
    image: DRIVE_PHOTOS.foodIndianNaanCurry,
    alt: "Curated Indian vegetarian spread with blistered garlic naan, terracotta bowls of signature curries and fresh accompaniments by Diamond Hospitality",
    objectPosition: "50% 50%",
  },
  {
    number: "06",
    title: "Destination",
    body: "Hospitality and catering for gatherings beyond the city, with food, preparation and service considered around the destination.",
    image: DRIVE_PHOTOS.qawaliGoldenCanopy,
    alt: "Open-air twilight destination courtyard celebration illuminated beneath a golden starburst canopy with candlelit lounges and palms by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
];

export const HOME_VENUES_SECTION = {
  eyebrow: "07 / VENUES",
  headline: "Places Diamond has worked.",
  copy: "A selection of venues and event spaces across Mumbai and beyond.",
  ctaLabel: "Explore venues & destinations",
} as const;

export const HOME_VENUE_LOGOS: readonly HomeVenueLogo[] = [
  {
    id: "asian-banquets",
    name: "Asian Banquets",
    logo: "/images/venues/logos/asian-banquets.png",
    invertOnLight: true,
    heightClass: "h-[52px]",
  },
  {
    id: "adara-banquets",
    name: "Adara Banquets, The Thane Club",
    logo: "/images/venues/logos/the-thane-club.png",
    sublabel: "ADARA BANQUETS",
    heightClass: "h-[34px]",
  },
  {
    id: "samarambh-lawn",
    name: "Samarambh Lawn and Banquets",
    logo: "/images/venues/logos/samarambh.svg",
    heightClass: "h-[54px]",
  },
  {
    id: "welcome-lawns",
    name: "Welcome Lawns & Banquet",
    logo: "/images/venues/logos/welcome-lawns.webp",
    heightClass: "h-[54px]",
    framedBadge: true,
  },
  {
    id: "westin-powai",
    name: "The Westin Mumbai Powai Lake",
    logo: "/images/venues/logos/westin.svg",
    heightClass: "h-[40px]",
  },
  {
    id: "hotel-sahara-star",
    name: "Hotel Sahara Star",
    logo: "/images/venues/logos/sahara-star.svg",
    heightClass: "h-[42px]",
  },
  {
    id: "jw-marriott-mumbai",
    name: "JW Marriott Mumbai",
    logo: "/images/venues/logos/jw-marriott.svg",
    heightClass: "h-[44px]",
  },
  {
    id: "nesco-bec",
    name: "Bombay Exhibition Centre, NESCO",
    logo: "/images/venues/logos/nesco.png",
    heightClass: "h-[34px]",
  },
  {
    id: "nsci-worli",
    name: "NSCI, Worli",
    logo: "/images/venues/logos/nsci.png",
    heightClass: "h-[52px]",
  },
  {
    id: "rwitc",
    name: "Royal Western India Turf Club",
  },
  {
    id: "parsi-gymkhana",
    name: "Parsi Gymkhana",
    logo: "/images/venues/logos/parsi-gymkhana.png",
    heightClass: "h-[52px]",
  },
  {
    id: "andheri-sports-complex",
    name: "Andheri Sports Complex",
  },
  {
    id: "aamby-valley-city",
    name: "Aamby Valley City",
    logo: "/images/venues/logos/aamby-valley.svg",
    heightClass: "h-[54px]",
  },
];

export const HOME_FINAL_CTA = {
  eyebrow: "08 / Let's plan your occasion",
  headlineLines: ["What are you bringing", "people together for?"],
  copy: "A wedding, a corporate gathering, a family celebration or an occasion still taking shape. Tell us a little about what you have in mind. We'll start with the food, the setting and the details that matter.",
  ctaLabel: "Plan your event",
} as const;
