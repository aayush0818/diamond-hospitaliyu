import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { assetUrl } from "@/lib/asset-url";
import { useIsInView } from "@/lib/use-in-view-observer";
import heroVideo from "@/assets/diamond-hero-web.mp4";
import heroVideoWebm from "@/assets/diamond-hero-web.webm";
import heroPoster from "@/assets/diamond-hero-web-poster.jpg";
import { OccasionScene, RangeSwitcher } from "@/components/home-scenes";
import {
  AboutUsSection,
  DiamondLoader,
  GalleryPreview,
  StatisticsStrip,
} from "@/components/home-refinements";
import { SignatureOfferings } from "@/components/signature-offerings";
import { HomeFinalCta, HomeVenueSection } from "@/components/home-venues";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import {
  HOME_GALLERY_SECTION,
  HOME_GALLERY_SHOTS,
  HOME_HERO_COPY,
  HOME_RANGE_ITEMS,
  HOME_SIGNATURE_OFFERINGS,
} from "@/lib/home-data";
import diamondLogo from "@/assets/diamond-hospitality-logo.png.asset.json";
import { SiteFooter, SiteHeader } from "@/components/site";

const officialLoaderPhoto =
  "/images/diamond/official/thematic-events/chandelier-pavilion-dining.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Diamond Hospitality | Catering with a Sense of Occasion" },
      {
        name: "description",
        content:
          "45+ years of bringing exceptional food and thoughtful service to life's most meaningful celebrations.",
      },
      { property: "og:title", content: "Diamond Hospitality | Catering with a Sense of Occasion" },
      {
        property: "og:description",
        content:
          "45+ years of bringing exceptional food and thoughtful service to life's most meaningful celebrations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const events = [
  {
    title: "Weddings",
    body: "A multi-part celebration held together by menus, timings and service that feel effortless.",
    image: "/assets/aistudio/image_c36b1034.png",
    objectPosition: "50% 44%",
    imageClassName: "scale-[1.08]",
  },
  {
    title: "Corporate",
    body: "Clear planning, disciplined service and food that gives a working room energy.",
    image: "/assets/aistudio/image_4802a604.png",
    objectPosition: "50% 52%",
  },
  {
    title: "Private",
    body: "An intimate table with the attention usually reserved for a much larger room.",
    image: "/assets/aistudio/image_0ad0ac3d.png",
    objectPosition: "50% 62%",
  },
  {
    title: "Community",
    body: "Generous food and considered flow for gatherings built around belonging.",
    image: "/assets/aistudio/image_124d1d06.png",
    objectPosition: "50% 46%",
  },
  {
    title: "Large Scale",
    body: "Teams, kitchens and service systems designed to move as one.",
    image: "/assets/aistudio/image_f5477ae9.png",
    objectPosition: "50% 56%",
  },
  {
    title: "Destinations",
    body: "Multi-day hospitality that travels cleanly across palaces, resorts and heritage settings.",
    image: "/assets/aistudio/image_147fcc2c.png",
    objectPosition: "50% 38%",
  },
];

function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroInView = useIsInView(heroRef, { rootMargin: "100px 0px", initialValue: true });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    if (heroInView) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [heroInView]);

  return (
    <main className="bg-ivory text-ink">
      <DiamondLoader logo={assetUrl(diamondLogo.url)} image={officialLoaderPhoto} />

      <section
        ref={heroRef}
        data-hero-handoff=""
        className="relative min-h-[100svh] overflow-hidden bg-ink text-ivory md:min-h-screen"
      >
        <video
          ref={videoRef}
          data-hero-image=""
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={heroPoster}
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
        >
          <source src={heroVideoWebm} type="video/webm" />
          <source src={heroVideo} type="video/mp4" />
        </video>
        <img
          src={heroPoster}
          alt="A Diamond Hospitality celebration"
          fetchPriority="high"
          className="absolute inset-0 hidden h-full w-full object-cover motion-reduce:block"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(to_top,var(--ink),transparent)] opacity-70" />
        <SiteHeader />

        <div
          data-hero-content=""
          className="editorial-grid relative flex min-h-[100svh] flex-col justify-between pb-6 pt-24 md:min-h-screen md:pb-8 md:pt-36"
        >
          <div />
          <div className="py-6 text-center md:py-0">
            <h1 className="display-xl mx-auto max-w-5xl">
              {HOME_HERO_COPY.headlineLines.map((line) => (
                <span key={line} data-hero-line="" className="block overflow-hidden pb-[.06em]">
                  <span className="block">{line}</span>
                </span>
              ))}
            </h1>
            <p className="t-lead mx-auto mt-5 max-w-[640px] text-ivory/85 md:mt-7">
              {HOME_HERO_COPY.supporting}
            </p>
            <p className="eyebrow mt-5 text-gold md:mt-6">Diamond Hospitality</p>
            <div
              data-hero-ctas=""
              className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 md:mt-10"
            >
              <Link
                to="/house"
                className="t-button group inline-flex min-h-[48px] w-full items-center justify-center gap-3 border border-ivory/60 px-6 py-3.5 uppercase transition-colors duration-300 hover:border-gold hover:text-gold sm:w-auto sm:py-4"
              >
                Explore Diamond{" "}
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="t-button group inline-flex min-h-[48px] w-full items-center justify-center gap-3 border border-gold bg-gold px-6 py-3.5 uppercase text-ink transition-colors duration-300 hover:bg-transparent hover:text-gold sm:w-auto sm:py-4"
              >
                Plan your event{" "}
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div
            data-hero-banner=""
            className="flex items-end justify-between gap-4 border-t border-ivory/30 pt-4 md:gap-6 md:pt-5"
          >
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 md:gap-4">
              <strong className="font-display text-[clamp(2rem,3.6vw,3.4rem)] font-normal leading-none tracking-[-0.025em] text-gold">
                45+ years
              </strong>
              <span className="t-caption uppercase text-ivory/80">
                of catering &amp; hospitality
              </span>
            </p>
            <span className="t-caption hidden uppercase text-ivory/60 md:block">Scroll ↓</span>
          </div>
        </div>
      </section>

      <AboutUsSection image={DRIVE_PHOTOS.qawaliLanternDetail} />

      <RangeSwitcher items={HOME_RANGE_ITEMS} />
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

      <OccasionScene occasions={events} background="/assets/aistudio/image_3346f9b0.png" />

      <SignatureOfferings items={HOME_SIGNATURE_OFFERINGS} />

      <HomeVenueSection />

      <HomeFinalCta />

      <SiteFooter />
    </main>
  );
}
