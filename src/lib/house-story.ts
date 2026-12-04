/** Supplied House history; undated milestones intentionally stay undated. */
export const houseAbout = [
  "Diamond's story began in 1981, in a small kitchen in Matunga, with food being prepared for just ten people. What started as a modest family venture gradually found its place in the neighbourhood, earning the trust of families and establishing a name for itself through the food it served.",
  "Over the years, that little beginning grew into something much larger. New kitchens, new cuisines, familiar faces and generations of people became part of the journey. Yet, at its heart, Diamond has remained connected to the same things it started with: good food, family values and the belief that what you serve should always be worth remembering.",
  "Today, Diamond carries that journey forward through the people, traditions and experience that have shaped it over more than four decades.",
] as const;

export const beginning = { date: "1981", title: "Ten people. One small kitchen. The beginning of Diamond.", body: "Diamond began in a small kitchen in Matunga, preparing food for just ten people. It was a modest beginning, built around the food, effort and commitment of a family." };
export const matunga = { title: "A name takes shape in Matunga.", body: "In the years that followed, Diamond established its name as a caterer in Matunga, growing through the trust of the families and people it served." };
export const expansion = [
  { date: "1992", title: "A growing presence in Mulund.", venue: "Mahakavi Kalidas Natyamandir", body: "Diamond's association with Mahakavi Kalidas Natyamandir in Mulund marked an important step in its journey beyond Matunga." },
  { date: "2009", title: "A place of its own.", venue: "Jupiter Banquet", body: "The opening of Jupiter Banquet marked a new chapter for Diamond, extending its journey into its own banquet venue." },
  { date: "From 2010", title: "A new scale of hospitality.", venue: null, body: "From 2010 onwards, Diamond began undertaking events at five-star hotels, expanding the settings and scale of its hospitality work." },
  { date: "2012", title: "Another milestone in Mulund.", venue: "Asian Banquet", body: "Diamond's association with Asian Banquet marked another important development in its presence in Mulund." },
  { date: "2015", title: "Expanding into Thane.", venue: "Thane Club", body: "The association with Thane Club marked another step in Diamond's growing presence across the city." },
  { date: "2016", title: "A new chapter at Samarambh.", venue: "Samarambh Lawn and Banquets", body: "The association with Samarambh Lawn and Banquets added another important venue to Diamond's journey." },
] as const;
export const familyNames = ["Rajesh Shah", "Viral Shah", "Jimit Shah"] as const;
export const familyStory = "What began in a small kitchen in Matunga has grown across cuisines, venues and generations. Today, the family continues to carry the Diamond name forward, building on the experience, relationships and traditions that have shaped its journey.";

/** Narrative bridges are supplied storytelling, not evidence of dated historical events. */
export const houseTimeline = [
  { date: "1981", title: "Where the journey began.", body: "A small kitchen in Matunga. Food prepared for just ten people. What began as a modest family venture would eventually grow into a name recognised across Mumbai.", emphasis: true, narrative: false },
  { date: "1985", title: "A name begins to travel.", body: "As Diamond's presence grew beyond its earliest beginnings, more family gatherings and occasions became part of its journey. Every new table offered another opportunity to build trust through food.", emphasis: false, narrative: true },
  { date: "1988", title: "Growing beyond the neighbourhood kitchen.", body: "The scale of preparation continued to grow. What started as a small kitchen was becoming the foundation of a larger operation, with food and hospitality at its centre.", emphasis: false, narrative: true },
  { date: "1992", title: "A new chapter in Mulund.", body: "Diamond established its presence at Mahakavi Kalidas Natyamandir, marking an important step beyond Matunga and bringing its food to a wider community.", emphasis: false, narrative: false },
  { date: "1996", title: "More kitchens. More possibilities.", body: "As the journey continued, so did the exploration of different tastes, regional influences and culinary possibilities. The Diamond table was becoming more diverse.", emphasis: false, narrative: true },
  { date: "26 January 2001", title: "Kutch. A moment that called for service.", body: "Following the devastating Kutch earthquake of 26 January 2001, Diamond was involved in serving meals to people affected by the disaster. A significant moment when food took on a purpose beyond celebration.", emphasis: true, narrative: false },
  { date: "2005", title: "An expanding culinary identity.", body: "From familiar favourites to a wider range of culinary influences, Diamond continued to develop its food offering and bring greater variety to the occasions it served.", emphasis: false, narrative: true },
  { date: "2009", title: "A place of our own.", body: "The beginning of Jupiter Banquet marked a significant milestone. Diamond now had a venue of its own, opening a new chapter in its journey through food and hospitality.", emphasis: false, narrative: false },
  { date: "2010 onwards", title: "Taking Diamond to five-star settings.", body: "Diamond began undertaking events at five-star hotels, expanding its work into new environments and larger hospitality settings.", emphasis: false, narrative: false },
  { date: "2012", title: "Another milestone in Mulund.", body: "The association with Asian Banquet added another important venue milestone to Diamond's journey.", emphasis: false, narrative: false },
  { date: "2015", title: "A growing presence in Thane.", body: "The association with Thane Club marked another step in Diamond's expanding presence across the city.", emphasis: false, narrative: false },
  { date: "2016", title: "More room for celebrations.", body: "The association with Samarambh Lawn and Banquets added another dimension to Diamond's journey, bringing new spaces and possibilities into the story.", emphasis: false, narrative: false },
  { date: "TODAY", title: "A family-led hospitality business.", body: "From ten meals in a small Matunga kitchen to a business spanning cuisines, venues and occasions, Diamond continues to build on the foundations laid in 1981. Founded by Rajesh Shah and carried forward by Viral Shah and Jimit Shah, the story remains a family one.", emphasis: false, narrative: false },
] as const;

type FounderProfile = { name: string; designation: string; portrait: string | null; biography: string | null; linkedin: string | null };
export const founderProfiles: readonly FounderProfile[] = [
  { name: "Rajesh Shah", designation: "Founder", portrait: null, biography: null, linkedin: null },
  { name: "Viral Shah", designation: "Leadership", portrait: null, biography: null, linkedin: null },
  { name: "Jimit Shah", designation: "Leadership", portrait: null, biography: null, linkedin: null },
];

/** Clockwise, starting at the top D; never infer targets from arbitrary path centres. */
export const centralDPaths = { top: 13, joinedSidesAndBottom: 14, stationaryCentre: 15 } as const;
export function fourDActive(progress: number) {
  return Math.min(3, Math.max(0, Math.floor((progress - 0.04) / 0.23)));
}
export function centralDDepth(index: number, active: number) { return index === active ? 0.16 : 0; }