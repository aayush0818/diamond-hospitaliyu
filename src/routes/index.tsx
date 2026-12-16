import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { assetUrl } from "@/lib/asset-url";
import { useIsInView } from "@/lib/use-in-view-observer";
import heroVideo from "@/assets/diamond-hero-web.mp4";
import heroVideoWebm from "@/assets/diamond-hero-web.webm";
import heroPoster from "@/assets/diamond-hero-web-poster.jpg";
import { RangeSwitcher } from "@/components/home-scenes";
import {
  AboutUsSection,
  DiamondLoader,
  GalleryPreview,
  StatisticsStrip,
} from "@/components/home-refinements";
import { SignatureOfferings } from "@/components/signature-offerings";
import { HomeFinalCta, HomeVenueSection } from "@/components/home-venues";
import {
  HOME_GALLERY_SECTION,
  HOME_GALLERY_SHOTS,
  HOME_HERO_COPY,
  HOME_RANGE_ITEMS,
  HOME_SIGNATURE_OFFERINGS,
} from "@/lib/home-data";
import diamondLogo from "@/assets/diamond-hospitality-logo.png.asset.json";
import { SiteFooter, SiteHeader } from "@/components/site";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";

const officialLoaderPhoto = DRIVE_PHOTOS.goldenLanternBrassChafers;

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
    tag: "01 / Multi-Day Celebrations",
    body: "A multi-part celebration held together by menus, timings and service that feel effortless.",
    image: "/assets/aistudio/image_c36b1034.png",
    objectPosition: "50% 44%",
  },
  {
    title: "Corporate",
    tag: "02 / Executive & Summits",
    body: "Clear planning, disciplined service and food that gives a working room energy.",
    image: "/assets/aistudio/image_4802a604.png",
    objectPosition: "50% 52%",
  },
  {
    title: "Private",
    tag: "03 / Intimate Dining",
    body: "An intimate table with the attention usually reserved for a much larger room.",
    image: "/assets/aistudio/image_0ad0ac3d.png",
    objectPosition: "50% 62%",
  },
  {
    title: "Community",
    tag: "04 / Cultural Gatherings",
    body: "Generous food and considered flow for gatherings built around belonging.",
    image: "/assets/aistudio/image_124d1d06.png",
    objectPosition: "50% 46%",
  },
  {
    title: "Large Scale",
    tag: "05 / Galas & Conventions",
    body: "Teams, kitchens and service systems designed to move as one.",
    image: "/assets/aistudio/image_f5477ae9.png",
    objectPosition: "50% 56%",
  },
  {
    title: "Destinations",
    tag: "06 / Palaces & Resorts",
    body: "Multi-day hospitality that travels cleanly across palaces, resorts and heritage settings.",
    image: "/assets/aistudio/image_147fcc2c.png",
    objectPosition: "50% 38%",
  },
];

function Home() {
  const pageRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLElement>(null);

  const [activeEventIndex, setActiveEventIndex] = useState(0);
  const heroInView = useIsInView(heroRef, { rootMargin: "100px 0px", initialValue: true });

  // Video play/pause observer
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

  // Awwwards-grade GSAP Choreography with strict Desktop vs Mobile separation
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // 1. Masked Hero Headline Entrance (GPU-only transform)
      gsap.fromTo(
        "[data-hero-line-inner]",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.12,
          ease: "power4.out",
          delay: 0.25,
        }
      );

      gsap.fromTo(
        "[data-hero-meta]",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.55,
        }
      );

      // 2. Desktop-only Pinned Horizontal Occasion Gallery + Subtle Video Parallax
      mm.add("(min-width: 768px)", () => {
        if (videoRef.current && heroRef.current) {
          gsap.to(videoRef.current, {
            scale: 1.08,
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        const section = horizontalSectionRef.current;
        const track = horizontalTrackRef.current;
        if (section && track) {
          const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 120);
          gsap.to(track, {
            x: getScrollAmount,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
              end: () => `+=${Math.abs(getScrollAmount())}`,
            },
          });
        }

        // Smooth section reveal rhythm
        gsap.utils.toArray<HTMLElement>("[data-reveal-chapter]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 82%",
                once: true,
              },
            }
          );
        });
      });
    }, pageRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <main ref={pageRef} className="bg-ivory text-ink selection:bg-gold selection:text-ink">
      <DiamondLoader logo={assetUrl(diamondLogo.url)} image={officialLoaderPhoto} />

      {/* =====================================================================
          CHAPTER 1: EDITORIAL FULL-BLEED HERO (Bottom-anchored asymmetry)
         ===================================================================== */}
      <section
        ref={heroRef}
        data-hero-handoff=""
        className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-ink text-ivory"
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
          className="transform-gpu absolute inset-0 h-full w-full object-cover will-change-transform motion-reduce:hidden"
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

        {/* Cinema vignette so video breathes in the center */}
        <div className="pointer-events-none absolute inset-0 bg-ink/35" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%] bg-[linear-gradient(to_top,var(--ink)_8%,transparent)] opacity-90" />

        <SiteHeader />

        {/* Bottom-Anchored Editorial Split (Replaces crowded center stack) */}
        <div
          data-hero-content=""
          className="editorial-grid relative z-10 mt-auto flex flex-col justify-end pb-24 pt-32 md:pb-10"
        >
          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-8">
              <p data-hero-meta="" className="eyebrow mb-4 text-gold">
                Diamond Hospitality · Est. 1979
              </p>
              <h1 className="display-xl max-w-4xl">
                {HOME_HERO_COPY.headlineLines.map((line) => (
                  <span key={line} data-hero-line="" className="block overflow-hidden pb-[0.08em]">
                    <span data-hero-line-inner="" className="transform-gpu block">
                      {line}
                    </span>
                  </span>
                ))}
              </h1>
            </div>

            <div data-hero-meta="" className="flex flex-col justify-between md:col-span-4 md:pb-2">
              <p className="t-lead max-w-md text-ivory/80">{HOME_HERO_COPY.supporting}</p>
              <div className="mt-6 hidden items-center gap-4 md:flex">
                <Link
                  to="/contact"
                  className="t-button group inline-flex min-h-[48px] items-center justify-center gap-3 border border-gold bg-gold px-6 py-3.5 uppercase text-ink transition-colors duration-300 hover:bg-transparent hover:text-gold"
                >
                  Plan your event
Our House
{/* Minimalist Heritage Hairline Bar */}


45+ Years

Culinary Craft & Orchestration



Scroll to explore ↓


{/* =====================================================================
CHAPTER 2: HERITAGE & PROOF (Generous breathing room)
===================================================================== */}





{/* =====================================================================
CHAPTER 3: OCCASIONS (Desktop Horizontal Pinned Track / Mobile Native Snap)
===================================================================== */}
Curated Formats
Every scale, one standard.
{/* Desktop: GSAP Horizontal Track | Mobile: 120fps CSS Scroll-Snap */}

{events.map((event, idx) => (
<article
key={event.title}
onClick={() => setActiveEventIndex(idx)}
className="group relative w-[82vw] shrink-0 snap-center overflow-hidden border border-ivory/15 bg-ivory/[0.03] md:w-[34vw] lg:w-[28vw]"
>

<img
src={event.image}
alt={event.title}
loading="lazy"
style={{ objectPosition: event.objectPosition }}
className="transform-gpu h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
/>


{event.tag}

{event.title}
{event.body}
))}
{/* =====================================================================
CHAPTER 4: CULINARY RANGE & SIGNATURE OFFERINGS (Grouped cleanly)
===================================================================== */}





{/* =====================================================================
CHAPTER 5: VISUAL ARCHIVE, VENUES & FINAL INVITATION
===================================================================== */}

<GalleryPreview
shots={HOME_GALLERY_SHOTS}
cta={
}
/>
{/* =====================================================================
MOBILE THUMB-ZONE STICKY ACTION BAR (Zero clutter, 48px tap targets)
===================================================================== */}

{!heroInView && (
<motion.div
initial={{ y: 80, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
exit={{ y: 80, opacity: 0 }}
transition={{ type: "spring", stiffness: 380, damping: 32 }}
className="fixed inset-x-0 bottom-0 z-40 border-t border-ivory/15 bg-ink/90 px-4 py-3 backdrop-blur-md md:hidden"
>
Explore
Plan Your Event
</motion.div>
)}


);
}