import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import type { EventCategorySlug, EventImageKey } from "@/lib/events-data";

export interface EventMediaAsset {
  src: string;
  alt: string;
  caption?: string;
  categoryLabel?: string;
  objectPosition?: string;
  /** True when the asset is an illustrative editorial stand-in rather than a verified on-site Diamond event photo */
  illustrative?: boolean;
}

export const eventMedia: Record<EventImageKey, EventMediaAsset> = {
  "events-hero": {
    src: DRIVE_PHOTOS.redRoseGrandPavilion,
    alt: "Grand deep-crimson evening celebration pavilion styled by Diamond Hospitality with draped arches, floral installations and warm dining lights",
    caption: "Grand evening dining pavilion by Diamond Hospitality",
    categoryLabel: "Events",
    objectPosition: "object-center",
  },
  "wedding-main": {
    src: DRIVE_PHOTOS.dubaiBallroomChandeliers,
    alt: "Grand indoor wedding reception ballroom draped in crimson and antique gold with crystal chandeliers and floral stage by Diamond Hospitality",
    caption: "Wedding celebration hospitality",
    categoryLabel: "Weddings",
    objectPosition: "object-center",
  },
  "wedding-hall": {
    src: "/images/diamond/official/thematic-events/chandelier-pavilion-dining.webp",
    alt: "Grand Diamond Hospitality outdoor evening dining pavilion with gold-draped columns, crystal chandeliers and candlelit tables",
    caption: "Evening chandelier dining pavilion",
    categoryLabel: "Weddings",
    objectPosition: "object-center",
  },
  "wedding-table": {
    src: "/images/diamond/official/thematic-events/silk-route-evening-tablescape.webp",
    alt: "Candlelit evening dining tablescape by Diamond Hospitality with pierced brass lantern, cobalt napkins, silver chargers and saffron florals",
    caption: "Evening celebration tablescape",
    categoryLabel: "Weddings",
    objectPosition: "object-center",
  },
  "wedding-chaat": {
    src: "/images/diamond/official/food/live-chaat-platter.webp",
    alt: "Authentic Diamond Hospitality live Indian chaat platter layered with crisp papdi, sev, pomegranate and chutneys",
    caption: "Live chaat counter service",
    categoryLabel: "Live Stations",
    objectPosition: "object-center",
  },
  "wedding-dessert": {
    src: "/images/diamond/official/food/french-petite-plated-desserts.webp",
    alt: "Handcrafted petite plated desserts finished with edible petals and spun garnishes by Diamond Hospitality",
    caption: "Artisan plated dessert presentation",
    categoryLabel: "Presentation",
    objectPosition: "object-center",
  },
  "wedding-thali": {
    src: "/images/diamond/official/food/indian-classics-paneer-feast.webp",
    alt: "Traditional Indian vegetarian classics and paneer delicacies presented in brass serving bowls by Diamond Hospitality",
    caption: "Traditional Indian brass service",
    categoryLabel: "Indian Classics",
    objectPosition: "object-center",
  },
  "wedding-engagement-lounge": {
    src: "/images/diamond/official/weddings/engagement-lounge-canopy.webp",
    alt: "Vibrant saffron and magenta draped engagement celebration lounge canopy by Diamond Hospitality",
    caption: "Engagement celebration lounge",
    categoryLabel: "Engagement",
    objectPosition: "object-center",
  },
  "wedding-sangeet-stage": {
    src: "/images/diamond/official/thematic-events/sangeet-outdoor-stage-lounge.webp",
    alt: "Outdoor live music performance stage under a gold pleated satin canopy with lounge diwans and carved floral urns by Diamond Hospitality",
    caption: "Sangeet performance stage & lounge",
    categoryLabel: "Sangeet",
    objectPosition: "object-center",
  },
  "wedding-royal-stage": {
    src: "/images/diamond/official/weddings/wedding-crimson-stage-wide.webp",
    alt: "Crimson and antique-gold brocade draped Indian wedding reception stage with carved wooden sofa and floral canopy by Diamond Hospitality",
    caption: "Royal crimson wedding reception stage",
    categoryLabel: "Reception",
    objectPosition: "object-center",
  },
  "wedding-royal-stage-portrait": {
    src: "/images/diamond/official/weddings/wedding-crimson-stage-portrait.webp",
    alt: "Full-height vertical view of a royal crimson and gold brocade wedding stage canopy with hanging brass chandelier by Diamond Hospitality",
    caption: "Royal wedding stage & brass chandelier",
    categoryLabel: "Reception",
    objectPosition: "object-[50%_35%]",
  },
  "wedding-royal-buffet": {
    src: "/images/diamond/official/thematic-events/royal-india-banquet-buffet.webp",
    alt: "Grand Indian heritage banquet buffet by Diamond Hospitality with gleaming copper and silver domed chafing dishes under warm crimson light",
    caption: "Royal banquet buffet service",
    categoryLabel: "Banquet Buffet",
    objectPosition: "object-center",
  },
  "evening-crimson-candelabra": {
    src: "/images/diamond/official/thematic-events/victorian-crimson-candelabra-banquet.webp",
    alt: "Deep-crimson velvet draped evening banquet pavilion by Diamond Hospitality with tall silver candelabra, red roses and burgundy satin dining tables",
    caption: "Candlelit crimson evening banquet",
    categoryLabel: "Evening Dining",
    objectPosition: "object-center",
  },
  "grand-red-carpet-entry": {
    src: "/images/diamond/official/weddings/grand-red-carpet-arrival-tunnel.webp",
    alt: "Illuminated crimson red-carpet ceremonial entrance corridor lined with floral columns, crystal sconces and fairy lights by Diamond Hospitality",
    caption: "Grand ceremonial arrival corridor",
    categoryLabel: "Arrival",
    objectPosition: "object-center",
  },
  "sangeet-diwan-lounge": {
    src: "/images/diamond/official/thematic-events/sangeet-diwan-lounge-canopy.webp",
    alt: "Outdoor evening lounge diwans and glowing fretwork tables beneath a radial pleated gold canopy with live stage behind by Diamond Hospitality",
    caption: "Evening lounge & canopy seating",
    categoryLabel: "Lounge",
    objectPosition: "object-center",
  },
  "golden-cabana-lounge": {
    src: "/images/diamond/official/thematic-events/golden-cabana-courtyard-lounge.webp",
    alt: "Parted golden chiffon draped courtyard cabana lounge with carved coffee table, brass lantern and marigold florals by Diamond Hospitality",
    caption: "Private courtyard cabana lounge",
    categoryLabel: "Private Lounge",
    objectPosition: "object-center",
  },
  "gold-garden-banquet": {
    src: "/images/diamond/official/events/gold-lace-garden-banquet.webp",
    alt: "Evening outdoor garden banquet lawn by Diamond Hospitality with gold satin and lace chair covers, tall cream florals, fairy-lit trees and uniformed bartenders",
    caption: "Gold & ivory garden banquet lawn",
    categoryLabel: "Garden Dining",
    objectPosition: "object-center",
  },
  "asian-dimsum-counter": {
    src: "/images/diamond/official/food/asian-dimsum-sushi-lawn-counter.webp",
    alt: "Outdoor Asian live counter by Diamond Hospitality with twin silver tiered dim-sum steamers, vegetarian sushi platters and crystal stands beneath white drapes",
    caption: "Outdoor dim-sum & sushi live counter",
    categoryLabel: "Live Counter",
    objectPosition: "object-center",
  },
  "arabian-themed-entrance": {
    src: "/images/diamond/official/thematic-events/arabian-silk-route-tent-entrance.webp",
    alt: "Crimson-draped Arabian Silk Route themed tent entrance by Diamond Hospitality with overflowing floral chest, Persian carpet runner and lanterns",
    caption: "Themed Silk Route tent entrance",
    categoryLabel: "Thematic Decor",
    objectPosition: "object-center",
  },
  "poolside-lantern-detail": {
    src: "/images/diamond/official/thematic-events/poolside-rose-lantern-walkway.webp",
    alt: "Vertical evening ambience detail of glowing amber and turquoise glass bottle lanterns nestled in fresh crimson rose petals along a poolside walkway",
    caption: "Poolside lantern & rose-petal walkway",
    categoryLabel: "Ambience",
    objectPosition: "object-center",
  },
  "candlelit-citrus-table": {
    src: "/images/diamond/official/thematic-events/candlelit-citrus-lantern-table.webp",
    alt: "Intimate round evening dinner table by Diamond Hospitality dressed in taupe linen with pierced brass lantern, beaded amber candles, fresh citrus and crystal stemware",
    caption: "Intimate candlelit evening dinner table",
    categoryLabel: "Evening Dining",
    objectPosition: "object-center",
  },
  "poolside-orchid-table": {
    src: "/images/diamond/official/thematic-events/poolside-orchid-evening-table.webp",
    alt: "Vertical close-up of a glowing poolside evening table by Diamond Hospitality styled with saffron orchids, tangerine pyramids, turquoise votives and crystal glasses",
    caption: "Poolside orchid evening tablescape",
    categoryLabel: "Destination Dining",
    objectPosition: "object-center",
  },
  "diwan-lantern-table": {
    src: "/images/diamond/official/thematic-events/diwan-brass-lantern-table.webp",
    alt: "Carved octagonal wooden coffee table on a cream lawn diwan styled with an antique brass lantern, turquoise votives, pink grapes and rose petals by Diamond Hospitality",
    caption: "Carved brass lantern diwan detail",
    categoryLabel: "Lounge Detail",
    objectPosition: "object-center",
  },
  "candlelit-silk-closeup": {
    src: "/images/diamond/official/thematic-events/candlelit-silk-table-closeup.webp",
    alt: "Close-up of a formal square banquet table by Diamond Hospitality with silver chargers, slate-blue napkins in gold rings, amber hurricane candles and golden bokeh",
    caption: "Formal candlelit table composition",
    categoryLabel: "Presentation",
    objectPosition: "object-center",
  },
  "courtyard-cabana-lawn": {
    src: "/images/diamond/official/events/courtyard-cabana-lawn-lounge.webp",
    alt: "Expansive twilight courtyard lawn lounge by Diamond Hospitality with sheer white cabanas, cream diwans, glowing fretwork fire pits and illuminated resort backdrop",
    caption: "Grand courtyard cabana lounge",
    categoryLabel: "Destination Lounge",
    objectPosition: "object-center",
  },
  "victorian-dining-tables": {
    src: "/images/diamond/official/thematic-events/victorian-crimson-dining-tables.webp",
    alt: "Closer view of Victorian crimson velvet banquet pavilion by Diamond Hospitality showing burgundy round tables with silver chargers, white napkins and rose candelabra",
    caption: "Victorian crimson candelabra dining",
    categoryLabel: "Evening Dining",
    objectPosition: "object-center",
  },
  "victorian-candelabra-portrait": {
    src: "/images/diamond/official/thematic-events/victorian-rose-candelabra-portrait.webp",
    alt: "Vertical close-up of a tall silver candelabra overflowing with crimson roses and glowing votives on a burgundy velvet round table laid with silver chargers and crystal stemware",
    caption: "Crimson rose candelabra tablescape",
    categoryLabel: "Presentation",
    objectPosition: "object-center",
  },
  "crimson-pavilion-chefs": {
    src: "/images/diamond/official/events/crimson-pavilion-chefs-wide.webp",
    alt: "Wide twilight view of the deep-crimson velvet draped banquet pavilion with umbrella chandeliers, fire pits and uniformed Diamond Hospitality chefs tending the crimson buffet line",
    caption: "Crimson evening pavilion & chef buffet",
    categoryLabel: "Evening Service",
    objectPosition: "object-center",
  },
  "crimson-long-table": {
    src: "/images/diamond/official/thematic-events/crimson-long-banquet-table.webp",
    alt: "Candlelit long burgundy velvet banquet head table lined with tall crimson rose-sphere candelabras, silver chargers, white napkins accented with red roses and crystal stemware",
    caption: "Candlelit formal head banquet table",
    categoryLabel: "Formal Dining",
    objectPosition: "object-center",
  },
  "crimson-pavilion-portrait": {
    src: "/images/diamond/official/thematic-events/crimson-pavilion-chandeliers-portrait.webp",
    alt: "Vertical architectural view inside the deep-crimson velvet banquet pavilion with ornate brocade hanging lanterns, draped columns, candlelit dining tables and glowing fire pit",
    caption: "Crimson pavilion chandeliers & lounge",
    categoryLabel: "Evening Decor",
    objectPosition: "object-center",
  },
  "daytime-mandap-ceremony": {
    src: "/images/diamond/official/weddings/daytime-mandap-ceremony-pavilion.webp",
    alt: "Sunlit open-air daytime wedding ceremony pavilion on a manicured lawn under sheer white drapes, pistachio satin chairs with blush sashes, ceremonial floor seating and a floral wedding mandap",
    caption: "Daytime garden ceremony & mandap pavilion",
    categoryLabel: "Daytime Ceremony",
    objectPosition: "object-center",
  },
  "daytime-orchid-table": {
    src: "/images/diamond/official/events/daytime-pistachio-orchid-table.webp",
    alt: "Sunlit outdoor lawn round dining table dressed in pale pistachio-sage satin linen with hammered gold chargers, crisp white napkins tucked with fresh green cymbidium orchids and crystal stemware",
    caption: "Daytime pistachio & orchid garden table",
    categoryLabel: "Daytime Dining",
    objectPosition: "object-center",
  },
  "daytime-orchid-portrait": {
    src: "/images/diamond/official/events/daytime-orchid-chandelier-portrait.webp",
    alt: "Vertical sunlit view inside a white-and-pistachio draped garden dining pavilion with cascading cylindrical white orchid chandeliers above a gold-charger table and uniformed waitstaff at silver chafing dishes",
    caption: "Hanging orchid chandeliers & daytime service",
    categoryLabel: "Daytime Decor",
    objectPosition: "object-center",
  },
  "daytime-garden-pavilion": {
    src: "/images/diamond/official/events/daytime-garden-pavilion-buffet.webp",
    alt: "Wide sunlit view inside an airy pale-pistachio and white sheer draped garden dining pavilion with hanging orchid chandeliers, blush-sashed tables and a long silver chafing buffet tended by uniformed staff",
    caption: "Daytime orchid garden dining pavilion & buffet",
    categoryLabel: "Daytime Pavilion",
    objectPosition: "object-center",
  },
  "grand-ballroom-reception": {
    src: "/images/diamond/official/weddings/grand-ballroom-reception-floor.webp",
    alt: "Grand indoor hotel ballroom prepared for a wedding reception featuring the crimson and gold brocade stage, sweeping saffron ceiling drapes under brass chandeliers, polished dance floor and banquet buffet",
    caption: "Grand indoor ballroom reception floor",
    categoryLabel: "Reception Ballroom",
    objectPosition: "object-center",
  },
  "guest-favour-hampers": {
    src: "/images/diamond/official/gifting/guest-favour-hamper-table.webp",
    alt: "Cellophane-wrapped cylindrical guest favour tins tied with gold satin ribbons arranged on a draped celebration gifting table",
    caption: "Curated event guest-favour hamper table",
    categoryLabel: "Guest Favours",
    objectPosition: "object-center",
  },
  "corporate-main": {
    src: DRIVE_PHOTOS.tablescapeIndoorBrass,
    alt: "Structured indoor architectural ivory-and-brass banquet buffet arranged by Diamond Hospitality for formal corporate dining",
    caption: "Corporate event hospitality",
    categoryLabel: "Corporate",
    objectPosition: "object-center",
  },
  "corporate-dining": {
    src: "/images/diamond/official/thematic-events/twilight-pavilion-hospitality.webp",
    alt: "Twilight outdoor dining pavilion with uniformed Diamond Hospitality service staff, candlelit buffet line and composed evening tables",
    caption: "Twilight evening dining service",
    categoryLabel: "Corporate",
    objectPosition: "object-center",
  },
  "corporate-modern": {
    src: "/images/diamond/official/food/modern-indian-plated-curry.webp",
    alt: "Contemporary plated vegetarian Indian curry course garnished with micro-herbs by Diamond Hospitality",
    caption: "Contemporary plated presentation",
    categoryLabel: "Presentation",
    objectPosition: "object-center",
  },
  "corporate-drinks": {
    src: "/images/diamond/official/food/ruby-welcome-refreshments.webp",
    alt: "Signature ruby-hued botanical welcome refreshments poured into stemmed glasses by Diamond Hospitality",
    caption: "Arrival refreshment service",
    categoryLabel: "Corporate",
    objectPosition: "object-center",
  },
  "corporate-italian": {
    src: "/images/diamond/official/food/artisan-verdura-pizza.webp",
    alt: "Artisan blistered-crust vegetarian verdura pizza finished with roasted peppers and fresh herbs by Diamond Hospitality",
    caption: "Artisan Italian live counter",
    categoryLabel: "Corporate",
    objectPosition: "object-center",
  },
  "private-main": {
    src: DRIVE_PHOTOS.qawaliCandlelitTable,
    alt: "Intimate candlelit evening celebration table laid with silver chargers, brass lanterns and cobalt linens by Diamond Hospitality",
    caption: "Private celebration table",
    categoryLabel: "Private",
    objectPosition: "object-center",
  },
  "private-home": {
    src: DRIVE_PHOTOS.qawaliLanternDetail,
    alt: "Warm candlelit evening tablescape styled with pierced brass lanterns and seasonal florals for personal hospitality",
    caption: "Intimate celebration setting",
    categoryLabel: "Private",
    objectPosition: "object-center",
  },
  "private-sweets": {
    src: "/images/diamond/official/food/artisan-mithai-platter.webp",
    alt: "Handcrafted Diamond Hospitality Indian mithai platter with pistachio, rose and gold-leaf finishes",
    caption: "Celebration sweets and desserts",
    categoryLabel: "Private",
    objectPosition: "object-center",
  },
  "private-mediterranean": {
    src: "/images/diamond/official/food/mediterranean-fusion-bowl.webp",
    alt: "Freshly composed Mediterranean vegetarian bowl with roasted vegetables, grains and herb dressings by Diamond Hospitality",
    caption: "Mediterranean sharing table",
    categoryLabel: "Private",
    objectPosition: "object-center",
  },
  "private-gift": {
    src: "/images/diamond/official/gifting/victorian-rose-mithai-hampers.webp",
    alt: "Ornate ivory and antique-gold embossed rose celebration gift boxes and silver sweet stands by Diamond Hospitality",
    caption: "Celebration gifting & sweet hampers",
    categoryLabel: "Private",
    objectPosition: "object-center",
  },
  "community-main": {
    src: DRIVE_PHOTOS.forestBanquetGathering,
    alt: "Expansive botanical chandelier dining hall prepared by Diamond Hospitality for a large community gathering",
    caption: "Community gathering service",
    categoryLabel: "Community",
    objectPosition: "object-center",
  },
  "community-feast": {
    src: "/images/diamond/official/events/white-gold-lawn-banquet-chefs.webp",
    alt: "Twilight outdoor lawn banquet with white-and-gold tables and five uniformed Diamond Hospitality chefs tending the illuminated kitchen and sweet pavilion",
    caption: "Live outdoor banquet & chef pavilion",
    categoryLabel: "Community",
    objectPosition: "object-center",
  },
  "community-satvik": {
    src: "/images/diamond/official/food/jain-satvik-indian-spread.webp",
    alt: "Thoughtfully prepared Jain and Satvik vegetarian dishes plated in traditional brass vessels by Diamond Hospitality",
    caption: "Satvik & traditional preparations",
    categoryLabel: "Community",
    objectPosition: "object-center",
  },
  "community-regional": {
    src: "/images/diamond/official/food/gujarat-ni-rasoi-swati.webp",
    alt: "Regional Gujarati heritage vegetarian delicacies styled with brass ware by Diamond Hospitality",
    caption: "Regional kitchen traditions",
    categoryLabel: "Community",
    objectPosition: "object-center",
  },
  "largescale-main": {
    src: DRIVE_PHOTOS.tablescapeChefBrigade,
    alt: "Full Diamond Hospitality culinary brigade standing ready behind an expansive illuminated outdoor banquet buffet line",
    caption: "Large-scale catering service",
    categoryLabel: "Large Scale",
    objectPosition: "object-center",
  },
  "largescale-outdoor": {
    src: "/images/diamond/official/events/grand-twilight-banquet-pavilion-buffet.webp",
    alt: "Expansive draped twilight banquet pavilion by Diamond Hospitality with rows of satin-dressed tables and a multi-bay chafing buffet tended by uniformed staff",
    caption: "Grand twilight banquet pavilion & buffet",
    categoryLabel: "Large Scale",
    objectPosition: "object-center",
  },
  "largescale-wok": {
    src: "/images/diamond/official/food/oriental-wok-noodles.webp",
    alt: "High-heat oriental wok-tossed noodles with crisp vegetables plated cleanly by Diamond Hospitality",
    caption: "Live high-flame wok counter",
    categoryLabel: "Large Scale",
    objectPosition: "object-center",
  },
  "largescale-street": {
    src: "/images/diamond/official/food/khaugalli-mysore-pudla.webp",
    alt: "Vibrant Mumbai khaugalli street-food specialities and Mysore pudla plated freshly by Diamond Hospitality",
    caption: "High-energy street food counter",
    categoryLabel: "Large Scale",
    objectPosition: "object-[50%_82%]",
  },
  "destination-main": {
    src: "/images/diamond/official/thematic-events/golden-cabana-courtyard-lounge.webp",
    alt: "Outdoor golden chiffon draped courtyard cabana lounge prepared by Diamond Hospitality against an illuminated resort backdrop",
    caption: "Outdoor courtyard destination hospitality",
    categoryLabel: "Destinations",
    objectPosition: "object-center",
  },
  "destination-setting": {
    src: DRIVE_PHOTOS.greenFlowerPavilion,
    alt: "Sunlit pistachio-and-white outdoor destination garden pavilion styled with hanging orchid chandeliers and dressed tables",
    caption: "Setting-led table arrangement",
    categoryLabel: "Destinations",
    objectPosition: "object-center",
  },
  "detail-philosophy": {
    src: "/images/diamond/official/events/small-gathering-chef-team.webp",
    alt: "Uniformed Diamond Hospitality culinary team standing behind a pristine copper-accented buffet counter before guest arrival",
    caption: "Preparation and craft",
    categoryLabel: "Behind the Table",
    objectPosition: "object-center",
  },
  "detail-featured": {
    src: "/images/diamond/official/food/diamond-chaat-cones.webp",
    alt: "Signature Diamond Hospitality savoury chaat cones served in monogrammed gold-rimmed presentation ware",
    caption: "Plated culinary detail",
    categoryLabel: "Presentation",
    objectPosition: "object-center",
  },
  "detail-menu": {
    src: "/images/diamond/official/food/golden-garden-salad-buffet.webp",
    alt: "Golden-champagne satin draped outdoor buffet tables by Diamond Hospitality laden with fresh salads, starters on brass risers and neat stacks of porcelain plates",
    caption: "Outdoor golden garden buffet spread",
    categoryLabel: "Menu",
    objectPosition: "object-center",
  },
  "detail-drinks-2": {
    src: "/images/diamond/official/food/daytime-garden-coolers.webp",
    alt: "Freshly garnished citrus and botanical welcome coolers prepared for daytime service by Diamond Hospitality",
    caption: "Daytime welcome refreshments",
    categoryLabel: "Service",
    objectPosition: "object-center",
  },
  "detail-gem": {
    src: "/images/diamond/official/events/white-wooden-garden-buffet.webp",
    alt: "Daytime outdoor white wooden lattice garden buffet station styled with floral runners and copper chafing vessels by Diamond Hospitality",
    caption: "Daytime garden buffet craft",
    categoryLabel: "Table Craft",
    objectPosition: "object-center",
  },
  "detail-prep": {
    src: "/images/diamond/official/events/outdoor-soup-service-counter.webp",
    alt: "Outdoor evening service counter prepared by Diamond Hospitality with stacked gold-rimmed white porcelain soup bowls and kettles before guests arrive",
    caption: "Front-of-house service readiness",
    categoryLabel: "Preparation",
    objectPosition: "object-center",
  },
  "detail-molecular": {
    src: "/images/diamond/official/food/international-curry-martini.webp",
    alt: "Contemporary international vegetarian curry presented in a sleek stemmed glass with micro-greens by Diamond Hospitality",
    caption: "Contemporary plated presentation",
    categoryLabel: "Modern Culinary",
    objectPosition: "object-center",
  },
  "detail-american": {
    src: "/images/diamond/official/food/artisan-starters-croquettes.webp",
    alt: "Golden crisp vegetarian croquettes and savoury hors d'oeuvres plated for lively gatherings by Diamond Hospitality",
    caption: "Contemporary sharing spread",
    categoryLabel: "Menu",
    objectPosition: "object-center",
  },
  "detail-haveli": {
    src: "/images/diamond/official/thematic-events/haveli-brass-arch-buffet.webp",
    alt: "Heritage Rajasthani haveli themed architectural brass-arch buffet counter styled with marigold garlands and copper vessels by Diamond Hospitality",
    caption: "Heritage haveli buffet hospitality",
    categoryLabel: "Tradition",
    objectPosition: "object-center",
  },
  "detail-wok-alt": {
    src: "/images/diamond/official/food/bangkok-street-fusion.webp",
    alt: "Vibrant Bangkok street-inspired Asian fusion vegetarian plate prepared freshly by Diamond Hospitality",
    caption: "Live kitchen preparation",
    categoryLabel: "Live Counter",
    objectPosition: "object-center",
  },
};

export const eventImages: Record<EventCategorySlug, { src: string; alt: string }> = {
  weddings: {
    src: eventMedia["wedding-main"].src,
    alt: eventMedia["wedding-main"].alt,
  },
  corporate: {
    src: eventMedia["corporate-main"].src,
    alt: eventMedia["corporate-main"].alt,
  },
  private: {
    src: eventMedia["private-main"].src,
    alt: eventMedia["private-main"].alt,
  },
  community: {
    src: eventMedia["community-main"].src,
    alt: eventMedia["community-main"].alt,
  },
  "large-scale": {
    src: eventMedia["largescale-main"].src,
    alt: eventMedia["largescale-main"].alt,
  },
  destinations: {
    src: eventMedia["destination-main"].src,
    alt: eventMedia["destination-main"].alt,
  },
};

/**
 * Editorial photography checklist noting occasion-specific Diamond photographs
 * to capture and swap in as additional approved media becomes available.
 */
export const missingPhotographyChecklist = [
  {
    category: "Weddings",
    needed:
      "All core wedding dining, stage, lounge, live counter and studio plated food slots are now authentic Diamond photography (Batches 1–5).",
  },
  {
    category: "Corporate",
    needed:
      "All core corporate buffet, welcome beverage, Italian live counter and plated course slots are now authentic Diamond photography (Batches 1–5).",
  },
  {
    category: "Private",
    needed:
      "All intimate dining, small-gathering chef service, mithai and Mediterranean slots are now authentic Diamond photography (Batches 1–5).",
  },
  {
    category: "Community",
    needed:
      "Optional future addition: large seated community pangat / shared feast photography (Satvik, regional and banquet pavilion slots integrated in Batches 1–5).",
  },
  {
    category: "Large Scale",
    needed:
      "Optional future addition: exhibition floor food zone or concert hospitality photography (grand pavilion, wok and street food integrated in Batches 1–5).",
  },
  {
    category: "Destinations",
    needed:
      "Optional future addition: city-specific on-location destination photography (courtyard cabana lounge and haveli arch integrated in Batches 2–5).",
  },
] as const;
