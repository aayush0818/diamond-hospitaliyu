import indianClassics from "@/assets/range-indian-classics.jpg";
import regionalKitchens from "@/assets/range-regional-kitchens.jpg";
import asianWok from "@/assets/range-asian-wok.jpg";
import italian from "@/assets/range-italian.jpg";
import mediterranean from "@/assets/range-mediterranean.jpg";
import streetFood from "@/assets/range-street-food.jpg";
import modernIndian from "@/assets/range-modern-indian.jpg";
import jainSatvik from "@/assets/range-jain-satvik.jpg";
import desserts from "@/assets/range-desserts.jpg";

/** The nine approved cuisine categories, shared by the homepage Range and the Menu page. */
export const cuisines = [
  { name: "Indian Classics", description: "Familiar favourites prepared with depth, balance and consistency.", image: indianClassics },
  { name: "Regional Kitchens", description: "Gujarati, Maharashtrian and Sindhi traditions with a clear sense of place.", image: regionalKitchens },
  { name: "Asian Wok", description: "High-heat vegetables, sauces and noodles finished in front of guests.", image: asianWok },
  { name: "Italian", description: "Pastas, bakes and generous sharing dishes built for an event table.", image: italian },
  { name: "Mediterranean", description: "Bright vegetables, grains, dips and fire-led flavours.", image: mediterranean },
  { name: "Street Food", description: "Expressive plates inspired by the energy of India’s streets.", image: streetFood },
  { name: "Modern Indian", description: "Regional memory translated into a contemporary event menu.", image: modernIndian },
  { name: "Jain & Satvik", description: "Thoughtful preparations without onion or garlic, never an afterthought.", image: jainSatvik },
  { name: "Desserts", description: "Indian sweets and contemporary finishes that close the table well.", image: desserts },
];
