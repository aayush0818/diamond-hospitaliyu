export interface VenueFact {
  label: string;
  value: string;
}

export interface VenueGalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export interface EmpanelledVenue {
  id: string;
  number: string;
  name: string;
  parentVenue?: string;
  locationLabel: string;
  address: string;
  description: string;
  facts: VenueFact[];
  factsFootnote: string;
  websiteUrl: string;
  mapsUrl: string;
  gallery: VenueGalleryPhoto[];
}

export type PartnershipIconKey =
  "compass" | "handshake" | "shield-check" | "layout-grid" | "sparkles";

export interface PartnershipReason {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: PartnershipIconKey;
}

export type HotelMediaKey = "hotel-westin" | "hotel-sahara-star" | "hotel-jw-marriott";

export interface FiveStarHotelVenue {
  id: string;
  number: string;
  name: string;
  locationLabel: string;
  headline: string;
  formerNameNote?: string;
  description: string;
  highlights: string[];
  specNote: string;
  websiteUrl: string;
  mediaKey: HotelMediaKey;
}

export interface OtherEventLocation {
  name: string;
  area: string;
  websiteUrl?: string;
}

export interface OtherLocationGroup {
  id: string;
  number: string;
  title: string;
  description: string;
  venues: OtherEventLocation[];
}

export interface IndiaEventCity {
  id: string;
  number: string;
  name: string;
  displayLabel: string;
  state: string;
  lat: number;
  lon: number;
  note: string;
}

export const VENUES_HERO = {
  eyebrow: "DIAMOND / VENUES",
  headlineLines: ["The right place", "changes the occasion."],
  paragraphs: [
    "A banquet hall, a hotel ballroom, an open lawn or a setting beyond the city. Every venue brings a different character to a gathering.",
    "Explore Diamond's empanelled venues, selected hotel settings and event locations across Mumbai and beyond.",
  ],
  scrollLabel: "Explore venues",
} as const;

export const EMPANELLED_SECTION = {
  eyebrow: "01 / EMPANELLED VENUES",
  headline: "Four places to begin with.",
  paragraphs: [
    "These four empanelled venue partners across Mumbai and Thane are where planning with Diamond Hospitality starts most directly.",
    "Each offers a distinct architectural character — from modular indoor banquet halls to expansive evening lawns — paired with working familiarity that makes hosting calmer from the very first walkthrough.",
  ],
} as const;

export const EMPANELLED_VENUES: readonly EmpanelledVenue[] = [
  {
    id: "asian-banquets",
    number: "01",
    name: "Asian Banquets",
    locationLabel: "BHANDUP WEST / MUMBAI",
    address: "Filix Tower, LBS Marg, Bhandup West, Mumbai",
    description:
      "A spacious, modular banquet complex along LBS Marg built for weddings, receptions, sangeets and large family milestones. Its adaptable indoor floor plate lets gatherings expand cleanly across connected chandelier halls without losing visual cohesion.",
    facts: [
      { value: "20,000 sq. ft.", label: "Venue Area" },
      { value: "3 modular halls", label: "Hall Configuration" },
      { value: "100–1,200 guests", label: "Published Capacity" },
      { value: "Up to 300 cars", label: "Parking Availability" },
    ],
    factsFootnote:
      "Venue-published specifications. Final guest capacity varies by seating layout and stage plan.",
    websiteUrl: "https://asianbanquets.in/",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Asian+Banquets+Filix+Tower+Bhandup+Mumbai",
    gallery: [
      {
        id: "asian-01",
        src: "/images/venues/empanelled/asian-01.webp",
        alt: "Asian Banquets main chandelier ballroom arranged with round dining tables and an illuminated wedding stage",
        caption: "Main chandelier banquet hall arranged for dining and stage celebrations",
        objectPosition: "50% 48%",
      },
      {
        id: "asian-02",
        src: "/images/venues/empanelled/asian-02.webp",
        alt: "Indoor floral wedding mandap beneath the starlight chandelier ceiling at Asian Banquets",
        caption: "Indoor floral wedding mandap beneath the starlight chandelier ceiling",
        objectPosition: "50% 44%",
      },
      {
        id: "asian-03",
        src: "/images/venues/empanelled/asian-03.webp",
        alt: "Botanical chandelier arrival foyer and floral arch at Asian Banquets",
        caption: "Botanical chandelier arrival foyer and floral welcome arch",
        objectPosition: "50% 50%",
      },
      {
        id: "asian-04",
        src: "/images/venues/empanelled/asian-04.webp",
        alt: "White and botanical greenery floral arrival arch framing the entrance at Asian Banquets",
        caption: "White floral and botanical arrival arch framing the main entrance",
        objectPosition: "50% 42%",
      },
    ],
  },
  {
    id: "adara-banquets",
    number: "02",
    name: "Adara Banquets",
    parentVenue: "THE THANE CLUB",
    locationLabel: "TEEN HATH NAKA / THANE WEST",
    address: "Mohan Koppikar Road, Teen Hath Naka, Thane West",
    description:
      "Set inside The Thane Club at Teen Hath Naka, Adara Banquets pairs well-finished indoor celebration rooms with the poise of a private club address. A separate dining zone keeps ceremonies, formal meetings and meal service comfortably unhurried.",
    facts: [
      { value: "~8,500 sq. ft.", label: "Banquet Area" },
      { value: "4 banquet spaces", label: "Distinctive Rooms" },
      { value: "Separate food area", label: "Dedicated Dining" },
      { value: "Flexible setting", label: "Weddings & Corporate" },
    ],
    factsFootnote:
      "Guest capacity figures are confirmed directly with the venue according to event format and room selection.",
    websiteUrl: "https://thethaneclub.com/adara-banquet-lp/",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Adara+Banquets+The+Thane+Club+Thane",
    gallery: [
      {
        id: "adara-01",
        src: "/images/venues/empanelled/adara-01.png",
        alt: "Adara Banquets main indoor hall at The Thane Club styled with warm lighting and ceremony seating",
        caption: "Main Adara banquet hall at The Thane Club prepared for a celebration",
        objectPosition: "50% 42%",
      },
      {
        id: "adara-02",
        src: "/images/venues/empanelled/adara-02.png",
        alt: "Traditional marigold and peach drapery wedding mandap staged inside Adara Banquets",
        caption: "Traditional marigold and drapery wedding mandap setup",
        objectPosition: "50% 46%",
      },
      {
        id: "adara-03",
        src: "/images/venues/empanelled/adara-03.png",
        alt: "Circular floral arch backdrop and formal stage seating at Adara Banquets",
        caption: "Circular floral stage backdrop with ceremonial seating",
        objectPosition: "50% 48%",
      },
      {
        id: "adara-04",
        src: "/images/venues/empanelled/adara-04.png",
        alt: "Corporate U-shape conference and formal meeting setup at The Thane Club",
        caption: "Formal conference and corporate meeting configuration",
        objectPosition: "50% 45%",
      },
    ],
  },
  {
    id: "samarambh-lawn",
    number: "03",
    name: "Samarambh Lawn and Banquets",
    locationLabel: "OVALA / GHODBUNDER ROAD / THANE",
    address: "Ghodbunder Road, Ovala, Thane West",
    description:
      "An expansive multi-format venue on Ghodbunder Road bringing together two open lawns, two air-conditioned banquet halls and an intimate tented space. Ideal for multi-ceremony weddings where haldi, sangeet, pheras and reception each ask for a different setting.",
    facts: [
      { value: "Up to 1,300", label: "Grand Lawn" },
      { value: "Up to 800", label: "Royal Lawn" },
      { value: "Up to 500", label: "Banquet Hall 1" },
      { value: "Up to 300", label: "Banquet Hall 2" },
      { value: "Up to 100", label: "The Tent" },
    ],
    factsFootnote:
      "Space capacities are venue-published figures and remain subject to confirmation based on seating and decor.",
    websiteUrl: "https://www.samarambh.co.in/",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Samarambh+Lawn+and+Banquets+Ovala+Thane",
    gallery: [
      {
        id: "samarambh-01",
        src: "/images/venues/empanelled/samarambh-01.webp",
        alt: "Grand Lawn at Samarambh Lawn and Banquets illuminated at twilight with arched pavilion and fountain",
        caption: "Grand Lawn at twilight with illuminated arches and water feature",
        objectPosition: "50% 46%",
      },
      {
        id: "samarambh-02",
        src: "/images/venues/empanelled/samarambh-02.webp",
        alt: "Royal Lawn evening celebration with overhead fairy lights and stage at Samarambh",
        caption: "Royal Lawn evening setup beneath canopy fairy lights",
        objectPosition: "50% 48%",
      },
      {
        id: "samarambh-03",
        src: "/images/venues/empanelled/samarambh-03.webp",
        alt: "Banquet Hall 1 at Samarambh arranged with a circular floral mandap and indoor marble walls",
        caption: "Banquet Hall 1 prepared with a circular floral mandap",
        objectPosition: "50% 48%",
      },
      {
        id: "samarambh-04",
        src: "/images/venues/empanelled/samarambh-04.webp",
        alt: "Banquet Hall 2 spacious indoor hall with seating and natural light at Samarambh",
        caption: "Banquet Hall 2 spacious air-conditioned indoor celebration floor",
        objectPosition: "50% 50%",
      },
    ],
  },
  {
    id: "welcome-lawns",
    number: "04",
    name: "Welcome Lawns & Banquet",
    locationLabel: "OWALA / GHODBUNDER ROAD / THANE",
    address: "Survey No. 13/1, Ghodbunder Road, Owala, Thane West",
    description:
      "Situated along Ghodbunder Road in Owala, Welcome Lawns & Banquet pairs an open outdoor celebration lawn with an indoor chandelier banquet hall. It gives families the freedom of open-sky evening receptions alongside a comfortable indoor floor for daytime ceremonies.",
    facts: [
      { value: "Outdoor lawn", label: "Open-Air Setting" },
      { value: "Indoor banquet", label: "Air-Conditioned Hall" },
      { value: "Event facilities", label: "Weddings & Receptions" },
      { value: "Parking & valet", label: "Subject to Confirmation" },
    ],
    factsFootnote:
      "Guest capacities and parking or valet provisions are confirmed directly with the venue at booking.",
    websiteUrl: "https://www.welcomelawns.net/",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Welcome+Lawns+Banquet+Owala+Thane",
    gallery: [
      {
        id: "welcome-01",
        src: "/images/venues/empanelled/welcome-01.jpg",
        alt: "Welcome Lawns outdoor evening ground lit with celebration canopies and lights in Thane West",
        caption: "Open outdoor evening lawn illuminated for a wedding reception",
        objectPosition: "50% 46%",
      },
      {
        id: "welcome-02",
        src: "/images/venues/empanelled/welcome-02.jpg",
        alt: "Grand outdoor wedding stage framed by floral walls and hanging chandeliers at Welcome Lawns",
        caption: "Grand outdoor lawn stage framed with floral walls and wisteria lights",
        objectPosition: "50% 45%",
      },
      {
        id: "welcome-03",
        src: "/images/venues/empanelled/welcome-03.jpg",
        alt: "Indoor chandelier banquet hall with ceremonial seating rows at Welcome Lawns & Banquet",
        caption: "Indoor chandelier banquet hall arranged with ceremonial seating",
        objectPosition: "50% 48%",
      },
      {
        id: "welcome-04",
        src: "/images/venues/empanelled/welcome-04.jpg",
        alt: "Indoor wedding stage dressed with warm drapery and floral framing at Welcome Lawns & Banquet",
        caption: "Indoor celebration stage with warm golden drapery and floral framing",
        objectPosition: "50% 48%",
      },
    ],
  },
];

export const PARTNERSHIPS_SECTION = {
  eyebrow: "WHY VENUE PARTNERSHIPS MATTER",
  headline: "A good venue makes more than the setting easier.",
  copy: "When a hospitality team already knows how a property moves — its kitchen access, service corridors, power lines and guest arrival flow — the celebration runs with quieter confidence from the first site visit to the last plate cleared.",
} as const;

export const PARTNERSHIP_REASONS: readonly PartnershipReason[] = [
  {
    id: "clearer-start",
    number: "01",
    eyebrow: "A CLEARER START",
    title: "Shorter shortlisting",
    description:
      "Begin with spaces whose proportions, access routes and ceremony flow are already proven for your gathering size.",
    icon: "compass",
  },
  {
    id: "better-coordination",
    number: "02",
    eyebrow: "BETTER COORDINATION",
    title: "Aligned teams",
    description:
      "Established working rhythm between venue operations, decor teams and Diamond's service captains removes friction early.",
    icon: "handshake",
  },
  {
    id: "fewer-surprises",
    number: "03",
    eyebrow: "FEWER SURPRISES",
    title: "Known logistics",
    description:
      "Load-in timings, kitchen staging areas, electrical loads and guest parking flows are planned with no last-hour guesswork.",
    icon: "shield-check",
  },
  {
    id: "setup-that-fits",
    number: "04",
    eyebrow: "A SETUP THAT FITS",
    title: "Tailored floor plans",
    description:
      "Live counters, grazing tables and dining lines are mapped to the true geometry of the hall or lawn so service stays unhurried.",
    icon: "layout-grid",
  },
  {
    id: "connected-experience",
    number: "05",
    eyebrow: "A MORE CONNECTED EXPERIENCE",
    title: "Space and craft as one",
    description:
      "Architecture, hospitality pacing and culinary presentation read as a single composed occasion rather than separate vendors.",
    icon: "sparkles",
  },
];

export const HOTELS_SECTION = {
  eyebrow: "02 / SELECTED FIVE-STAR HOTELS",
  headline: "Hotel settings for grand occasions.",
  copy: "Alongside our empanelled venues, Diamond Hospitality's portfolio includes landmark five-star hotel venues in Mumbai. These are independent luxury hotels — not empanelled partners — chosen for grand ballrooms and formal hospitality scale.",
} as const;

export const FIVE_STAR_HOTELS: readonly FiveStarHotelVenue[] = [
  {
    id: "westin-mumbai-powai-lake",
    number: "01",
    name: "The Westin Mumbai Powai Lake",
    locationLabel: "POWAI / MUMBAI",
    headline: "A lakeside setting in the city.",
    formerNameNote: "FORMERLY LISTED AS HOTEL RENAISSANCE, POWAI",
    description:
      "Set along the banks of Powai Lake, this landmark luxury hotel combines pillarless ballroom scale with scenic lakeside terraces suited to multi-day weddings and large formal conventions.",
    highlights: [
      "12 event rooms",
      "41,241 sq. ft. total event space",
      "Largest space: up to 1,200 guests",
    ],
    specNote: "Hotel-published specifications.",
    websiteUrl: "https://www.marriott.com/en-us/hotels/bomww-the-westin-mumbai-powai-lake/events/",
    mediaKey: "hotel-westin",
  },
  {
    id: "hotel-sahara-star",
    number: "02",
    name: "Hotel Sahara Star",
    locationLabel: "VILE PARLE EAST / MUMBAI",
    headline: "An address with a character of its own.",
    description:
      "Instantly recognised for its tropical glass-domed lagoon atrium and expansive ballroom floor plate, Hotel Sahara Star anchors some of Mumbai's grandest evening receptions.",
    highlights: [
      "Flagship Sapphire Ballroom",
      "55,000 sq. ft. event floor plate",
      "Up to 2,500 guests",
    ],
    specNote: "Hotel-published specifications.",
    websiteUrl: "https://www.saharastar.com/meetings-and-weddings/",
    mediaKey: "hotel-sahara-star",
  },
  {
    id: "jw-marriott-mumbai",
    number: "03",
    name: "JW Marriott Mumbai",
    locationLabel: "MUMBAI",
    headline: "A familiar name in luxury hospitality.",
    description:
      "A benchmark address for luxury hospitality in Mumbai, offering stately ballroom proportions, poised arrival spaces and refined service standards for milestone celebrations.",
    highlights: [
      "Grand luxury ballroom settings",
      "Five-star event hospitality",
      "Property details confirmed on enquiry",
    ],
    specNote: "Specific Mumbai branch and ballroom specifications confirmed on enquiry.",
    websiteUrl: "https://www.marriott.com/en-us/brands/jw-marriott.mi",
    mediaKey: "hotel-jw-marriott",
  },
];

export const OTHER_LOCATIONS_SECTION = {
  eyebrow: "04 / OTHER EVENT LOCATIONS",
  headline: "Beyond the banquet hall.",
  paragraphs: [
    "Over decades of hospitality across Mumbai and Maharashtra, Diamond has catered at heritage gymkhanas, open municipal grounds, exhibition complexes and hillside retreats.",
    "The directory below reflects selected event locations from Diamond's previous venue portfolio. These are independent clubs, grounds and properties — not empanelled venue partners or Diamond-owned venues.",
  ],
} as const;

export const OTHER_LOCATION_GROUPS: readonly OtherLocationGroup[] = [
  {
    id: "clubs-social",
    number: "01",
    title: "Clubs & Social Institutions",
    description:
      "Heritage Mumbai gymkhanas, member clubs and coastal institutional lawns with generations of social history.",
    venues: [
      { name: "Royal Western India Turf Club", area: "Mahalaxmi" },
      { name: "NSCI", area: "Worli" },
      { name: "Parsi Gymkhana", area: "Marine Drive" },
      { name: "Islam Gymkhana", area: "Marine Drive" },
      { name: "Sailors' Home", area: "Colaba" },
    ],
  },
  {
    id: "grounds-institutional",
    number: "02",
    title: "Grounds & Institutional Spaces",
    description:
      "Open-air college and civic grounds across South Mumbai and the suburbs suited to bespoke marquee builds.",
    venues: [
      { name: "Grand Medical Ground", area: "Marine Drive" },
      { name: "Wilson College Ground", area: "Marine Drive" },
      { name: "Indian Medical Ground", area: "Mahalaxmi" },
      { name: "SNDT College", area: "Santacruz" },
      { name: "Somaiya Ground", area: "Ghatkopar" },
    ],
  },
  {
    id: "exhibition-sports",
    number: "03",
    title: "Exhibition, Sports & Event Venues",
    description:
      "High-capacity exhibition floors, sports complexes and neighbourhood grounds built for large-format gatherings.",
    venues: [
      {
        name: "Bombay Exhibition Centre, NESCO",
        area: "Goregaon",
        websiteUrl: "https://www.nesco.in/",
      },
      { name: "Hockey Ground", area: "Churchgate" },
      { name: "J.V.P.D. Ground", area: "Juhu" },
      { name: "Andheri Sports Complex", area: "Andheri" },
      { name: "Chitarkut Ground", area: "Andheri" },
      { name: "SRPF Ground", area: "Goregaon" },
      { name: "Railway Ground", area: "Parel" },
      { name: "Police Ground", area: "Ghatkopar" },
      { name: "Hockey Ground", area: "Ghatkopar" },
      { name: "Kalidas Ground", area: "Mulund" },
      { name: "Dutt Krida Ground", area: "Mulund" },
    ],
  },
  {
    id: "resorts-outdoor",
    number: "04",
    title: "Resorts & Outdoor Settings",
    description:
      "Out-of-city retreats, hillside estates and open resorts near Thane, Karjat and Lonavala for multi-day celebrations.",
    venues: [
      { name: "Suraj Water Park", area: "Thane" },
      { name: "Shangrila Resort", area: "Thane" },
      { name: "Aayush Resort", area: "Karjat" },
      {
        name: "Aamby Valley City",
        area: "Lonavala",
        websiteUrl: "https://www.aambyvalley.com/",
      },
    ],
  },
];

export const INDIA_SECTION = {
  eyebrow: "05 / DIAMOND ACROSS INDIA",
  headline: "Mumbai is home. The work travels.",
  copy: "While Mumbai and Thane anchor our daily operations, Diamond Hospitality regularly travels for destination weddings and milestone celebrations across the country. The seven cities below represent selected event destinations we serve — not permanent branch offices.",
} as const;

export const INDIA_EVENT_CITIES: readonly IndiaEventCity[] = [
  {
    id: "delhi",
    number: "01",
    name: "Delhi",
    displayLabel: "Delhi",
    state: "Delhi NCR",
    lat: 28.6139,
    lon: 77.209,
    note: "Destination weddings, diplomatic receptions and grand winter farm celebrations across NCR.",
  },
  {
    id: "jaipur",
    number: "02",
    name: "Jaipur",
    displayLabel: "Jaipur",
    state: "Rajasthan",
    lat: 26.9124,
    lon: 75.7873,
    note: "Palace courtyards, heritage havelis and multi-day destination wedding hospitality.",
  },
  {
    id: "jodhpur",
    number: "03",
    name: "Jodhpur",
    displayLabel: "Jodhpur",
    state: "Rajasthan",
    lat: 26.2389,
    lon: 73.0243,
    note: "Desert fort estates and intimate heritage celebrations beneath sandstone ramparts.",
  },
  {
    id: "udaipur",
    number: "04",
    name: "Udaipur",
    displayLabel: "Udaipur",
    state: "Rajasthan",
    lat: 24.5854,
    lon: 73.7125,
    note: "Lakeside palaces and multi-ceremony destination weddings across the Aravalli hills.",
  },
  {
    id: "indore",
    number: "05",
    name: "Indore",
    displayLabel: "Indore",
    state: "Madhya Pradesh",
    lat: 22.7196,
    lon: 75.8577,
    note: "Grand family weddings and large-scale regional hospitality celebrations in central India.",
  },
  {
    id: "mumbai",
    number: "06",
    name: "Mumbai",
    displayLabel: "Mumbai",
    state: "Home Base · Maharashtra",
    lat: 19.076,
    lon: 72.8777,
    note: "Diamond Hospitality's home base — spanning empanelled venues, five-star hotels and iconic grounds.",
  },
  {
    id: "bengaluru",
    number: "07",
    name: "Bengaluru",
    displayLabel: "Bengaluru (Bangalore)",
    state: "Karnataka",
    lat: 12.9716,
    lon: 77.5946,
    note: "Garden estates, luxury hotels and contemporary wedding celebrations in South India.",
  },
];

export const VENUES_FINAL_CTA = {
  eyebrow: "PLAN YOUR EVENT",
  headline: "Have a place in mind?",
  copy: "Whether you are considering one of our empanelled venues, a five-star hotel ballroom or a celebration anywhere in India, share your date and guest count to begin.",
  ctaLabel: "PLAN YOUR EVENT",
} as const;

/** Pure helper for cycling gallery lightbox index cleanly with wrap-around. */
export function stepLightboxIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (((currentIndex + delta) % total) + total) % total;
}

/** Pure helper returning total venues across the Other Selected Event Locations directory. */
export function countOtherLocations(): number {
  return OTHER_LOCATION_GROUPS.reduce((sum, group) => sum + group.venues.length, 0);
}

/** Pure helper building the venue enquiry search object for /contact prefill. */
export function buildVenueEnquirySearch(venueName: string): { occasion: string } {
  return { occasion: `Venue enquiry — ${venueName}` };
}
