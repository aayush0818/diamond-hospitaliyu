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
    image: "/images/diamond/official/food/indian-classics-paneer-feast.webp",
    alt: "Rich crimson paneer makhani topped with fresh paneer triangles, slow-simmered dal and blistered garlic naan in copper-toned bowls by Diamond Hospitality",
    objectPosition: "50% 54%",
  },
  {
    number: "02",
    name: "European",
    description:
      "Artisan wood-fired pizzas, baked pastas and refined continental plates shaped by seasonal European kitchens.",
    image: "/images/diamond/official/food/artisan-verdura-pizza.webp",
    alt: "Hand-stretched wood-fired Verdura artisan vegetarian pizza served on a rustic wooden paddle beside the Diamond Hospitality menu card",
    objectPosition: "50% 52%",
  },
  {
    number: "03",
    name: "Oriental",
    description:
      "Steamed dim sum baskets, crisp aromatics, wok-tossed noodles and layered Asian flavours balanced with clarity and restraint.",
    image: "/images/diamond/official/food/oriental-wok-noodles.webp",
    alt: "Glossy wok-tossed Oriental noodles with crisp seasonal vegetables, chilli oil and soy dips by Diamond Hospitality",
    objectPosition: "50% 56%",
  },
  {
    number: "04",
    name: "American",
    description:
      "Bold comfort-food favourites, char-grilled wraps, golden starters and hearty contemporary plates crafted for lively evening service.",
    image: "/images/diamond/official/food/artisan-starters-croquettes.webp",
    alt: "Golden hand-rolled savoury croquettes and crisp filled cones served with mint chutney beside a Diamond Hospitality card",
    objectPosition: "50% 52%",
  },
  {
    number: "05",
    name: "Mediterranean",
    description:
      "Crisp herb falafel, warm flatbreads, bright olive oil, fresh herbs and generous mezze tables built around shared abundance.",
    image: "/images/diamond/official/food/mediterranean-fusion-bowl.webp",
    alt: "Plated Mediterranean grain and crisp sharing bowl surrounded by fresh herb dips and accompaniments by Diamond Hospitality",
    objectPosition: "50% 54%",
  },
  {
    number: "06",
    name: "Molecular Gastronomy",
    description:
      "Playful technique, layered textures and unexpected plated vessels that give familiar ingredients a contemporary expression.",
    image: "/images/diamond/official/food/diamond-chaat-cones.webp",
    alt: "Architectural spiral tasting stand presenting crisp savoury cones in banana leaf beside the Diamond Hospitality card",
    objectPosition: "50% 48%",
  },
  {
    number: "07",
    name: "Modern Indian",
    description:
      "Recognisable regional Indian flavours reimagined with refined plating, bright contemporary finishes and thoughtful balance.",
    image: "/images/diamond/official/food/modern-indian-plated-curry.webp",
    alt: "Contemporary Modern Indian plated dish with saffron-mustard drizzle and fresh herbs on stoneware by Diamond Hospitality",
    objectPosition: "50% 56%",
  },
  {
    number: "08",
    name: "Chaat Bazaar",
    description:
      "Sweet, tangy, crisp and spiced — freshly assembled pani puri, classic dahi vada and nostalgic live street bazaar counters.",
    image: "/images/diamond/official/food/live-chaat-platter.webp",
    alt: "Crisp papdi and dahi chaat garnished with ruby pomegranate seeds, golden sev and fresh chutneys by Diamond Hospitality",
    objectPosition: "50% 54%",
  },
  {
    number: "09",
    name: "Jain & Satvik",
    description:
      "Pure vegetarian dishes prepared with strict care for Jain and Satvik culinary traditions, without compromising depth of flavour.",
    image: "/images/diamond/official/food/jain-satvik-indian-spread.webp",
    alt: "Pure Jain and Satvik multi-bowl vegetarian Indian spread of emerald palak, seasonal vegetables and spiced curries by Diamond Hospitality",
    objectPosition: "50% 54%",
  },
  {
    number: "10",
    name: "Desserts and more",
    description:
      "Handcrafted mithai, warm Indian classics, plated patisserie and indulgent finales that linger well past the last course.",
    image: "/images/diamond/official/food/royal-rasmalai-mithai.webp",
    alt: "Creamy saffron-and-almond rasmalai served in contemporary matte-black ceramic bowls beside the Diamond Hospitality card",
    objectPosition: "50% 52%",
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
    image: DRIVE_PHOTOS.royalGreekKeyTurbanedBuffet,
    alt: "Black-and-gold Greek-key royal buffet tended by turbaned Diamond Hospitality stewards in ceremonial blazers",
    objectPosition: "50% 42%",
  },
  {
    index: "02",
    category: "Grand Banquets",
    image: DRIVE_PHOTOS.forestGrandChandelierBanquet,
    alt: "Grand botanical forest chandelier banquet hall with manicured emerald lawn floor and gold-dressed round tables by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
  {
    index: "03",
    category: "Architectural Marquees",
    image: DRIVE_PHOTOS.tablescapeMarqueeGrand,
    alt: "Grand white-draped chandelier marquee pavilion with towering floral arches and sweeping banquet buffet by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
  {
    index: "04",
    category: "Live Food Experiences",
    image: DRIVE_PHOTOS.oliveGreenTrolley,
    alt: "Emerald-olive vintage catering trolley and live garden buffet framed by fairy-lit evening palms by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
  {
    index: "05",
    category: "Ballroom Craft",
    image: DRIVE_PHOTOS.fairyLitBallroomVillage,
    alt: "Fairy-lit architectural timber buffet glowing inside a luxury hotel ballroom by Diamond Hospitality",
    objectPosition: "50% 46%",
  },
  {
    index: "06",
    category: "Destination Lawns",
    image: DRIVE_PHOTOS.mountainValleyLawnBuffet,
    alt: "Sweeping hillside destination lawn buffet framed by misty green mountains by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
  {
    index: "07",
    category: "Botanical Pavilions",
    image: DRIVE_PHOTOS.floralPergolaChevronBuffet,
    alt: "White floral pergola catering buffet with hanging crystal chandeliers over a graphic chevron floor by Diamond Hospitality",
    objectPosition: "50% 46%",
  },
  {
    index: "08",
    category: "Culinary Brigade",
    image: DRIVE_PHOTOS.royalGreenChefBrigade,
    alt: "Uniformed Diamond Hospitality chef brigade in crisp white toques standing ready behind gleaming golden chafers",
    objectPosition: "50% 44%",
  },
  {
    index: "09",
    category: "Royal Heritage",
    image: DRIVE_PHOTOS.royalHeritageCarvedBuffet,
    alt: "Ornate carved heritage buffet styled with jewel-toned drapery, floral urns and illuminated arched niches by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
  {
    index: "10",
    category: "Copper & Brass Service",
    image: DRIVE_PHOTOS.tablescapeCopperUrns,
    alt: "Carved ivory buffet lined with hammered copper urns and gleaming brass vessels by Diamond Hospitality",
    objectPosition: "50% 50%",
  },
  {
    index: "11",
    category: "Glasshouse Dining",
    image: DRIVE_PHOTOS.glasshouseFloralBuffet,
    alt: "Marble-and-botanical glasshouse pavilion buffet crowned with cascading white florals by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
  {
    index: "12",
    category: "Artisan Displays",
    image: "/assets/aistudio/image_5541a2df.png",
    alt: "White-and-gold botanical urn and brass candelabra dessert buffet prepared by Diamond Hospitality",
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
    image: "/assets/aistudio/image_b12e85a5.png",
    alt: "Outdoor emerald marquee garden catering buffet line with Indian Breads station, floral arches and warm evening string lights by Diamond Hospitality",
    objectPosition: "42% 62%",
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
    image: "/assets/aistudio/image_26118d5d.png",
    alt: "Chef-crafted signature pasta finished with herbs and citrus wedges presented in a sculpted teal ceramic vessel atop hammered brass by Diamond Hospitality",
    objectPosition: "50% 46%",
  },
  {
    number: "06",
    title: "Destination",
    body: "Hospitality and catering for gatherings beyond the city, with food, preparation and service considered around the destination.",
    image: "/images/events-editorial/destination-udaipur-palace.webp",
    alt: "Golden twilight reflection of Udaipur's illuminated City Palace glowing across Lake Pichola for destination hospitality by Diamond Hospitality",
    objectPosition: "45% 50%",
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
