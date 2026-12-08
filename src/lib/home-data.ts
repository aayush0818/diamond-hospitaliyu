import { DRIVE_PHOTOS } from "./drive-highlights";

export interface HomeGalleryShot {
  index: string;
  category: string;
  image: string;
  alt: string;
  objectPosition: string;
  orientation: "landscape" | "portrait";
  row: 1 | 2;
}

export interface HomeOffering {
  number: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export interface HomeVenueCategory {
  id: "empanelled" | "hotels" | "beyond";
  number: string;
  label: string;
  heading: string;
  description: string;
  image: string;
  alt: string;
  objectPosition: string;
  locations: readonly string[];
  footnote?: string;
}

export const HOME_GALLERY_SECTION = {
  eyebrow: "04 / A glimpse of Diamond",
  headline: "A closer look at what comes together.",
  paragraphs: [
    "From the first details of a setting to the food, people and moments around the table, every occasion has something worth remembering.",
    "The Gallery is where visitors get a visual sense of Diamond's work across celebrations, cuisines, large gatherings and hospitality experiences.",
  ],
  ctaPrompt: "A little more to explore",
  ctaLabel: "Explore the gallery",
} as const;

/**
 * 14 visually curated official Google Drive photographs arranged across two
 * opposing editorial motion ribbons (Row 1: settings, decor, tablescapes &
 * live service; Row 2: studio culinary craft, architectural buffets & mithai).
 */
export const HOME_GALLERY_SHOTS: readonly HomeGalleryShot[] = [
  // ROW 1 — Celebrations, Decor, Tablescapes & Live Architecture (drifting left)
  {
    index: "01",
    category: "Weddings & Celebrations",
    image: DRIVE_PHOTOS.redRoseCandelabraBanquet,
    alt: "Deep-crimson velvet evening wedding banquet pavilion styled with tall silver rose candelabras and candlelit round dining tables",
    objectPosition: "50% 50%",
    orientation: "landscape",
    row: 1,
  },
  {
    index: "02",
    category: "Evening Tablescapes",
    image: DRIVE_PHOTOS.qawaliCandlelitTable,
    alt: "Candlelit outdoor celebration table laid with silver chargers, cobalt napkins, pierced brass lanterns and warm florals",
    objectPosition: "50% 52%",
    orientation: "landscape",
    row: 1,
  },
  {
    index: "03",
    category: "Live Counter Architecture",
    image: DRIVE_PHOTOS.oliveGreenTrolley,
    alt: "Bespoke olive-green outdoor buffet trolley and architectural catering line framed by twilight palms and botanicals",
    objectPosition: "50% 48%",
    orientation: "landscape",
    row: 1,
  },
  {
    index: "04",
    category: "Grand Receptions",
    image: DRIVE_PHOTOS.dubaiBallroomChandeliers,
    alt: "Grand indoor wedding reception ballroom with sweeping crimson ceiling drapes, glowing chandeliers and polished celebration floor",
    objectPosition: "50% 50%",
    orientation: "landscape",
    row: 1,
  },
  {
    index: "05",
    category: "Hospitality & Service",
    image: DRIVE_PHOTOS.rusticWoodenHosts,
    alt: "Uniformed Diamond Hospitality hosts tending an architectural timber-and-brass buffet station beneath floral installations",
    objectPosition: "50% 38%",
    orientation: "landscape",
    row: 1,
  },
  {
    index: "06",
    category: "Botanical Dining",
    image: DRIVE_PHOTOS.forestCanopyChandeliers,
    alt: "Crystal chandeliers suspended through a lush botanical canopy above an expansive evening dining hall and uniformed staff",
    objectPosition: "50% 48%",
    orientation: "landscape",
    row: 1,
  },
  {
    index: "07",
    category: "Daytime Celebrations",
    image: DRIVE_PHOTOS.greenFlowerPavilion,
    alt: "Sunlit pistachio-and-white draped garden wedding pavilion with cascading hanging floral chandeliers and dressed round tables",
    objectPosition: "50% 50%",
    orientation: "landscape",
    row: 1,
  },

  // ROW 2 — Studio Culinary Craft, Buffet Design & Sweet Affair (drifting right)
  {
    index: "08",
    category: "Indian Classics",
    image: DRIVE_PHOTOS.foodIndianNaanCurry,
    alt: "Slow-simmered Indian vegetarian curries plated alongside blistered garlic naan in sunlit editorial presentation",
    objectPosition: "50% 50%",
    orientation: "portrait",
    row: 2,
  },
  {
    index: "09",
    category: "Twilight Buffets",
    image: DRIVE_PHOTOS.whiteWoodenTwilightBuffet,
    alt: "Carved ivory-and-terracotta outdoor garden buffet pavilion glowing beneath banyan trees and arched floral frames",
    objectPosition: "50% 48%",
    orientation: "landscape",
    row: 2,
  },
  {
    index: "10",
    category: "Asian & Global",
    image: DRIVE_PHOTOS.foodBangkokBlueRice,
    alt: "Butterfly-pea blue jasmine rice paired with vibrant golden Thai curry and garnishes from Diamond's Asian kitchens",
    objectPosition: "50% 50%",
    orientation: "portrait",
    row: 2,
  },
  {
    index: "11",
    category: "Signature Setups",
    image: DRIVE_PHOTOS.canePavilionCounter,
    alt: "Warm woven-cane and teak architectural live-cooking pavilion illuminated beneath evening fairy lights",
    objectPosition: "50% 50%",
    orientation: "landscape",
    row: 2,
  },
  {
    index: "12",
    category: "Plated Desserts",
    image: DRIVE_PHOTOS.foodPlatedChocolateCylinder,
    alt: "Sculpted fine-dining dark chocolate cylinder dessert plated on porcelain with clean minimalist garnishes",
    objectPosition: "50% 50%",
    orientation: "portrait",
    row: 2,
  },
  {
    index: "13",
    category: "Destination Lounges",
    image: DRIVE_PHOTOS.qawaliCourtyardCabana,
    alt: "Parted golden chiffon courtyard cabana lounge styled with brass lanterns and low diwan seating at twilight",
    objectPosition: "50% 50%",
    orientation: "landscape",
    row: 2,
  },
  {
    index: "14",
    category: "Diamond Sweet Affair",
    image: DRIVE_PHOTOS.sweetAffair2025Boxes,
    alt: "Embossed blush and royal-blue Diamond Sweet Affair festive mithai gift hampers crafted for celebrations",
    objectPosition: "50% 50%",
    orientation: "portrait",
    row: 2,
  },
];

export const HOME_OFFERINGS_SECTION = {
  eyebrow: "06 / Signature offerings",
  headline: "More than what is on the plate.",
} as const;

export const HOME_SIGNATURE_OFFERINGS: readonly HomeOffering[] = [
  {
    number: "01",
    title: "Catering",
    body: "Food and service shaped around the occasion, from the first menu conversation to the final plate.",
    image: DRIVE_PHOTOS.rusticWoodenCounterWide,
    alt: "Diamond Hospitality culinary and hospitality team tending an illuminated handcrafted timber-and-brass evening buffet counter",
    objectPosition: "50% 42%",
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
    image: DRIVE_PHOTOS.royalGreenFloralArch,
    alt: "Emerald-and-gold architectural buffet counter crowned by a fresh floral arch and brass chafing vessels",
    objectPosition: "50% 50%",
  },
  {
    number: "06",
    title: "Destination",
    body: "Hospitality and catering for gatherings beyond the city, with food, preparation and service considered around the destination.",
    image: DRIVE_PHOTOS.qawaliGoldenCanopy,
    alt: "Open-air evening destination celebration beneath a radial pleated gold satin canopy framed by twilight palms",
    objectPosition: "50% 50%",
  },
];

export const HOME_VENUES_SECTION = {
  eyebrow: "07 / Venues & destinations",
  headline: "The places where it all comes together.",
  copy: "The setting shapes the way an occasion unfolds. From empanelled banquet venues in Mumbai and Thane to selected five-star hotels, event spaces and destinations beyond the city, Diamond works across a range of settings to bring the food and the occasion together.",
  citiesEyebrow: "Selected event cities",
  ctaPrompt: "Explore the full venue portfolio",
  ctaLabel: "Venues & destinations",
} as const;

export const HOME_VENUE_CATEGORIES: readonly HomeVenueCategory[] = [
  {
    id: "empanelled",
    number: "01",
    label: "01 / Empanelled venues",
    heading: "Spaces to make your own.",
    description:
      "Four empanelled venue partners offer different settings for occasions across Mumbai and Thane, from banquet halls to open lawns.",
    image: "/images/venues/empanelled/asian-01.webp",
    alt: "Asian Banquets indoor ballroom prepared with warm seating and floral stage in Bhandup West, Mumbai",
    objectPosition: "50% 48%",
    locations: [
      "Asian Banquets, Bhandup West",
      "Adara Banquets, The Thane Club, Thane",
      "Samarambh Lawn and Banquets, Ovala",
      "Welcome Lawns & Banquet, Owala",
    ],
  },
  {
    id: "hotels",
    number: "02",
    label: "02 / Selected hotel venues",
    heading: "A different setting for grand occasions.",
    description:
      "Diamond's catering experience also extends to selected five-star hotel settings in Mumbai, bringing its food and service to established luxury hospitality environments.",
    image: "/images/venues/five-star/sahara-star-atrium.webp",
    alt: "Hotel Sahara Star Mumbai glass-domed lagoon atrium dressed for an evening wedding celebration",
    objectPosition: "50% 48%",
    locations: ["The Westin Mumbai Powai Lake", "Hotel Sahara Star", "JW Marriott Mumbai"],
  },
  {
    id: "beyond",
    number: "03",
    label: "03 / Beyond the city",
    heading: "More places. More possibilities.",
    description:
      "From exhibition grounds and clubs to resort settings and destination occasions, Diamond's work extends beyond conventional banquet spaces.",
    image: DRIVE_PHOTOS.qawaliCourtyardCabana,
    alt: "Open-air evening destination lounge pavilion and golden chiffon courtyard cabanas prepared by Diamond Hospitality",
    objectPosition: "50% 50%",
    locations: [
      "Bombay Exhibition Centre, NESCO",
      "NSCI, Worli",
      "Royal Western India Turf Club, Mahalaxmi",
      "Parsi Gymkhana",
      "Andheri Sports Complex",
      "Aamby Valley City, Lonavala",
      "Suraj Water Park",
      "Shangrila Resort",
      "Aayush Resort",
    ],
    footnote: "Selected previous event locations & destination settings",
  },
];

export const HOME_EVENT_CITIES: readonly string[] = [
  "Delhi",
  "Jaipur",
  "Jodhpur",
  "Udaipur",
  "Indore",
  "Mumbai",
  "Bengaluru",
];

export const HOME_FINAL_CTA = {
  eyebrow: "08 / Let's plan your occasion",
  headlineLines: ["What are you bringing", "people together for?"],
  copy: "A wedding, a corporate gathering, a family celebration or an occasion still taking shape. Tell us a little about what you have in mind. We'll start with the food, the setting and the details that matter.",
  ctaLabel: "Plan your event",
} as const;
