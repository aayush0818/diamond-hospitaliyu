import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { assetUrl } from "@/lib/asset-url";
import heroVideo from "@/assets/diamond-hero-web.mp4";
import heroVideoWebm from "@/assets/diamond-hero-web.webm";
import heroPoster from "@/assets/diamond-hero-web-poster.jpg";
import philosophy from "@/assets/diamond-philosophy-upload.jpg";
import occasionBackground from "@/assets/diamond-upload-3.jpg.asset.json";
import occasionWedding from "@/assets/diamond-upload-4.jpg.asset.json";
import occasionCorporate from "@/assets/diamond-upload-5.jpg.asset.json";
import occasionPrivate from "@/assets/diamond-upload-6.jpg.asset.json";
import occasionCommunity from "@/assets/diamond-upload-7.jpg.asset.json";
import occasionLarge from "@/assets/diamond-upload-8.jpg.asset.json";
import venueMark16 from "@/assets/venue-mark-16.png.asset.json";
import venueMark17 from "@/assets/venue-mark-17.png.asset.json";
import venueMark18 from "@/assets/venue-mark-18.png.asset.json";
import venueMark19 from "@/assets/venue-mark-19.png.asset.json";
import venueMark20 from "@/assets/venue-mark-20.png.asset.json";
import venueMark21 from "@/assets/venue-mark-21.png.asset.json";
import venueMark22 from "@/assets/venue-mark-22.png.asset.json";
import venueAvani from "@/assets/venue-avani.png.asset.json";
import venueAccor from "@/assets/venue-accor.png.asset.json";
import { OccasionScene, RangeSwitcher, TestimonialCarousel } from "@/components/home-scenes";
import { AboutUsSection, DiamondLoader, GalleryPreview, StatisticsStrip } from "@/components/home-refinements";
import { SignatureOfferings } from "@/components/signature-offerings";
import diamondLogo from "@/assets/diamond-hospitality-logo.png.asset.json";
import { SiteFooter, SiteHeader } from "@/components/site";

const officialPavilionDining = "/images/diamond/official/thematic-events/chandelier-pavilion-dining.webp";
const officialRoyalBuffet = "/images/diamond/official/thematic-events/royal-india-banquet-buffet.webp";
const officialSilkTablescape = "/images/diamond/official/thematic-events/silk-route-evening-tablescape.webp";
const officialTwilightHospitality = "/images/diamond/official/thematic-events/twilight-pavilion-hospitality.webp";
const officialSangeetStage = "/images/diamond/official/thematic-events/sangeet-outdoor-stage-lounge.webp";
const officialCrimsonStage = "/images/diamond/official/weddings/wedding-crimson-stage-wide.webp";
const officialSweetHampers = "/images/diamond/official/gifting/victorian-rose-mithai-hampers.webp";
const officialLawnBanquetChefs = "/images/diamond/official/events/white-gold-lawn-banquet-chefs.webp";
const officialDestinationCabana = "/images/diamond/official/thematic-events/golden-cabana-courtyard-lounge.webp";
const officialGardenBuffet = "/images/diamond/official/food/golden-garden-salad-buffet.webp";
const officialIndianClassics = "/images/diamond/official/food/indian-classics-paneer-feast.webp";
const officialRegionalKitchens = "/images/diamond/official/food/gujarat-ni-rasoi-swati.webp";
const officialAsianWok = "/images/diamond/official/food/oriental-wok-noodles.webp";
const officialItalian = "/images/diamond/official/food/artisan-verdura-pizza.webp";
const officialMediterranean = "/images/diamond/official/food/mediterranean-fusion-bowl.webp";
const officialStreetFood = "/images/diamond/official/food/live-chaat-platter.webp";
const officialModernIndian = "/images/diamond/official/food/modern-indian-plated-curry.webp";
const officialJainSatvik = "/images/diamond/official/food/jain-satvik-indian-spread.webp";
const officialDesserts = "/images/diamond/official/food/artisan-mithai-platter.webp";
const officialLiveChaat = "/images/diamond/official/food/diamond-chaat-cones.webp";
const officialLiveDessert = "/images/diamond/official/food/french-petite-plated-desserts.webp";

export const Route = createFileRoute("/")({ head: () => ({ meta: [
  { title: "Diamond Hospitality | Good Food Is Just the Beginning" },
  { name: "description", content: "Diamond Hospitality brings together vegetarian food, people and precise service for intimate celebrations and gatherings at scale." },
  { property: "og:title", content: "Diamond Hospitality | Good Food Is Just the Beginning" },
  { property: "og:description", content: "45+ years of vegetarian catering and hospitality for weddings, corporate events and celebrations." },
  { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
] }), component: Home });

const range = [
  { name: "Indian Classics", description: "Familiar favourites prepared with depth, balance and consistency.", image: officialIndianClassics },
  { name: "Regional Kitchens", description: "Gujarati, Maharashtrian and Sindhi traditions with a clear sense of place.", image: officialRegionalKitchens },
  { name: "Asian Wok", description: "High-heat vegetables, sauces and noodles finished in front of guests.", image: officialAsianWok },
  { name: "Italian", description: "Pastas, bakes and generous sharing dishes built for an event table.", image: officialItalian },
  { name: "Mediterranean", description: "Bright vegetables, grains, dips and fire-led flavours.", image: officialMediterranean },
  { name: "Street Food", description: "Expressive plates inspired by the energy of India’s streets.", image: officialStreetFood },
  { name: "Modern Indian", description: "Regional memory translated into a contemporary event menu.", image: officialModernIndian },
  { name: "Jain & Satvik", description: "Thoughtful preparations without onion or garlic, never an afterthought.", image: officialJainSatvik },
  { name: "Desserts", description: "Indian sweets and contemporary finishes that close the table well.", image: officialDesserts },
];

const galleryShots = [
  { image: officialPavilionDining, label: "Wedding & celebration settings" },
  { image: officialLiveChaat, label: "Live food preparation" },
  { image: officialLiveDessert, label: "Food & plated dishes" },
  { image: officialRoyalBuffet, label: "Buffet & catering arrangements" },
  { image: officialSilkTablescape, label: "Tablescapes & presentation" },
  { image: officialTwilightHospitality, label: "People & hospitality moments" },
];

const occasions = [
  { title: "Weddings", body: "A multi-part celebration held together by menus, timings and service that feel effortless.", image: assetUrl(occasionWedding.url) },
  { title: "Corporate", body: "Clear planning, disciplined service and food that gives a working room energy.", image: assetUrl(occasionCorporate.url) },
  { title: "Private", body: "An intimate table with the attention usually reserved for a much larger room.", image: assetUrl(occasionPrivate.url) },
  { title: "Community", body: "Generous food and considered flow for gatherings built around belonging.", image: assetUrl(occasionCommunity.url) },
  { title: "Large Scale", body: "Teams, kitchens and service systems designed to move as one.", image: assetUrl(occasionLarge.url) },
];

const offerings = [
  { title: "Catering", body: "The heart of the business: food, kitchens, chefs, service and everything required to bring the menu to the guest.", image: officialLawnBanquetChefs },
  { title: "Venue Booking", body: "Helping connect the occasion with spaces suited to its size, format, atmosphere and requirements.", image: officialSangeetStage },
  { title: "Tie-Ups with 5-Star Hotels", body: "A hospitality ecosystem built around distinguished venues and the experience required to work within them.", image: officialCrimsonStage },
  { title: "Artisan Mithai", body: "Hand-finished Indian sweets created for celebrations, gifting and festive occasions.", image: officialSweetHampers },
  { title: "Tailored Menu", body: "Menus shaped around the people attending, the nature of the occasion and the experience the host wants to create.", image: officialGardenBuffet },
  { title: "Destination", body: "Taking the Diamond experience beyond the usual venue and adapting the operation to new locations.", image: officialDestinationCabana },
];

const testimonials = Array.from({ length: 6 }, (_, index) => ({ quote: "Verified guest words will appear here once approved by Diamond Hospitality.", source: `Guest review placeholder ${String(index + 1).padStart(2, "0")}` }));

function Home() {
  const venueRows = [
    [venueMark16, venueMark17, venueMark18, venueMark19, venueAvani],
    [venueMark20, venueMark21, venueMark22, venueAccor],
  ];
  return <main className="bg-ivory text-ink">
    <DiamondLoader logo={assetUrl(diamondLogo.url)} image={officialModernIndian} />
    <section data-hero-handoff="" className="relative min-h-screen overflow-hidden bg-ink text-ivory">
      <video data-hero-image="" autoPlay muted loop playsInline poster={heroPoster} className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"><source src={heroVideoWebm} type="video/webm" /><source src={heroVideo} type="video/mp4" /></video><img src={heroPoster} alt="A Diamond Hospitality celebration" className="absolute inset-0 hidden h-full w-full object-cover motion-reduce:block" />
      <div className="absolute inset-0 bg-ink/45" /><div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(to_top,var(--ink),transparent)] opacity-70" /><SiteHeader />
      <div data-hero-content="" className="editorial-grid relative flex min-h-screen flex-col justify-between pb-6 pt-32 md:pb-8 md:pt-36">
        <div />
        <div className="text-center">
          <h1 className="display-xl mx-auto max-w-5xl text-[clamp(3rem,7.4vw,7rem)]">
            <span data-hero-line="" className="block overflow-hidden pb-[.06em]"><span className="block">Good food is</span></span>
            <span data-hero-line="" className="block overflow-hidden pb-[.06em]"><span className="block">just the beginning.</span></span>
          </h1>
          <p className="t-lead mx-auto mt-7 max-w-[620px] text-ivory/85">45+ years of bringing exceptional food and thoughtful hospitality to life's most meaningful occasions.</p>
          <p className="eyebrow mt-6 text-gold">Diamond Hospitality</p>
          <div data-hero-ctas="" className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/house" className="group inline-flex items-center gap-3 border border-ivory/60 px-6 py-4 text-xs uppercase tracking-[.14em] transition-colors duration-300 hover:border-gold hover:text-gold">Explore Diamond <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" /></Link>
            <Link to="/contact" className="group inline-flex items-center gap-3 border border-gold bg-gold px-6 py-4 text-xs uppercase tracking-[.14em] text-ink transition-colors duration-300 hover:bg-transparent hover:text-gold">Plan your event <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" /></Link>
          </div>
        </div>
        <div data-hero-banner="" className="flex items-end justify-between gap-6 border-t border-ivory/30 pt-5"><p className="flex items-baseline gap-4"><strong className="font-display text-[clamp(2.4rem,4vw,3.6rem)] font-normal leading-none text-gold">45+ years</strong><span className="text-xs uppercase tracking-[.14em] text-ivory/80">of catering &amp; hospitality</span></p><span className="hidden text-xs uppercase tracking-[.14em] text-ivory/60 md:block">Scroll ↓</span></div>
      </div>
    </section>

    <AboutUsSection image={philosophy} />

    <RangeSwitcher items={range} />
    <StatisticsStrip />
    <GalleryPreview shots={galleryShots} cta={<Link to="/gallery" className="group inline-flex items-center gap-3 border border-ink/60 px-6 py-4 text-xs uppercase tracking-[.14em] transition-colors hover:border-gold hover:text-gold">Explore the gallery <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></Link>} />
    <OccasionScene occasions={occasions} background={assetUrl(occasionBackground.url)} />
    <SignatureOfferings items={offerings} />

    <section data-header-theme="light" data-about="" className="overflow-hidden bg-ivory py-24 text-ink md:py-40"><div className="editorial-grid grid items-center gap-14 lg:grid-cols-12"><div data-about-copy="" className="relative z-10 lg:col-span-5"><p className="eyebrow text-gold">07 / About Diamond</p><h2 data-mask-heading="" className="display-lg mt-8 text-[clamp(3rem,5vw,5rem)]">Four decades.<br />One way of<br />doing things.</h2><p className="mt-9 max-w-md text-base leading-8 text-ink/65">Founded by Rajesh Shah and carried forward by Viral Shah and Jimit Shah, Diamond has grown around a simple standard: care for every table as though it were the only one in the room.</p><Link to="/house" className="mt-9 inline-flex items-center gap-3 border-b border-ink/50 pb-2 text-xs uppercase tracking-[.14em]">Our story <ArrowRight className="size-3.5" /></Link></div><div data-about-image="" className="overflow-hidden rounded-[48%_0_48%_0] lg:col-span-7"><img src={officialTwilightHospitality} alt="Diamond Hospitality service and celebration" loading="lazy" className="aspect-[4/3] w-full object-cover" /></div></div></section>

    <section data-venue="" className="overflow-hidden bg-ink py-24 text-ivory md:py-36"><div className="editorial-grid grid items-center gap-14 lg:grid-cols-12"><div className="lg:col-span-5"><p className="eyebrow text-gold">08 / Venue &amp; destination</p><h2 data-mask-heading="" className="display-lg mt-8 text-[clamp(3rem,4.8vw,4.8rem)]">The places where it all comes together.</h2><p className="mt-7 max-w-md text-base leading-7 text-ivory/70">From intimate spaces to hotels, destinations and large grounds, every setting asks for its own rhythm of planning and service.</p><p className="mt-12 text-xs uppercase tracking-[.14em] text-ivory/45">Venue relationships pending confirmation</p></div><div data-venue-image="" className="overflow-hidden rounded-[44%_0_0_44%] lg:col-span-7"><img src={officialDestinationCabana} alt="Diamond Hospitality draped golden courtyard cabana lounge for destination and outdoor occasions" loading="lazy" width={1600} height={1195} className="aspect-[4/3] w-full object-cover" /></div></div><div data-venue-logos="" className="mt-20 border-y border-ivory/20 py-7 md:mt-24 md:py-9">{venueRows.map((row,rowIndex)=><div key={rowIndex} className={`overflow-hidden ${rowIndex ? "mt-5 border-t border-ivory/10 pt-5" : ""}`}><div className={`venue-marquee-track ${rowIndex === 0 ? "venue-marquee-right" : "venue-marquee-left"}`}>{[0,1].map(copy=><div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">{row.map((mark,index)=><div key={`${mark.url}-${index}`} className="flex h-20 w-[14rem] shrink-0 items-center justify-center px-8 md:h-24 md:w-[18rem] md:px-12"><img src={assetUrl(mark.url)} alt={copy === 0 ? `Venue mark ${index + 1}, relationship pending confirmation` : ""} className="max-h-14 max-w-full object-contain opacity-75 grayscale brightness-0 invert md:max-h-16" /></div>)}</div>)}</div></div>)}</div></section>

    <section data-header-theme="light" className="overflow-hidden bg-ivory pb-28 pt-20 text-ink md:pb-36"><div className="editorial-grid"><div className="grid items-start gap-10 border-t border-ink/20 pt-7 md:grid-cols-12"><h2 data-mask-heading="" className="display-lg text-[clamp(3rem,5vw,5rem)] md:col-span-7">WHAT OUR<br />GUESTS SAY</h2><div className="border border-ink/20 p-5 md:col-span-4 md:col-start-9"><div className="flex justify-between text-gold"><span className="opacity-30">☆☆☆☆☆</span><span className="text-[9px] uppercase tracking-[.14em] text-ink/45">Google · not yet verified</span></div><div className="mt-7 flex items-end justify-between"><strong className="font-display text-4xl font-normal">— / 5</strong><span className="text-right text-[9px] uppercase leading-4 tracking-[.12em] text-ink/45">Verified data<br />pending</span></div></div></div><div className="mt-20"><TestimonialCarousel items={testimonials} /></div></div></section>

    <section className="bg-ink py-28 text-ivory md:py-40"><div className="editorial-grid grid gap-10 border-y border-ivory/20 py-16 md:grid-cols-12 md:py-24"><div className="md:col-span-3"><p className="eyebrow text-gold">10 / Plan your occasion</p></div><div className="md:col-span-7"><h2 data-mask-heading="" className="display-lg text-[clamp(3rem,5vw,5rem)]">Let’s make something<br />worth gathering for.</h2><p className="mt-7 text-base leading-7 text-ivory/65">Tell us what you’re planning.<br />We’ll take it from there.</p><Link to="/contact" className="group mt-9 inline-flex items-center gap-4 border border-gold px-6 py-4 text-xs uppercase tracking-[.14em] text-gold transition-colors hover:bg-gold hover:text-ink">Plan your event <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1.5" /></Link></div></div></section>
    <SiteFooter />
  </main>;
}