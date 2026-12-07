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

export const HOME_GALLERY_SHOTS: readonly HomeGalleryShot[] = [
  {
    index: "01",
    category: "Weddings & Celebrations",
    image: "/images/diamond/official/thematic-events/chandelier-pavilion-dining.webp",
    alt: "Warmly illuminated outdoor wedding dining pavilion with draped ceilings, crystal chandeliers and dressed celebration tables",
    objectPosition: "50% 52%",
  },
  {
    index: "02",
    category: "Live Food Experiences",
    image: "/images/diamond/official/events/white-gold-lawn-banquet-chefs.webp",
    alt: "Uniformed Diamond Hospitality chefs preparing live food stations behind an evening white-and-gold lawn banquet",
    objectPosition: "50% 42%",
  },
  {
    index: "03",
    category: "Food & Culinary Craft",
    image: "/images/diamond/official/food/dal-makhani.webp",
    alt: "Slow-simmered Dal Makhani finished with cream and fresh coriander in a carved wooden bowl on golden linen",
    objectPosition: "50% 50%",
  },
  {
    index: "04",
    category: "Large Gatherings",
    image: "/images/diamond/official/events/grand-twilight-banquet-pavilion-buffet.webp",
    alt: "Monumental twilight banquet pavilion arranged for a large-scale gathering with extensive dining tables and staffed buffet service",
    objectPosition: "50% 58%",
  },
  {
    index: "05",
    category: "Venues & Destinations",
    image: "/images/diamond/official/thematic-events/golden-cabana-courtyard-lounge.webp",
    alt: "Draped golden courtyard cabana lounge styled with brass lanterns and seating for a destination occasion",
    objectPosition: "50% 55%",
  },
  {
    index: "06",
    category: "People & Hospitality",
    image: "/images/diamond/official/events/small-gathering-chef-team.webp",
    alt: "Three uniformed Diamond Hospitality chefs standing ready behind a curated Delhi-6 live hospitality counter",
    objectPosition: "50% 32%",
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
    image: "/images/diamond/official/events/crimson-pavilion-chefs-wide.webp",
    alt: "Diamond Hospitality chefs and service captains tending an evening crimson draped banquet pavilion",
    objectPosition: "50% 52%",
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
    image: "/images/diamond/official/gifting/victorian-rose-mithai-hampers.webp",
    alt: "Handcrafted Diamond Sweets mithai hampers styled with roses for celebrations and festive gifting",
    objectPosition: "50% 50%",
  },
  {
    number: "05",
    title: "Tailored Menu",
    body: "Menus shaped around the occasion, guest preferences and the experience the host wants to create.",
    image: "/images/diamond/official/food/golden-garden-salad-buffet.webp",
    alt: "Tailored garden salad and culinary buffet arranged on golden draped tables beneath warm evening lights",
    objectPosition: "50% 54%",
  },
  {
    number: "06",
    title: "Destination",
    body: "Hospitality and catering for gatherings beyond the city, with food, preparation and service considered around the destination.",
    image: "/images/diamond/official/thematic-events/sangeet-outdoor-stage-lounge.webp",
    alt: "Open-air evening destination lounge and draped celebration stage set across manicured lawns",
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
    locations: [
      "The Westin Mumbai Powai Lake",
      "Hotel Sahara Star",
      "JW Marriott Mumbai",
    ],
  },
  {
    id: "beyond",
    number: "03",
    label: "03 / Beyond the city",
    heading: "More places. More possibilities.",
    description:
      "From exhibition grounds and clubs to resort settings and destination occasions, Diamond's work extends beyond conventional banquet spaces.",
    image: "/images/diamond/official/thematic-events/sangeet-outdoor-stage-lounge.webp",
    alt: "Open-air evening celebration pavilion and landscaped lounge prepared by Diamond Hospitality",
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
