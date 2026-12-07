import type { MenuImageKey } from "@/lib/menu-data";

export interface MenuMediaAsset {
  src: string;
  alt: string;
  objectPosition?: string;
}

export const menuMedia: Record<MenuImageKey, MenuMediaAsset> = {
  hero: {
    src: "/images/diamond/official/food/golden-garden-salad-buffet.webp",
    alt: "Twilight outdoor garden buffet spread by Diamond Hospitality with golden satin round tables, abundant fresh salads and starters on brass risers, illuminated candle wall and neat stacks of porcelain plates",
    objectPosition: "object-center",
  },
  "closing-detail": {
    src: "/images/diamond/official/thematic-events/chandelier-pavilion-dining.webp",
    alt: "Grand Diamond Hospitality evening dining pavilion with crystal chandeliers, gold-draped columns and candlelit tables",
    objectPosition: "object-center",
  },
  "theme-temples": {
    src: "/images/diamond/official/food/benne-dosa-station.webp",
    alt: "Crisp golden South Indian benne dosa served with fresh coconut chutney, sambar and spiced podi by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "theme-victorian": {
    src: "/images/diamond/official/thematic-events/victorian-crimson-dining-tables.webp",
    alt: "Victorian evening banquet pavilion by Diamond Hospitality dressed in deep crimson velvet drapes, burgundy round tables laid with silver chargers, crisp white napkins, crystal stemware and tall silver candelabra overflowing with crimson roses",
    objectPosition: "object-center",
  },
  "theme-global-street": {
    src: "/images/diamond/official/food/bangkok-street-fusion.webp",
    alt: "Bangkok Street culinary spread by Diamond Hospitality featuring butterfly-pea blue jasmine rice, spiced crispy noodles and golden Thai yellow curry with dipping bowls",
    objectPosition: "object-center",
  },
  "theme-indian-street": {
    src: "/images/diamond/official/food/live-chaat-platter.webp",
    alt: "Crisp papdi and dahi chaat by Diamond Hospitality garnished with pomegranate jewels, golden sev, whipped curd and fresh chutneys",
    objectPosition: "object-center",
  },
  "theme-silk-route": {
    src: "/images/diamond/official/thematic-events/silk-route-evening-tablescape.webp",
    alt: "Silk Route evening dining tablescape by Diamond Hospitality with pierced antique brass lantern, cobalt-blue napkins and glass votives, saffron florals and hurricane candles under dark drapes",
    objectPosition: "object-center",
  },
  "theme-havelis": {
    src: "/images/diamond/official/thematic-events/haveli-brass-arch-buffet.webp",
    alt: "Architectural carved jali-arch ivory-and-gold banquet counter by Diamond Hospitality topped with hammered brass domed chafing vessels and warm heritage lanterns",
    objectPosition: "object-center",
  },
  "theme-royal-india": {
    src: "/images/diamond/official/thematic-events/royal-india-banquet-buffet.webp",
    alt: "Royal India heritage banquet buffet by Diamond Hospitality with gleaming copper and silver domed chafing dishes, warm crimson lighting and a floral carved jali arch",
    objectPosition: "object-center",
  },
  "theme-around-world": {
    src: "/images/diamond/official/food/asian-dimsum-sushi-lawn-counter.webp",
    alt: "Outdoor international live counter by Diamond Hospitality beneath criss-crossed white drapes featuring twin tiered silver dim-sum steamers, vegetarian sushi platters and crystal canape stands",
    objectPosition: "object-center",
  },
  "theme-gujarat": {
    src: "/images/diamond/official/food/gujarat-ni-rasoi-swati.webp",
    alt: "Authentic Gujarati Swati-inspired plated dish garnished with fresh herbs, grated coconut and green chutney beside the Diamond Hospitality card",
    objectPosition: "object-[50%_72%]",
  },
  "theme-seoul": {
    src: "/images/diamond/official/food/oriental-wok-noodles.webp",
    alt: "Glossy stir-fried Oriental wok noodles with crisp seasonal vegetables, chopsticks, chilli oil, soy dips and citrus cooler by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "theme-cherry-blossom": {
    src: "/images/diamond/official/food/cherry-blossom-sushi-maki.webp",
    alt: "Delicate blush-pink vegetarian sushi maki rolls plated with wasabi, soy dipping bowls and bamboo chopsticks by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-indian-classics": {
    src: "/images/diamond/official/food/indian-classics-paneer-feast.webp",
    alt: "Indian classics spread by Diamond Hospitality with crimson paneer makhani, slow-simmered dal and blistered garlic naan",
    objectPosition: "object-center",
  },
  "cuisine-european": {
    src: "/images/diamond/official/food/artisan-verdura-pizza.webp",
    alt: "Hand-stretched wood-fired Verdura artisan vegetarian pizza served on a wooden paddle beside the Diamond Hospitality menu card",
    objectPosition: "object-center",
  },
  "cuisine-oriental": {
    src: "/images/diamond/official/food/oriental-wok-noodles.webp",
    alt: "Oriental wok noodles and crisp vegetables served with dipping sauces and chopsticks by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-american": {
    src: "/images/diamond/official/food/artisan-starters-croquettes.webp",
    alt: "Golden hand-rolled savoury croquettes and crisp filled cones served in glass tumblers with chutneys by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-mediterranean": {
    src: "/images/diamond/official/food/mediterranean-fusion-bowl.webp",
    alt: "Bright Mediterranean sharing bowl surrounded by fresh herb dips, roasted vegetables and accompaniments by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-molecular": {
    src: "/images/diamond/official/food/international-curry-martini.webp",
    alt: "Contemporary vegetarian international curry layered in coupe martini glasses with crisp garnishes and microgreens by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-modern-indian": {
    src: "/images/diamond/official/food/modern-indian-plated-curry.webp",
    alt: "Contemporary plated Modern Indian dish with saffron-mustard drizzle, microgreens, spiced pickles and warm naan by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-chaat-bazaar": {
    src: "/images/diamond/official/food/live-chaat-platter.webp",
    alt: "Vibrant Indian Chaat Bazaar plate garnished with pomegranate, sev and fresh chutneys by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-jain-satvik": {
    src: "/images/diamond/official/food/jain-satvik-indian-spread.webp",
    alt: "Pure Jain and Satvik vegetarian spread arranged with freshly cooked palak, seasonal sabzi, golden kadhi and lentil curry by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "cuisine-desserts": {
    src: "/images/diamond/official/food/artisan-mithai-platter.webp",
    alt: "Handcrafted saffron-pomegranate mithai and chocolate-nut Indian sweets presented beside the Diamond Hospitality card",
    objectPosition: "object-center",
  },
  "plate-beginning": {
    src: "/images/diamond/official/food/artisan-dumpling-soup.webp",
    alt: "Steaming clear Asian dumpling soup paired with delicate steamed dim-sum beside the official Diamond Hospitality Dumpling Soup card",
    objectPosition: "object-[50%_68%]",
  },
  "plate-preparation": {
    src: "/images/diamond/official/food/khaugalli-mysore-pudla.webp",
    alt: "Crisp golden Mumbai Khaugalli Mysore Pudla prepared fresh and plated beneath the Diamond Hospitality card",
    objectPosition: "object-[50%_82%]",
  },
  "plate-building": {
    src: "/images/diamond/official/food/diamond-chaat-cones.webp",
    alt: "Architectural brass display tree holding crisp filled chaat cones beside the official gold-monogrammed Diamond Hospitality card",
    objectPosition: "object-[50%_62%]",
  },
  "plate-finishing": {
    src: "/images/diamond/official/food/french-petite-plated-desserts.webp",
    alt: "Finely finished French petite patisserie plates with chocolate mousse, gold-leaf accents and berry coulis by Diamond Hospitality",
    objectPosition: "object-center",
  },
  "plate-complete": {
    src: "/images/diamond/official/food/modern-indian-plated-curry.webp",
    alt: "The finished Modern Indian plate by Diamond Hospitality complete with saffron-mustard garnish, microgreens and accompaniments",
    objectPosition: "object-center",
  },
};
