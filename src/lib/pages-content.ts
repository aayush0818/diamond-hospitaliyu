/** Approved copy for the internal pages (Final Implementation Addendum). Reproduce exactly. */

export const fourDs = [
  { name: "Dish", sub: "What brings people to the table.", body: "Food is at the heart of everything. From familiar favourites to regional specialities and cuisines from around the world, the dish is where every Diamond experience begins." },
  { name: "Detail", sub: "What makes the difference.", body: "The experience is shaped by the little things: the presentation, the balance of flavours, the timing of service and the attention given to every part of the table." },
  { name: "Diversity", sub: "Many flavours. One table.", body: "Different regions, traditions and culinary influences bring different tastes to the same table. Diversity is the ability to bring these flavours together while allowing each one to keep its character." },
  { name: "Devotion", sub: "The spirit behind the name.", body: "It is the commitment that carries a family business across generations. The care behind the preparation, the pride in the work and the responsibility of bringing people together." },
] as const;

export const kutchChapters = ["The earthquake", "The need for food", "The people involved", "Preparation", "Movement of meals", "Communities being served"] as const;

export const thematicMenus = [
  "Temples of India",
  "Victorian",
  "Global Street Fusion",
  "Indian Street Carnival",
  "Silk Route",
  "Havelis of Rajasthan",
  "Royal India",
  "Around the World",
  "Gujarat ni Rasoi",
  "Seoul to Soul",
  "Cherry Blossom",
] as const;

export const flowStages = [
  { title: "The Brief", body: "We begin with the occasion itself: the people, the place, the scale and the feeling the host wants to create." },
  { title: "The Plan", body: "Menus, service formats, venues, teams, timings and operational requirements are brought into one plan." },
  { title: "The Table", body: "The menu is refined around the occasion, from food and presentation to how guests will experience the service." },
  { title: "The Preparation", body: "Kitchens, equipment, staffing, venue details and food preparation come together before guests arrive." },
  { title: "The Occasion", body: "The visible experience becomes effortless because the work behind it is moving in the right order." },
  { title: "The Last Plate", body: "Service continues through the final guest, the final plate and the final detail of the occasion." },
] as const;

export const principles = [
  { title: "Food with range", body: "A broad vegetarian culinary offering gives Diamond the ability to move between familiar favourites, regional food, global cuisines, live stations and specialised menu formats." },
  { title: "Live culinary experiences", body: "Food can become part of the entertainment, with preparation, heat, movement and chef interaction happening where guests can see it." },
  { title: "Scale with attention", body: "Large numbers require systems, but scale should not make the experience feel anonymous. The aim is operational strength without losing care." },
  { title: "A team behind the table", body: "Chefs, service teams, planners, venue teams and operations staff all contribute to what the guest experiences as one seamless occasion." },
  { title: "Menus around people", body: "There is no single menu for every event. Food changes according to the occasion, guests, setting and desired experience." },
  { title: "Infrastructure that delivers", body: "The visible plate is supported by kitchens, equipment, logistics, preparation and coordination that have to work long before service begins." },
  { title: "Experience earned over time", body: "Decades of catering create practical knowledge about food, people, timing, venues and the unexpected realities of events." },
] as const;

export const senses = [
  { title: "Sight", body: "The first impression begins before the first bite. Presentation, colour, plating, live stations, table settings and the movement of the room shape what guests expect." },
  { title: "Sound", body: "The sizzle of a live wok, the rhythm of service, conversation around the table and the atmosphere of the room all become part of the memory." },
  { title: "Smell", body: "Freshly cooked food reaches guests before the plate does. Charcoal, spices, baking, tempering and live preparation can change the atmosphere of a space." },
  { title: "Taste", body: "Flavour, balance, texture and familiarity decide whether a dish becomes something guests remember." },
  { title: "Touch", body: "Warm food, fresh bread, crisp textures, serving rituals and the physical experience of moving through a live station make food more immediate and human." },
  { title: "Diamond / The sixth sense", body: "The sixth sense is knowing what the occasion needs before the guest has to ask. It is timing the service, anticipating movement, noticing the small detail and knowing when to step forward and when to disappear." },
] as const;

export const destinations = [
  { name: "Kashmir", lat: 34.08, lon: 74.8 },
  { name: "Udaipur", lat: 24.58, lon: 73.71 },
  { name: "Jodhpur", lat: 26.24, lon: 73.02 },
  { name: "Gujarat", lat: 23.02, lon: 72.57 },
  { name: "Jaipur", lat: 26.91, lon: 75.79 },
  { name: "Mumbai", lat: 19.08, lon: 72.88 },
  { name: "Thane", lat: 19.22, lon: 73.0 },
] as const;

export { eventCategories } from "@/lib/events-data";

