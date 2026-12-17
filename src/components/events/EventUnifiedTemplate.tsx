import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Clock,
  Compass,
  Expand,
  Minus,
  Plus,
  Sparkles,
  Utensils,
} from "lucide-react";
import { useCallback, useId, useMemo, useRef, useState } from "react";
import {
  EditorialTypewriterText,
  RollingMetricCounter,
} from "@/components/events/EventEditorialComponents";
import { EventLightbox } from "@/components/events/EventLightbox";
import {
  LUXURY_EASE,
  LuxuryReveal,
  MagneticControl,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import type { EventMediaAsset } from "@/lib/event-images";
import type {
  EventUnifiedTemplateData,
  TemplateHighlightPillar,
} from "@/lib/events-template-model";
import { HOME_VENUE_LOGOS } from "@/lib/home-data";
import { getSubEventDriveMedia } from "@/lib/sub-event-food-items";

const FEATURED_VENUE_IDS = [
  "jw-marriott-mumbai",
  "westin-powai",
  "hotel-sahara-star",
  "samarambh-lawn",
  "asian-banquets",
  "aamby-valley-city",
] as const;

const FEATURED_VENUES = FEATURED_VENUE_IDS.map((id) =>
  HOME_VENUE_LOGOS.find((v) => v.id === id),
).filter((v): v is (typeof HOME_VENUE_LOGOS)[number] => Boolean(v?.logo));

function PillarIcon({ icon }: { icon: TemplateHighlightPillar["icon"] }) {
  const cls = "size-6 stroke-[1.25] text-antique-gold";
  switch (icon) {
    case "utensils":
      return <Utensils className={cls} aria-hidden="true" />;
    case "clock":
      return <Clock className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    default:
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

/**
 * Architectural 9-band editorial layout for all 27 individual sub-event pages
 * (/events/:category/:sub — e.g. Engagement, Sangeet, Product Launches, Anniversaries).
 *
 * Structure:
 *  1. Asymmetric overlapping dual-photo split hero (ivory canvas + hairline pinstripe accent)
 *  2. Editorial split context + interactive 01 / 02 / 03 numbered pillars
 *  3. Warm linen culinary narrative + 4-frame staggered food strip overlapping the linen/ivory seam
 *  4. Trusted Mumbai venues & 5-star hotel partners strip (verified official logos)
 *  5. Centered warm linen mid-page enquiry callout
 *  6. Feature spotlight photo overlapped by deep obsidian architectural statement plaque
 *  7. Two-column Diamond Standard feature strip (hairline top & bottom)
 *  8. Split FAQ accordion + right tall photograph overlapped by dual antique-bronze & obsidian stat plaques
 *  9. Warm linen closing banner with animated typewriter phrase & peeking overhead culinary plate + sibling nav
 */
export function EventUnifiedTemplate({
  data,
  categorySlug = "weddings",
  occasionSlug = "sangeet",
  occasionTitle,
}: {
  data: EventUnifiedTemplateData;
  categorySlug?: string;
  occasionSlug?: string;
  occasionTitle?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [openPillarIndex, setOpenPillarIndex] = useState<number | null>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [lightboxState, setLightboxState] = useState<{
    source: "dishes" | "atmosphere";
    index: number;
  } | null>(null);

  const pillarBaseId = useId();
  const faqBaseId = useId();

  // Scroll-linked motion refs (active on both desktop and mobile)
  const heroRef = useRef<HTMLElement>(null);
  const foodBandRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLElement>(null);
  const closingRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBackY = useTransform(heroProgress, [0, 1], [0, prefersReducedMotion ? 0 : -24]);
  const heroFrontY = useTransform(heroProgress, [0, 1], [0, prefersReducedMotion ? 0 : 28]);

  const { scrollYProgress: foodProgress } = useScroll({
    target: foodBandRef,
    offset: ["start end", "end start"],
  });
  const foodOddY = useTransform(foodProgress, [0, 1], [prefersReducedMotion ? 0 : 18, prefersReducedMotion ? 0 : -18]);
  const foodEvenY = useTransform(foodProgress, [0, 1], [prefersReducedMotion ? 0 : -14, prefersReducedMotion ? 0 : 16]);

  const { scrollYProgress: spotlightProgress } = useScroll({
    target: spotlightRef,
    offset: ["start end", "end start"],
  });
  const plaqueY = useTransform(spotlightProgress, [0, 1], [prefersReducedMotion ? 0 : 18, prefersReducedMotion ? 0 : -16]);

  const { scrollYProgress: closingProgress } = useScroll({
    target: closingRef,
    offset: ["start end", "end start"],
  });
  const plateRotate = useTransform(closingProgress, [0, 1], [prefersReducedMotion ? 0 : -7, prefersReducedMotion ? 0 : 7]);

  const driveMedia = useMemo(
    () => getSubEventDriveMedia(categorySlug, occasionSlug),
    [categorySlug, occasionSlug],
  );

  const resolvedTitle =
    occasionTitle ?? data.breadcrumbs[data.breadcrumbs.length - 1]?.label ?? "Occasion";
  const categoryLabel =
    data.breadcrumbs[1]?.label ?? categorySlug.replace(/-/g, " ");

  // 4 distinct signature dishes for the staggered overlapping seam gallery (skip hero spotlight duplicate)
  const staggeredDishes = useMemo(() => {
    const distinct = driveMedia.signatureDishes.filter(
      (d) => d.src !== driveMedia.heroDishSpotlight.src,
    );
    return (distinct.length >= 4 ? distinct : driveMedia.signatureDishes).slice(0, 4);
  }, [driveMedia.heroDishSpotlight.src, driveMedia.signatureDishes]);

  const dishLightboxItems: EventMediaAsset[] = useMemo(
    () =>
      driveMedia.signatureDishes.map((dish) => ({
        src: dish.src,
        alt: dish.alt,
        caption: `${dish.name} — ${dish.note}`,
        categoryLabel: dish.courseLabel,
      })),
    [driveMedia.signatureDishes],
  );

  const atmosphereLightboxItems: EventMediaAsset[] = useMemo(
    () =>
      driveMedia.driveAtmosphere.map((frame) => ({
        src: frame.src,
        alt: frame.alt,
        caption: frame.caption,
        categoryLabel: resolvedTitle,
      })),
    [driveMedia.driveAtmosphere, resolvedTitle],
  );

  const activeLightboxItems =
    lightboxState?.source === "dishes" ? dishLightboxItems : atmosphereLightboxItems;

  const handleCloseLightbox = useCallback(() => setLightboxState(null), []);
  const handleStepLightbox = useCallback(
    (delta: number) => {
      setLightboxState((curr) => {
        if (!curr) return null;
        const len =
          curr.source === "dishes" ? dishLightboxItems.length : atmosphereLightboxItems.length;
        if (len === 0) return null;
        return {
          ...curr,
          index: (curr.index + delta + len) % len,
        };
      });
    },
    [atmosphereLightboxItems.length, dishLightboxItems.length],
  );

  // Curated distinct photographs across bands (preventing repeats)
  const spotlightPhoto = driveMedia.driveAtmosphere[0] ?? driveMedia.heroBackdrop;
  const faqPhoto =
    driveMedia.driveAtmosphere[1] ?? driveMedia.driveAtmosphere[0] ?? driveMedia.heroBackdrop;
  const closingPlateDish = useMemo(() => {
    const usedSrcs = new Set([
      driveMedia.heroDishSpotlight.src,
      ...staggeredDishes.map((d) => d.src),
    ]);
    return (
      driveMedia.signatureDishes.find((d) => !usedSrcs.has(d.src)) ??
      driveMedia.signatureDishes[driveMedia.signatureDishes.length - 1] ??
      driveMedia.heroDishSpotlight
    );
  }, [driveMedia.heroDishSpotlight, driveMedia.signatureDishes, staggeredDishes]);

  // Concise high-impact plaque statement (keeps dark architectural overlay crisp like the reference)
  const plaqueHeadline = useMemo(() => {
    const raw = data.approach.overlayStatement?.trim();
    if (raw && raw.length <= 44) return raw;
    return `Crafted around every moment of ${resolvedTitle.toLowerCase()}.`;
  }, [data.approach.overlayStatement, resolvedTitle]);

  return (
    <div className="bg-ivory text-ink">
      {/* =====================================================================
       * BAND 1: ASYMMETRIC OVERLAPPING DUAL-PHOTO SPLIT HERO
       * ===================================================================== */}
      <section
        ref={heroRef}
        data-header-theme="light"
        data-testid="sub-event-hero"
        className="bg-ivory pb-14 pt-24 text-ink md:pb-24 md:pt-36 lg:pb-28 lg:pt-40"
      >
        <div className="editorial-grid">
          {/* Quiet unboxed breadcrumb trail */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ink/55"
          >
            {data.breadcrumbs.map((item, idx) => {
              const isLast = idx === data.breadcrumbs.length - 1;
              return (
                <span key={item.label} className="inline-flex items-center gap-2">
                  {idx > 0 ? (
                    <ChevronRight className="size-3.5 text-antique-gold" aria-hidden="true" />
                  ) : null}
                  {item.to && !isLast ? (
                    <Link
                      to={item.to}
                      params={item.params as never}
                      className="transition-colors hover:text-antique-gold"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-antique-gold">{item.label}</span>
                  )}
                </span>
              );
            })}
          </nav>

          <div className="mt-8 grid items-center gap-10 md:mt-12 lg:grid-cols-12 lg:gap-14">
            {/* LEFT 6 COLS: Overlapping 2-photo editorial composition + architectural pinstripe detail */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-[540px] pb-14 pr-2 sm:pb-16 sm:pr-4 lg:mx-0">
                {/* Architectural vertical hairline accent echoing editorial print grids */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[10%] top-[10%] z-0 hidden h-20 w-16 sm:block"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to right, rgba(24,27,22,0.16) 0 1px, transparent 1px 8px)",
                  }}
                />

                {/* Back tall atmosphere photograph */}
                <motion.div
                  style={{ y: heroBackY }}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: LUXURY_EASE }}
                  className="relative z-10 w-[76%] overflow-hidden bg-linen sm:w-[70%]"
                >
                  <img
                    src={driveMedia.heroBackdrop.src}
                    alt={driveMedia.heroBackdrop.alt}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: driveMedia.heroBackdrop.objectPosition ?? "50% 45%" }}
                    className="aspect-[3/4] w-full object-cover"
                  />
                </motion.div>

                {/* Front foreground dish spotlight overlapping bottom-right */}
                <motion.div
                  style={{ y: heroFrontY }}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.78, delay: 0.12, ease: LUXURY_EASE }}
                  className="absolute bottom-0 right-0 z-20 w-[56%] border-[6px] border-ivory bg-linen shadow-[0_18px_42px_-20px_rgba(24,27,22,0.28)] sm:w-[54%] sm:border-[8px]"
                >
                  <img
                    src={driveMedia.heroDishSpotlight.src}
                    alt={driveMedia.heroDishSpotlight.alt}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/4.3] w-full object-cover"
                  />
                </motion.div>
              </div>
            </div>

            {/* RIGHT 6 COLS: Gold motif, serif display headline, crisp copy, single primary CTA */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: LUXURY_EASE }}
              className="lg:col-span-6 lg:pl-4"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-antique-gold" />
                <p className="eyebrow text-antique-gold">
                  {categoryLabel} · {resolvedTitle}
                </p>
              </div>

              <h1 className="t-h1 mt-4 text-balance text-ink md:mt-5">
                {data.hero.headline}
              </h1>

              <div className="mt-5 max-w-lg space-y-3.5 text-ink/72 md:mt-6 md:space-y-4">
                <p className="t-body">{data.hero.paragraphs[0]}</p>
                {data.hero.paragraphs[1] ? (
                  <p className="t-body hidden md:block">{data.hero.paragraphs[1]}</p>
                ) : null}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5 md:mt-9">
                <MagneticControl>
                  <Link
                    to={data.hero.cta.to}
                    search={data.hero.cta.search}
                    className="t-button group inline-flex min-h-[48px] items-center gap-3 whitespace-nowrap bg-[#735C2F] px-7 py-3.5 font-semibold text-ivory transition-colors duration-300 hover:bg-ink"
                  >
                    <span>{data.hero.cta.label}</span>
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </MagneticControl>

                <a
                  href="#occasion-signature-dishes"
                  className="inline-flex min-h-[44px] items-center border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/75 transition-colors hover:border-antique-gold hover:text-antique-gold"
                >
                  See Signature Dishes
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 2: EDITORIAL SPLIT CONTEXT + 01 / 02 / 03 NUMBERED PILLARS
       * ===================================================================== */}
      <section
        data-header-theme="light"
        data-testid="occasion-context-section"
        className="border-t border-ink/10 bg-ivory py-14 text-ink md:py-24 lg:py-28"
      >
        <div className="editorial-grid grid items-start gap-8 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 cols */}
          <div className="lg:col-span-5">
            <LuxuryReveal y={14}>
              <p className="eyebrow text-antique-gold">{data.overview.eyebrow}</p>
            </LuxuryReveal>
            <MaskedEditorialLines
              as="h2"
              text={data.overview.headline}
              maxCharsPerLine={26}
              className="t-h2 mt-3.5 text-balance text-ink md:mt-4"
            />
          </div>

          {/* Right 7 cols: Concise narrative + interactive 01. 02. 03. list */}
          <div className="lg:col-span-7">
            <LuxuryReveal delay={0.06} className="space-y-3.5 text-ink/72 md:space-y-4">
              <p className="t-body">{data.overview.paragraphs[0]}</p>
              {data.overview.paragraphs[1] ? (
                <p className="t-body hidden md:block">{data.overview.paragraphs[1]}</p>
              ) : null}
            </LuxuryReveal>

            <div className="mt-8 border-t border-ink/10 md:mt-10">
              {data.overview.items.map((item, idx) => {
                const isOpen = openPillarIndex === idx;
                const btnId = `${pillarBaseId}-btn-${idx}`;
                const panelId = `${pillarBaseId}-panel-${idx}`;

                return (
                  <div key={item.number} className="border-b border-ink/10">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenPillarIndex(isOpen ? null : idx)}
                      className="group flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors duration-200 hover:text-antique-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:py-5"
                    >
                      <span className="flex items-baseline gap-4 md:gap-5">
                        <span className="t-num font-display text-[1.15rem] text-antique-gold md:text-[1.25rem]">
                          {item.number}.
                        </span>
                        <span className="font-display text-[1.2rem] font-normal uppercase tracking-[0.06em] text-ink transition-colors duration-200 group-hover:text-antique-gold md:text-[1.35rem]">
                          {item.title}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex size-7 shrink-0 items-center justify-center text-antique-gold/80"
                      >
                        {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: LUXURY_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="t-body pb-5 pl-9 pr-4 text-ink/70 md:pb-6 md:pl-11">
                            {item.body}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 3: FULL-SCALE SERVICE BAND + STAGGERED OVERLAPPING FOOD GALLERY
       * ===================================================================== */}
      <section
        id="occasion-signature-dishes"
        ref={foodBandRef}
        data-header-theme="light"
        data-testid="occasion-food-section"
        className="relative scroll-mt-24 bg-ivory text-ink"
      >
        {/* Warm linen upper backdrop that stops partway through the staggered dish strip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[72%] border-t border-ink/10 bg-linen md:h-[70%]"
        />

        <div className="editorial-grid relative z-10 pb-12 pt-14 md:pb-20 md:pt-24 lg:pt-28">
          {/* Top 2-column narrative row */}
          <div className="grid items-start gap-7 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <LuxuryReveal y={14}>
                <p className="eyebrow text-antique-gold">{data.foodSection.eyebrow}</p>
              </LuxuryReveal>
              <MaskedEditorialLines
                as="h2"
                text={data.foodSection.headline}
                maxCharsPerLine={26}
                className="t-h2 mt-3.5 text-balance text-ink md:mt-4"
              />
            </div>

            <LuxuryReveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-3.5 text-ink/72 md:space-y-4">
                <p className="t-body">{data.foodSection.paragraphs[0]}</p>
                {data.foodSection.paragraphs[1] ? (
                  <p className="t-body hidden md:block">{data.foodSection.paragraphs[1]}</p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6 md:mt-7">
                <Link
                  to={data.foodSection.linkTo}
                  className="group inline-flex min-h-[44px] items-center gap-2 border-b border-ink pb-1 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                >
                  <span>{data.foodSection.linkLabel}</span>
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={() => setLightboxState({ source: "dishes", index: 0 })}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-antique-gold"
                >
                  <span>View all {driveMedia.signatureDishes.length} dishes</span>
                </button>
              </div>
            </LuxuryReveal>
          </div>

          {/* Staggered 4-frame culinary gallery overlapping the linen-to-ivory seam */}
          <div className="mt-10 grid grid-cols-2 items-center gap-4 sm:gap-6 md:mt-16 lg:grid-cols-4 lg:gap-7">
            {staggeredDishes.map((dish, idx) => {
              const isTall = idx === 1 || idx === 3;
              const yMotion = idx % 2 === 0 ? foodOddY : foodEvenY;

              return (
                <motion.figure
                  key={dish.id}
                  style={{ y: yMotion }}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: idx * 0.07, ease: LUXURY_EASE }}
                  className={`group m-0 flex flex-col ${isTall ? "lg:-mt-8" : "lg:mt-6"}`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      const fullIndex = driveMedia.signatureDishes.findIndex(
                        (d) => d.id === dish.id,
                      );
                      setLightboxState({
                        source: "dishes",
                        index: fullIndex >= 0 ? fullIndex : idx,
                      });
                    }}
                    aria-label={`Inspect ${dish.name}`}
                    className="relative block w-full cursor-pointer overflow-hidden bg-ink/5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <img
                      src={dish.src}
                      alt={dish.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                        isTall ? "aspect-[3/4]" : "aspect-[4/4.2]"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 flex size-8 items-center justify-center bg-ink/80 text-ivory opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <Expand className="size-3.5" />
                    </span>
                  </button>
                  <figcaption className="mt-3">
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-antique-gold">
                      {dish.courseLabel}
                    </p>
                    <p className="font-display mt-0.5 text-[1.1rem] leading-snug text-ink transition-colors duration-200 group-hover:text-antique-gold md:text-[1.25rem]">
                      {dish.name}
                    </p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 4: VERIFIED VENUES & HOTEL PARTNERS WE'VE SERVED
       * ===================================================================== */}
      <section
        data-header-theme="light"
        aria-label="Premier venues and hotels Diamond Hospitality has served"
        className="bg-ivory py-14 text-ink md:py-24"
      >
        <div className="editorial-grid">
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <LuxuryReveal y={12}>
                <p className="eyebrow text-antique-gold">VENUES & HOSPITALITY PARTNERS</p>
                <h2 className="t-h2 mt-3 text-balance text-ink">
                  Trusted across Mumbai&apos;s premier venues.
                </h2>
              </LuxuryReveal>
            </div>
            <LuxuryReveal delay={0.06} className="lg:col-span-6 lg:col-start-7">
              <p className="t-body text-ink/72">
                For more than four decades, Diamond Hospitality has served five-star hotels,
                iconic banquet lawns, heritage clubs and destination estates across Mumbai and
                beyond — bringing composed pure vegetarian service to every setting.
              </p>
            </LuxuryReveal>
          </div>

          <div className="mt-10 grid grid-cols-2 items-center gap-x-6 gap-y-8 border-t border-ink/10 pt-10 sm:grid-cols-3 lg:mt-14 lg:grid-cols-6 lg:gap-x-8">
            {FEATURED_VENUES.map((venue, idx) => (
              <motion.div
                key={venue.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: LUXURY_EASE }}
                title={venue.name}
                className="flex h-16 items-center justify-center"
              >
                <img
                  src={venue.logo}
                  alt={venue.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`max-h-12 w-auto max-w-[138px] object-contain opacity-80 transition-opacity duration-300 hover:opacity-100 ${
                    venue.invertOnLight ? "brightness-0" : ""
                  } ${venue.framedBadge ? "rounded-[3px]" : ""}`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 5: CENTERED WARM LINEN MID-PAGE ENQUIRY STRIP
       * ===================================================================== */}
      <section
        data-header-theme="light"
        className="border-y border-ink/10 bg-linen py-16 text-center text-ink md:py-24"
      >
        <div className="editorial-grid mx-auto max-w-3xl">
          <LuxuryReveal y={14}>
            <p className="eyebrow text-antique-gold">{data.midCta.eyebrow}</p>
            <h2 className="t-h2 mt-3.5 text-balance text-ink md:mt-4">
              {data.midCta.headline}
            </h2>
            <div className="mt-7 flex justify-center md:mt-9">
              <MagneticControl>
                <Link
                  to={data.midCta.cta.to}
                  search={data.midCta.cta.search}
                  className="t-button group inline-flex min-h-[48px] items-center gap-3 whitespace-nowrap bg-[#735C2F] px-8 py-3.5 font-semibold text-ivory transition-colors duration-300 hover:bg-ink"
                >
                  <span>{data.midCta.cta.label}</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticControl>
            </div>
          </LuxuryReveal>
        </div>
      </section>

      {/* =====================================================================
       * BAND 6: FEATURE SPOTLIGHT WITH OVERLAPPING OBSIDIAN STATEMENT PLAQUE
       * ===================================================================== */}
      <section
        ref={spotlightRef}
        data-header-theme="light"
        data-testid="occasion-event-gallery"
        className="bg-ivory py-16 text-ink md:py-24 lg:py-28"
      >
        <div className="editorial-grid grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left 6 cols: Photo + overlapping deep obsidian statement block */}
          <div className="relative lg:col-span-6">
            <div className="relative pb-10 sm:pb-8 sm:pr-8">
              <button
                type="button"
                onClick={() => setLightboxState({ source: "atmosphere", index: 0 })}
                aria-label={`Inspect ${spotlightPhoto.caption}`}
                className="group relative block w-full cursor-pointer overflow-hidden bg-linen text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <img
                  src={spotlightPhoto.src}
                  alt={spotlightPhoto.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/4.6] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 flex size-9 items-center justify-center bg-ink/80 text-ivory opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="size-3.5" />
                </span>
              </button>

              {/* Solid deep obsidian overlapping architectural quote plaque */}
              <motion.div
                style={{ y: plaqueY }}
                className="relative -mt-12 ml-auto w-[84%] bg-ink px-6 py-6 text-ivory shadow-[0_20px_48px_-24px_rgba(24,27,22,0.5)] sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[58%] sm:px-7 sm:py-8"
              >
                <p className="font-display text-[1.3rem] font-normal uppercase leading-[1.22] tracking-[0.04em] text-ivory sm:text-[1.45rem]">
                  {plaqueHeadline}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right 6 cols: Why Diamond narrative */}
          <div className="lg:col-span-6 lg:pl-4">
            <LuxuryReveal y={14}>
              <p className="eyebrow text-antique-gold">{data.approach.eyebrow}</p>
            </LuxuryReveal>
            <MaskedEditorialLines
              as="h2"
              text={data.approach.headline}
              maxCharsPerLine={26}
              className="t-h2 mt-3.5 text-balance text-ink md:mt-4"
            />
            <LuxuryReveal delay={0.08} className="mt-5 space-y-3.5 text-ink/72 md:mt-6 md:space-y-4">
              <p className="t-body">{data.approach.paragraphs[0]}</p>
              {data.approach.paragraphs[1] ? (
                <p className="t-body hidden md:block">{data.approach.paragraphs[1]}</p>
              ) : null}
            </LuxuryReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 7: TWO-COLUMN "THE DIAMOND STANDARD" FEATURE STRIP
       * ===================================================================== */}
      <section
        data-header-theme="light"
        className="border-y border-ink/10 bg-ivory py-14 text-ink md:py-20"
      >
        <div className="editorial-grid grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <LuxuryReveal y={12}>
              <p className="eyebrow text-antique-gold">{data.highlights.eyebrow}</p>
              <h2 className="t-h2 mt-3 text-balance text-ink">
                Make your {resolvedTitle.toLowerCase()} memorable.
              </h2>
            </LuxuryReveal>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8 lg:gap-12">
            {data.highlights.pillars.map((pillar, idx) => (
              <LuxuryReveal key={pillar.title} delay={idx * 0.08} y={14}>
                <PillarIcon icon={pillar.icon} />
                <h3 className="font-display mt-4 text-[1.25rem] font-normal uppercase tracking-[0.06em] text-ink md:text-[1.35rem]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink/70">{pillar.body}</p>
              </LuxuryReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 8: SPLIT FAQ ACCORDION + PHOTO WITH OVERLAPPING DUAL STAT PLAQUES
       * ===================================================================== */}
      <section
        data-header-theme="light"
        className="bg-ivory py-16 text-ink md:py-24 lg:py-28"
      >
        <div className="editorial-grid grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 6 cols: FAQ Accordion */}
          <div className="lg:col-span-6">
            <LuxuryReveal y={14}>
              <p className="eyebrow text-antique-gold">{data.faq.eyebrow}</p>
              <h2 className="t-h2 mt-3 text-balance text-ink">{data.faq.headline}</h2>
            </LuxuryReveal>

            <div className="mt-7 border-t border-ink/10 md:mt-9">
              {data.faq.items.slice(0, 4).map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const buttonId = `${faqBaseId}-btn-${idx}`;
                const panelId = `${faqBaseId}-panel-${idx}`;

                return (
                  <div key={item.question} className="border-b border-ink/10">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors duration-200 hover:text-antique-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:py-5"
                    >
                      <span className="flex items-start gap-3.5">
                        <span
                          aria-hidden="true"
                          className="mt-1 flex size-5 shrink-0 items-center justify-center text-antique-gold"
                        >
                          {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                        </span>
                        <span className="font-display text-[1.15rem] font-medium leading-snug text-ink md:text-[1.3rem]">
                          {item.question}
                        </span>
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          key={`${item.question}-answer`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: LUXURY_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="t-body pb-5 pl-8 pr-2 text-ink/72 md:pb-6">
                            {item.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 6 cols: Tall photo overlapped at bottom by two solid stat blocks */}
          <div className="relative lg:col-span-6">
            <div className="relative pb-6 sm:pl-6 sm:pb-12">
              <div className="overflow-hidden bg-linen">
                <img
                  src={faqPhoto.src}
                  alt={faqPhoto.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/4.3] w-full object-cover"
                />
              </div>

              {/* Dual architectural stat plaques echoing the reference olive + obsidian pair */}
              <div className="relative z-10 -mt-10 grid grid-cols-2 gap-3 sm:absolute sm:bottom-0 sm:left-0 sm:right-8 sm:mt-0 sm:gap-4">
                <LuxuryReveal
                  y={16}
                  className="bg-[#735C2F] px-5 py-6 text-ivory shadow-[0_18px_40px_-20px_rgba(24,27,22,0.38)] sm:px-7 sm:py-7"
                >
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory/80">
                    {data.faq.factLeft.label}
                  </p>
                  <p className="t-h1 mt-3 !leading-none text-ivory">
                    <RollingMetricCounter value={45} suffix="+" suffixClassName="text-ivory/90" />
                  </p>
                  <p className="mt-3 text-[12.5px] leading-snug text-ivory/85">
                    {data.faq.factLeft.caption}
                  </p>
                </LuxuryReveal>

                <LuxuryReveal
                  delay={0.08}
                  y={16}
                  className="bg-ink px-5 py-6 text-ivory shadow-[0_18px_40px_-20px_rgba(24,27,22,0.45)] sm:px-7 sm:py-7"
                >
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-gold">
                    {data.faq.factRight.label}
                  </p>
                  <p className="t-h1 mt-3 !leading-none text-ivory">
                    <RollingMetricCounter value={100} suffix="%" />
                  </p>
                  <p className="mt-3 text-[12.5px] leading-snug text-ivory/80">
                    {data.faq.factRight.caption}
                  </p>
                </LuxuryReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 9: WARM LINEN CLOSING BANNER WITH PEEKING OVERHEAD PLATE
       * ===================================================================== */}
      <section
        ref={closingRef}
        data-header-theme="light"
        className="relative overflow-hidden border-t border-ink/10 bg-linen py-16 text-ink md:py-24"
      >
        <div className="editorial-grid grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LuxuryReveal y={14}>
              <p className="eyebrow text-antique-gold">BEGIN A CONVERSATION</p>
              <h2 className="t-h2 mt-3.5 text-balance text-ink md:mt-4">
                <span className="block">Catering with care,</span>
                <span className="mt-1 block min-h-[1.18em]">
                  crafted for every{" "}
                  <EditorialTypewriterText
                    words={driveMedia.closingWords}
                    className="font-display !italic text-antique-gold underline decoration-antique-gold/45 underline-offset-4"
                    cursorClassName="bg-ink"
                  />
                </span>
              </h2>
              <p className="t-body mt-4 max-w-lg text-ink/72">{data.closing.body}</p>

              <div className="mt-7 flex flex-wrap items-center gap-5 md:mt-9">
                <MagneticControl>
                  <Link
                    to={data.closing.cta.to}
                    search={data.closing.cta.search}
                    className="t-button group inline-flex min-h-[48px] items-center gap-3 whitespace-nowrap bg-[#735C2F] px-7 py-3.5 font-semibold text-ivory transition-colors duration-300 hover:bg-ink"
                  >
                    <span>{data.closing.cta.label}</span>
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </MagneticControl>

                <Link
                  to="/menu"
                  className="inline-flex min-h-[44px] items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-antique-gold hover:text-antique-gold"
                >
                  <span>Browse full menu</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </LuxuryReveal>
          </div>

          {/* Sculptural circular culinary dish peeking gracefully from the right */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <motion.div
              style={{ rotate: plateRotate }}
              className="relative size-60 overflow-hidden rounded-full border-[10px] border-ivory bg-ivory shadow-[0_24px_60px_-24px_rgba(24,27,22,0.3)] sm:size-72 lg:-mr-16 lg:size-80"
            >
              <img
                src={closingPlateDish.src}
                alt={closingPlateDish.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quiet hairline adjacent occasion traversal strip above SiteFooter */}
      {data.footerNav.length > 0 ? (
        <nav
          aria-label="Related event pages"
          data-header-theme="light"
          className="border-t border-ink/10 bg-ivory py-7 text-ink md:py-8"
        >
          <div className="editorial-grid flex flex-wrap items-center justify-between gap-4">
            {data.footerNav.map((item) => (
              <Link
                key={`${item.direction}-${item.label}`}
                to={item.to}
                params={item.params as never}
                className={`group inline-flex min-h-[44px] items-center gap-3 transition-colors hover:text-antique-gold ${
                  item.direction === "Next" ? "ml-auto text-right" : ""
                }`}
              >
                {item.direction === "Previous" ? (
                  <ArrowLeft className="size-3.5 text-antique-gold transition-transform group-hover:-translate-x-1" />
                ) : null}
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-antique-gold">
                    {item.direction}
                  </span>
                  <span className="font-display text-lg font-medium text-ink group-hover:text-antique-gold md:text-xl">
                    {item.label}
                  </span>
                </span>
                {item.direction === "Next" ? (
                  <ArrowRight className="size-3.5 text-antique-gold transition-transform group-hover:translate-x-1" />
                ) : null}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}

      <EventLightbox
        items={activeLightboxItems}
        activeIndex={lightboxState ? lightboxState.index : null}
        onClose={handleCloseLightbox}
        onStep={handleStepLightbox}
      />
    </div>
  );
}
