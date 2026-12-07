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
import { OccasionScene, RangeSwitcher } from "@/components/home-scenes";
import { AboutUsSection, DiamondLoader, GalleryPreview, StatisticsStrip } from "@/components/home-refinements";
import { SignatureOfferings } from "@/components/signature-offerings";
import { HomeFinalCta, HomeVenueSection } from "@/components/home-venues";
import { HOME_GALLERY_SECTION, HOME_GALLERY_SHOTS, HOME_SIGNATURE_OFFERINGS } from "@/lib/home-data";
import diamondLogo from "@/assets/diamond-hospitality-logo.png.asset.json";
import { SiteFooter, SiteHeader } from "@/components/site";

const officialIndianClassics = "/images/diamond/official/food/indian-classics-paneer-feast.webp";
const officialRegionalKitchens = "/images/diamond/official/food/gujarat-ni-rasoi-swati.webp";
const officialAsianWok = "/images/diamond/official/food/oriental-wok-noodles.webp";
const officialItalian = "/images/diamond/official/food/artisan-verdura-pizza.webp";
const officialMediterranean = "/images/diamond/official/food/mediterranean-fusion-bowl.webp";
const officialStreetFood = "/images/diamond/official/food/live-chaat-platter.webp";
const officialModernIndian = "/images/diamond/official/food/modern-indian-plated-curry.webp";
const officialJainSatvik = "/images/diamond/official/food/jain-satvik-indian-spread.webp";
const officialDesserts = "/images/diamond/official/food/artisan-mithai-platter.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Diamond Hospitality | Good Food Is Just the Beginning" },
      {
        name: "description",
        content:
          "Diamond Hospitality brings together vegetarian food, people and precise service for intimate celebrations and gatherings at scale.",
      },
      { property: "og:title", content: "Diamond Hospitality | Good Food Is Just the Beginning" },
      {
        property: "og:description",
        content: "45+ years of vegetarian catering and hospitality for weddings, corporate events and celebrations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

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

const occasions = [
  { title: "Weddings", body: "A multi-part celebration held together by menus, timings and service that feel effortless.", image: assetUrl(occasionWedding.url) },
  { title: "Corporate", body: "Clear planning, disciplined service and food that gives a working room energy.", image: assetUrl(occasionCorporate.url) },
  { title: "Private", body: "An intimate table with the attention usually reserved for a much larger room.", image: assetUrl(occasionPrivate.url) },
  { title: "Community", body: "Generous food and considered flow for gatherings built around belonging.", image: assetUrl(occasionCommunity.url) },
  { title: "Large Scale", body: "Teams, kitchens and service systems designed to move as one.", image: assetUrl(occasionLarge.url) },
];

function Home() {
  return (
    <main className="bg-ivory text-ink">
      <DiamondLoader logo={assetUrl(diamondLogo.url)} image={officialModernIndian} />

      <section data-hero-handoff="" className="relative min-h-screen overflow-hidden bg-ink text-ivory">
        <video data-hero-image="" autoPlay muted loop playsInline poster={heroPoster} className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden">
          <source src={heroVideoWebm} type="video/webm" />
          <source src={heroVideo} type="video/mp4" />
        </video>
        <img src={heroPoster} alt="A Diamond Hospitality celebration" className="absolute inset-0 hidden h-full w-full object-cover motion-reduce:block" />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(to_top,var(--ink),transparent)] opacity-70" />
        <SiteHeader />

        <div data-hero-content="" className="editorial-grid relative flex min-h-screen flex-col justify-between pb-6 pt-32 md:pb-8 md:pt-36">
          <div />
          <div className="text-center">
            <h1 className="display-xl mx-auto max-w-5xl">
              <span data-hero-line="" className="block overflow-hidden pb-[.06em]"><span className="block">Good food is</span></span>
              <span data-hero-line="" className="block overflow-hidden pb-[.06em]"><span className="block">just the beginning.</span></span>
            </h1>
            <p className="t-lead mx-auto mt-7 max-w-[620px] text-ivory/85">
              45+ years of bringing exceptional food and thoughtful hospitality to life's most meaningful occasions.
            </p>
            <p className="eyebrow mt-6 text-gold">Diamond Hospitality</p>
            <div data-hero-ctas="" className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/house"
                className="t-button group inline-flex items-center gap-3 border border-ivory/60 px-6 py-4 uppercase transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                Explore Diamond <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="t-button group inline-flex items-center gap-3 border border-gold bg-gold px-6 py-4 uppercase text-ink transition-colors duration-300 hover:bg-transparent hover:text-gold"
              >
                Plan your event <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div data-hero-banner="" className="flex items-end justify-between gap-6 border-t border-ivory/30 pt-5">
            <p className="flex items-baseline gap-4">
              <strong className="font-display text-[clamp(2.25rem,3.6vw,3.4rem)] font-normal leading-none tracking-[-0.025em] text-gold">45+ years</strong>
              <span className="t-caption uppercase text-ivory/80">of catering &amp; hospitality</span>
            </p>
            <span className="t-caption hidden uppercase text-ivory/60 md:block">Scroll ↓</span>
          </div>
        </div>
      </section>

      <AboutUsSection image={philosophy} />

      <RangeSwitcher items={range} />
      <StatisticsStrip />

      <GalleryPreview
        shots={HOME_GALLERY_SHOTS}
        cta={
          <Link
            to="/gallery"
            className="t-button group inline-flex w-full items-center justify-center gap-3 border border-ink bg-ink px-7 py-4 uppercase text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-[#161915] sm:w-auto"
          >
            <span>{HOME_GALLERY_SECTION.ctaLabel}</span>
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        }
      />

      <OccasionScene occasions={occasions} background={assetUrl(occasionBackground.url)} />

      <SignatureOfferings items={HOME_SIGNATURE_OFFERINGS} />

      <HomeVenueSection />

      <HomeFinalCta />

      <SiteFooter />
    </main>
  );
}