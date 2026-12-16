import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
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
import { EditorialDisclosure } from "@/components/editorial-controls";
import { EventLightbox } from "@/components/events/EventLightbox";
import {
  LUXURY_EASE,
  LuxuryReveal,
  MagneticControl,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import type { EventMediaAsset } from "@/lib/event-images";
import {
  splitSubEventDishes,
  type EventUnifiedTemplateData,
  type TemplateHighlightPillar,
} from "@/lib/events-template-model";
import { getSubEventDriveMedia } from "@/lib/sub-event-food-items";
import { useClientReducedMotion } from "@/lib/use-hydrated";

function PillarIcon({ icon }: { icon: TemplateHighlightPillar["icon"] }) {
  const cls = "size-5 stroke-[1.25] text-antique-gold";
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
 * Focused 5-chapter architectural layout for all 27 sub-event pages
 * (/events/:category/:sub):
 *  1. Opening Dual-Photo Hero + direct /contact?event=...&occasion=... CTA
 *  2. Three Planning Considerations (01 / 02 / 03 interactive pillars)
 *  3. Curated Signature Dishes (initial 3-dish slice + accessible Disclosure for remaining + Lightbox)
 *  4. Documentary Atmosphere Showcase (distinct photograph + plaque + service rhythm pillars)
 *  5. Practical FAQ (4 items), clean Closing CTA & Sibling Occasion Traversal
 */
export function EventUnifiedTemplate({
  data,
  categorySlug = "weddings",
  occasionSlug = "sangeet",
  occasionTitle,
}: {
  data: EventUnifiedTemplateData;
  categorySlug?: string | undefined;
  occasionSlug?: string | undefined;
  occasionTitle?: string | undefined;
}) {
  const prefersReducedMotion = useClientReducedMotion();
  const [openPillarIndex, setOpenPillarIndex] = useState<number | null>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [lightboxState, setLightboxState] = useState<{
    source: "dishes" | "atmosphere";
    index: number;
  } | null>(null);

  const pillarBaseId = useId();
  const faqBaseId = useId();

  // Always-mounted section refs for hydration-safe scroll motion
  const heroRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBackY = useTransform(heroProgress, [0, 1], [0, prefersReducedMotion ? 0 : -20]);
  const heroFrontY = useTransform(heroProgress, [0, 1], [0, prefersReducedMotion ? 0 : 22]);

  const { scrollYProgress: spotlightProgress } = useScroll({
    target: spotlightRef,
    offset: ["start end", "end start"],
  });
  const plaqueY = useTransform(
    spotlightProgress,
    [0, 1],
    [prefersReducedMotion ? 0 : 14, prefersReducedMotion ? 0 : -14],
  );

  const driveMedia = useMemo(
    () => getSubEventDriveMedia(categorySlug, occasionSlug),
    [categorySlug, occasionSlug],
  );

  const resolvedTitle =
    occasionTitle ?? data.breadcrumbs[data.breadcrumbs.length - 1]?.label ?? "Occasion";
  const categoryLabel = data.breadcrumbs[1]?.label ?? categorySlug.replace(/-/g, " ");

  // Curated 3-dish initial slice + remaining dishes inside Disclosure (never hides lightbox access)
  const dishSlices = useMemo(
    () => splitSubEventDishes(driveMedia.signatureDishes, 3),
    [driveMedia.signatureDishes],
  );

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

  // Pick one documentary/atmosphere photo that is distinct from the hero pair
  const spotlightPhoto = useMemo(() => {
    const heroSrcs = new Set([driveMedia.heroBackdrop.src, driveMedia.heroDishSpotlight.src]);
    return (
      driveMedia.driveAtmosphere.find((frame) => !heroSrcs.has(frame.src)) ??
      driveMedia.driveAtmosphere[0] ??
      driveMedia.heroBackdrop
    );
  }, [driveMedia]);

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

  const plaqueHeadline = useMemo(() => {
    const raw = data.approach.overlayStatement?.trim();
    if (raw && raw.length <= 44) return raw;
    return `Crafted around every moment of ${resolvedTitle.toLowerCase()}.`;
  }, [data.approach.overlayStatement, resolvedTitle]);

  const renderDishCard = (
    dish: (typeof driveMedia.signatureDishes)[number],
    indexInFullList: number,
  ) => (
    <figure key={dish.id} className="group m-0 flex flex-col border border-ink/10 bg-ivory">
      <button
        type="button"
        onClick={() =>
          setLightboxState({
            source: "dishes",
            index: indexInFullList,
          })
        }
        aria-label={`Inspect ${dish.name}`}
        className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-ink/5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <img
          src={dish.src}
          alt={dish.alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="editorial-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 flex size-8 items-center justify-center bg-ink/80 text-ivory transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100"
        >
          <Expand className="size-3.5" />
        </span>
      </button>
      <figcaption className="p-4">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-antique-gold">
          {dish.courseLabel}
        </p>
        <p className="font-display mt-1 text-[1.2rem] leading-snug text-ink">{dish.name}</p>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink/68">{dish.note}</p>
      </figcaption>
    </figure>
  );

  return (
    <div className="bg-ivory text-ink">
      {/* =====================================================================
       * CHAPTER 1: OPENING ASYMMETRIC DUAL-PHOTO SPLIT HERO
       * ===================================================================== */}
      <section
        ref={heroRef}
        data-header-theme="light"
        data-testid="sub-event-hero"
        className="bg-ivory pb-12 pt-20 text-ink md:pb-20 md:pt-32 lg:pb-24 lg:pt-36"
      >
        <div className="editorial-grid">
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
                      className="inline-flex min-h-[40px] items-center transition-colors hover:text-antique-gold"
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

          <div className="mt-6 grid items-center gap-8 md:mt-10 lg:grid-cols-12 lg:gap-14">
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-[460px] pb-10 pr-2 sm:pb-14 sm:pr-4 lg:mx-0 lg:max-w-[540px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[10%] top-[10%] z-0 hidden h-20 w-16 sm:block"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to right, rgba(24,27,22,0.16) 0 1px, transparent 1px 8px)",
                  }}
                />

                <motion.div
                  style={{ y: heroBackY }}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.7, ease: LUXURY_EASE }}
                  className="relative z-10 w-[76%] overflow-hidden bg-linen sm:w-[70%]"
                >
                  <img
                    src={driveMedia.heroBackdrop.src}
                    alt={driveMedia.heroBackdrop.alt}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: driveMedia.heroBackdrop.objectPosition ?? "50% 45%" }}
                    className="aspect-[4/4.5] w-full object-cover md:aspect-[3/4]"
                  />
                </motion.div>

                <motion.div
                  style={{ y: heroFrontY }}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.78,
                    delay: prefersReducedMotion ? 0 : 0.12,
                    ease: LUXURY_EASE,
                  }}
                  className="absolute bottom-0 right-0 z-20 w-[54%] border-[6px] border-ivory bg-linen shadow-[0_18px_42px_-20px_rgba(24,27,22,0.28)] sm:w-[52%] sm:border-[8px]"
                >
                  <img
                    src={driveMedia.heroDishSpotlight.src}
                    alt={driveMedia.heroDishSpotlight.alt}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/4.2] w-full object-cover"
                  />
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: LUXURY_EASE,
              }}
              className="lg:col-span-6 lg:pl-4"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-antique-gold" />
                <p className="eyebrow text-antique-gold">
                  {categoryLabel} · {resolvedTitle}
                </p>
              </div>

              <h1 className="t-h1 mt-3.5 text-balance text-ink md:mt-5">{data.hero.headline}</h1>

              <div className="mt-4 max-w-lg space-y-3 text-ink/72 md:mt-6 md:space-y-4">
                <p className="t-body">{data.hero.paragraphs[0]}</p>
                {data.hero.paragraphs[1] ? (
                  <p className="t-body hidden md:block">{data.hero.paragraphs[1]}</p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 md:mt-8">
                <MagneticControl>
                  <Link
                    to={data.hero.cta.to}
                    search={data.hero.cta.search ?? {}}
                    className="t-button group inline-flex min-h-[48px] items-center gap-3 whitespace-nowrap bg-[#735C2F] px-7 py-3.5 font-semibold text-ivory transition-colors duration-300 hover:bg-ink"
                  >
                    <span>{data.hero.cta.label}</span>
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </MagneticControl>

                <a
                  href="#occasion-signature-dishes"
                  className="inline-flex min-h-[44px] items-center border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/75 transition-colors hover:border-antique-gold hover:text-antique-gold"
                >
                  See Curated Dishes
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * CHAPTER 2: THREE PLANNING CONSIDERATIONS (01 / 02 / 03)
       * ===================================================================== */}
      <section
        data-header-theme="light"
        data-testid="occasion-context-section"
        className="border-t border-ink/10 bg-ivory py-12 text-ink md:py-22 lg:py-24"
      >
        <div className="editorial-grid grid items-start gap-7 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <LuxuryReveal y={14}>
              <p className="eyebrow text-antique-gold">{data.overview.eyebrow}</p>
            </LuxuryReveal>
            <MaskedEditorialLines
              as="h2"
              text={data.overview.headline}
              maxCharsPerLine={26}
              className="t-h2 mt-3 text-balance text-ink md:mt-4"
            />
          </div>

          <div className="lg:col-span-7">
            <LuxuryReveal delay={0.06} className="space-y-3 text-ink/72">
              <p className="t-body">{data.overview.paragraphs[0]}</p>
            </LuxuryReveal>

            <div className="mt-6 border-t border-ink/10 md:mt-8">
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
                      className="group flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors duration-200 hover:text-antique-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:py-4"
                    >
                      <span className="flex items-baseline gap-4 md:gap-5">
                        <span className="t-num font-display text-[1.1rem] text-antique-gold md:text-[1.25rem]">
                          {item.number}.
                        </span>
                        <span className="font-display text-[1.12rem] font-normal uppercase tracking-[0.06em] text-ink transition-colors duration-200 group-hover:text-antique-gold md:text-[1.3rem]">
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
                          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: prefersReducedMotion ? 0.01 : 0.32,
                            ease: LUXURY_EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="t-body pb-4 pl-9 pr-4 text-ink/70 md:pb-5 md:pl-11">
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
       * CHAPTER 3: CURATED DISHES (3-DISH SLICE + DISCLOSURE + LIGHTBOX)
       * ===================================================================== */}
      <section
        id="occasion-signature-dishes"
        data-header-theme="light"
        data-testid="occasion-food-section"
        className="scroll-mt-24 border-t border-ink/10 bg-linen py-12 text-ink md:py-22 lg:py-24"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <LuxuryReveal y={14}>
                <p className="eyebrow text-antique-gold">{data.foodSection.eyebrow}</p>
              </LuxuryReveal>
              <MaskedEditorialLines
                as="h2"
                text={data.foodSection.headline}
                maxCharsPerLine={26}
                className="t-h2 mt-3 text-balance text-ink md:mt-4"
              />
            </div>

            <LuxuryReveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
              <p className="t-body text-ink/72">{data.foodSection.paragraphs[0]}</p>
              <div className="mt-5 flex flex-wrap items-center gap-6">
                <Link
                  to={data.foodSection.linkTo}
                  className="group inline-flex min-h-[44px] items-center gap-2 border-b border-ink pb-1 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                >
                  <span>{data.foodSection.linkLabel}</span>
                  <ArrowRight
                    className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => setLightboxState({ source: "dishes", index: 0 })}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/65 transition-colors hover:text-antique-gold"
                >
                  <span>Open dish viewer ({driveMedia.signatureDishes.length})</span>
                </button>
              </div>
            </LuxuryReveal>
          </div>

          {/* Initial 3-dish slice across all viewports */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:mt-12 lg:gap-7">
            {dishSlices.initial.map((dish, idx) => renderDishCard(dish, idx))}
          </div>

          {/* Accessible disclosure revealing the remaining dishes cleanly */}
          {dishSlices.hasOverflow ? (
            <EditorialDisclosure
              label={`Show all ${driveMedia.signatureDishes.length} curated dishes`}
              openLabel="Show fewer dishes"
              tone="light"
              className="mt-6"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-7">
                {dishSlices.overflow.map((dish, idx) =>
                  renderDishCard(dish, dishSlices.initial.length + idx),
                )}
              </div>
            </EditorialDisclosure>
          ) : null}
        </div>
      </section>

      {/* =====================================================================
       * CHAPTER 4: DOCUMENTARY ATMOSPHERE PHOTO + SERVICE RHYTHM PILLARS
       * ===================================================================== */}
      <section
        ref={spotlightRef}
        data-header-theme="light"
        data-testid="occasion-event-gallery"
        className="border-t border-ink/10 bg-ivory py-12 text-ink md:py-22 lg:py-24"
      >
        <div className="editorial-grid grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-6">
            <div className="relative pb-8 sm:pr-8">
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
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:aspect-[4/4.2]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 flex size-9 items-center justify-center bg-ink/80 text-ivory transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100"
                >
                  <Expand className="size-3.5" />
                </span>
              </button>

              <motion.div
                style={{ y: plaqueY }}
                className="relative -mt-10 ml-auto w-[86%] bg-ink px-5 py-5 text-ivory shadow-[0_20px_48px_-24px_rgba(24,27,22,0.5)] sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[58%] sm:px-7 sm:py-7"
              >
                <p className="font-display text-[1.2rem] font-normal uppercase leading-[1.22] tracking-[0.04em] text-ivory sm:text-[1.4rem]">
                  {plaqueHeadline}
                </p>
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <LuxuryReveal y={14}>
              <p className="eyebrow text-antique-gold">{data.approach.eyebrow}</p>
            </LuxuryReveal>
            <MaskedEditorialLines
              as="h2"
              text={data.approach.headline}
              maxCharsPerLine={26}
              className="t-h2 mt-3 text-balance text-ink md:mt-4"
            />
            <p className="t-body mt-4 text-ink/72">{data.approach.paragraphs[0]}</p>

            <div className="mt-7 grid grid-cols-1 gap-5 border-t border-ink/10 pt-6 sm:grid-cols-2">
              {data.highlights.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <div className="flex items-center gap-2.5">
                    <PillarIcon icon={pillar.icon} />
                    <h3 className="font-display text-[1.1rem] font-normal uppercase tracking-[0.06em] text-ink">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink/70">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * CHAPTER 5: PRACTICAL FAQ, CLOSING CTA & SIBLING OCCASIONS
       * ===================================================================== */}
      <section
        data-header-theme="light"
        className="border-t border-ink/10 bg-linen py-12 text-ink md:py-22"
      >
        <div className="editorial-grid grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <LuxuryReveal y={14}>
              <p className="eyebrow text-antique-gold">{data.faq.eyebrow}</p>
              <h2 className="t-h2 mt-3 text-balance text-ink">{data.faq.headline}</h2>
            </LuxuryReveal>

            <div className="mt-6 border-t border-ink/10">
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
                      className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors duration-200 hover:text-antique-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <span className="font-display text-[1.1rem] font-medium leading-snug text-ink md:text-[1.25rem]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex size-7 shrink-0 items-center justify-center text-antique-gold"
                      >
                        {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          key={`${item.question}-answer`}
                          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: prefersReducedMotion ? 0.01 : 0.32,
                            ease: LUXURY_EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="t-body pb-4 pr-2 text-ink/72">{item.answer}</p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-ink/15 pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="eyebrow text-antique-gold">BEGIN A CONVERSATION</p>
            <h2 className="t-h2 mt-3 text-balance text-ink">{data.closing.headline}</h2>
            <p className="t-body mt-4 text-ink/72">{data.closing.body}</p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <MagneticControl>
                <Link
                  to={data.closing.cta.to}
                  search={data.closing.cta.search ?? {}}
                  className="t-button group inline-flex min-h-[48px] items-center gap-3 whitespace-nowrap bg-[#735C2F] px-7 py-3.5 font-semibold text-ivory transition-colors duration-300 hover:bg-ink"
                >
                  <span>{data.closing.cta.label}</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticControl>

              <Link
                to="/menu"
                className="inline-flex min-h-[44px] items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-antique-gold hover:text-antique-gold"
              >
                <span>Browse full menu</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {data.footerNav.length > 0 ? (
        <nav
          aria-label="Related event pages"
          data-header-theme="light"
          className="border-t border-ink/10 bg-ivory py-6 text-ink md:py-8"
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
                  <ArrowLeft
                    className="size-3.5 text-antique-gold transition-transform group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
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
                  <ArrowRight
                    className="size-3.5 text-antique-gold transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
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
