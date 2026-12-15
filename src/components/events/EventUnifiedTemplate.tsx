import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Clock,
  Compass,
  Expand,
  Plus,
  Sparkles,
  Utensils,
} from "lucide-react";
import { useCallback, useId, useMemo, useState } from "react";
import {
  EditorialTypewriterText,
  RollingMetricCounter,
} from "@/components/events/EventEditorialComponents";
import { EventLightbox } from "@/components/events/EventLightbox";
import {
  CurtainImage,
  EditorialMediaPlate,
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
import { getSubEventDriveMedia, type DishCourseGroup } from "@/lib/sub-event-food-items";

function PillarIcon({ icon }: { icon: TemplateHighlightPillar["icon"] }) {
  const cls = "size-6 stroke-[1.35] text-antique-gold";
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

const DISH_COURSE_TABS: readonly { id: "all" | DishCourseGroup; label: string }[] = [
  { id: "all", label: "All Signature Dishes" },
  { id: "starters", label: "Starters & Live Counters" },
  { id: "mains", label: "Mains & Sharing Tables" },
  { id: "sweets", label: "Sweets & Pours" },
];

/**
 * Awwwards-tier food-forward sub-event editorial architecture for all 27
 * individual occasion pages (/events/:category/:sub).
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
  const [activeDishFilter, setActiveDishFilter] = useState<"all" | DishCourseGroup>("all");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [lightboxState, setLightboxState] = useState<{
    source: "dishes" | "atmosphere";
    index: number;
  } | null>(null);

  const faqBaseId = useId();

  const driveMedia = useMemo(
    () => getSubEventDriveMedia(categorySlug, occasionSlug),
    [categorySlug, occasionSlug],
  );

  const resolvedTitle =
    occasionTitle ?? data.breadcrumbs[data.breadcrumbs.length - 1]?.label ?? "Occasion";

  const visibleDishes = useMemo(() => {
    if (activeDishFilter === "all") return driveMedia.signatureDishes;
    return driveMedia.signatureDishes.filter((dish) => dish.courseGroup === activeDishFilter);
  }, [activeDishFilter, driveMedia.signatureDishes]);

  const dishLightboxItems: EventMediaAsset[] = useMemo(
    () =>
      visibleDishes.map((dish) => ({
        src: dish.src,
        alt: dish.alt,
        caption: `${dish.name} — ${dish.note}`,
        categoryLabel: dish.courseLabel,
      })),
    [visibleDishes],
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

  const closingFeaturePhoto = driveMedia.driveAtmosphere[0] ?? driveMedia.heroBackdrop;

  return (
    <div className="bg-ivory text-ink">
      {/* =====================================================================
       * BAND 1: AIRY NEGATIVE-SPACE EDITORIAL HERO (GOOD FOOD CONCEPTS STYLE)
       * ===================================================================== */}
      <section
        data-header-theme="light"
        data-testid="sub-event-hero"
        className="bg-ivory pb-16 pt-32 text-ink md:pb-24 md:pt-40 lg:pt-44"
      >
        <div className="editorial-grid">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ink/52"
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

          <div className="mt-10 grid items-end gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: LUXURY_EASE }}
              className="lg:col-span-7"
            >
              <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
                <span aria-hidden="true" className="h-px w-8 bg-antique-gold/75" />
                <span>{categorySlug.replace("-", " ").toUpperCase()}</span>
              </p>
              <h1 className="t-h1 mt-5 text-balance text-ink">
                {data.hero.headline}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: LUXURY_EASE }}
              className="lg:col-span-4 lg:col-start-9 lg:pb-1"
            >
              <p className="t-lead text-ink/72">{data.hero.paragraphs[0] ?? ""}</p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <MagneticControl>
                  <Link
                    to={data.hero.cta.to}
                    search={data.hero.cta.search}
                    className="t-button group inline-flex min-h-[48px] items-center gap-3.5 bg-ink px-7 py-3.5 font-semibold text-ivory transition-colors duration-300 hover:bg-antique-gold"
                  >
                    <span>{data.hero.cta.label}</span>
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </MagneticControl>
                <a
                  href="#occasion-signature-dishes"
                  className="inline-flex min-h-[44px] items-center border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/75 transition-colors hover:border-antique-gold hover:text-antique-gold"
                >
                  View Menu Notes
                </a>
              </div>
            </motion.div>
          </div>

          {/* Generous negative space leading into a wide, unframed editorial hero plate */}
          <div className="mt-14 md:mt-20 lg:mt-24">
            <CurtainImage
              src={driveMedia.heroBackdrop.src}
              alt={driveMedia.heroBackdrop.alt}
              objectPosition={driveMedia.heroBackdrop.objectPosition ?? "50% 45%"}
              priority
              className="aspect-[16/10] w-full sm:aspect-[16/9]"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 2A: 4:5 PORTRAIT CULINARY ARCHIVE SHOWCASE
       * ===================================================================== */}
      <section
        id="occasion-signature-dishes"
        data-header-theme="light"
        data-testid="occasion-food-section"
        className="scroll-mt-24 border-t border-ink/10 bg-linen py-24 text-ink md:py-32"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <LuxuryReveal y={14}>
                <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
                  <span aria-hidden="true" className="h-px w-8 bg-antique-gold/70" />
                  <span>ON THE TABLE</span>
                </p>
              </LuxuryReveal>
              <MaskedEditorialLines
                as="h2"
                text={`Signature food crafted for ${resolvedTitle.toLowerCase()}.`}
                maxCharsPerLine={28}
                className="t-h2 mt-3.5 text-balance text-ink"
              />
            </div>
            {data.hero.paragraphs[1] ? (
              <LuxuryReveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
                <p className="t-body text-ink/70">{data.hero.paragraphs[1]}</p>
              </LuxuryReveal>
            ) : null}
          </div>

          <div
            role="tablist"
            aria-label={`Filter signature food items for ${resolvedTitle}`}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-ink/10"
          >
            {DISH_COURSE_TABS.map((tab) => {
              const isSelected = activeDishFilter === tab.id;
              const count =
                tab.id === "all"
                  ? driveMedia.signatureDishes.length
                  : driveMedia.signatureDishes.filter((d) => d.courseGroup === tab.id).length;

              if (count === 0) return null;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDishFilter(tab.id)}
                  className={`relative cursor-pointer pb-3.5 text-[11.5px] uppercase tracking-[0.15em] transition-colors duration-200 ${
                    isSelected ? "font-semibold text-ink" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="t-num ml-2 text-[11px] text-antique-gold">
                    {String(count).padStart(2, "0")}
                  </span>
                  {isSelected ? (
                    <motion.span
                      layoutId={`sub-dish-filter-${categorySlug}-${occasionSlug}`}
                      transition={{ duration: 0.34, ease: LUXURY_EASE }}
                      className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-antique-gold"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeDishFilter}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, ease: LUXURY_EASE }}
            className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleDishes.map((dish, idx) => (
              <figure key={dish.id} className="group m-0 flex flex-col">
                <div className="mb-3 flex items-baseline justify-between gap-3 border-b border-ink/10 pb-2 text-[10.5px] uppercase tracking-[0.16em]">
                  <span className="t-num font-medium text-antique-gold">
                    FIG. {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate text-ink/55">{dish.courseLabel}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxState({ source: "dishes", index: idx })}
                  aria-label={`View ${dish.name} closer`}
                  className="relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <CurtainImage
                    src={dish.src}
                    alt={dish.alt}
                    delay={(idx % 3) * 0.05}
                    className="aspect-[4/5] w-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 flex size-9 items-center justify-center bg-ink/80 text-ivory opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Expand className="size-3.5" />
                  </span>
                </button>

                <figcaption className="mt-4 pt-1">
                  <h3 className="font-display text-[1.55rem] font-normal leading-snug text-ink transition-colors duration-300 group-hover:text-antique-gold">
                    {dish.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink/70">{dish.note}</p>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 2B: MOODY OBSIDIAN SIGNATURE MENUS CHAPTER
       * ===================================================================== */}
      <section
        data-header-theme="dark"
        className="border-t border-ivory/15 bg-ink py-28 text-ivory md:py-36"
      >
        <div className="editorial-grid grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <LuxuryReveal y={14}>
              <p className="eyebrow inline-flex items-center gap-3 text-gold">
                <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
                <span>SIGNATURE MENUS</span>
              </p>
            </LuxuryReveal>
            <MaskedEditorialLines
              as="h2"
              text={data.foodSection.headline}
              maxCharsPerLine={26}
              className="t-h2 mt-4 text-balance text-ivory"
            />
            <LuxuryReveal delay={0.1} className="mt-9">
              <Link
                to={data.foodSection.linkTo}
                className="group inline-flex items-center gap-2.5 border-b border-gold/55 pb-1 text-[11.5px] font-medium uppercase tracking-[0.16em] text-gold transition-colors hover:border-ivory hover:text-ivory"
              >
                <span>{data.foodSection.linkLabel}</span>
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </LuxuryReveal>
          </div>

          <LuxuryReveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-4 text-ivory/78">
              <p className="t-body">{data.foodSection.paragraphs[0]}</p>
              {data.foodSection.paragraphs[1] ? (
                <p className="t-body">{data.foodSection.paragraphs[1]}</p>
              ) : null}
            </div>

            <div className="mt-12 border-t border-ivory/15">
              {data.foodSection.tiles.map((tile) => (
                <Link
                  key={tile.id}
                  to={tile.to ?? "/menu"}
                  params={tile.params as never}
                  hash={tile.hash}
                  className="group flex items-baseline justify-between gap-6 border-b border-ivory/15 py-6 transition-colors"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="t-num text-xs text-gold">{tile.number}</span>
                    <div>
                      <h3 className="font-display text-2xl font-normal text-ivory transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-gold md:text-[1.75rem]">
                        {tile.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ivory/65">
                        {tile.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              ))}
            </div>
          </LuxuryReveal>
        </div>
      </section>

      {/* =====================================================================
       * BAND 3: CENTERED EDITORIAL TYPEWRITER INTERLUDE
       * ===================================================================== */}
      <section
        data-header-theme="light"
        className="border-t border-ink/10 bg-linen py-28 text-center text-ink md:py-36"
      >
        <div className="editorial-grid mx-auto max-w-4xl">
          <LuxuryReveal>
            <div className="flex items-center justify-center gap-4">
              <span aria-hidden="true" className="h-px w-10 bg-antique-gold/45" />
              <span aria-hidden="true" className="size-1.5 rotate-45 bg-antique-gold" />
              <span aria-hidden="true" className="h-px w-10 bg-antique-gold/45" />
            </div>

            <p className="eyebrow mt-6 text-antique-gold">A WORLD OF FLAVOURS</p>

            <h2 className="t-h2 mt-5 text-balance text-ink">
              <span className="block">Explore menus shaped around your</span>
              <span className="mt-1 block min-h-[1.18em]">
                <EditorialTypewriterText
                  words={driveMedia.closingWords}
                  className="font-display !italic text-antique-gold"
                  cursorClassName="bg-ink"
                />
              </span>
            </h2>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              <MagneticControl>
                <Link
                  to="/menu"
                  className="t-button group inline-flex min-h-[48px] items-center gap-3 bg-ink px-8 py-3.5 font-semibold text-ivory transition-colors duration-300 hover:bg-antique-gold"
                >
                  <span>Explore Full Menu</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticControl>
            </div>
          </LuxuryReveal>
        </div>
      </section>

      {/* =====================================================================
       * BAND 4: EDITORIAL PACING + STAGGERED 3:4 & 16:9 ATMOSPHERE MOSAIC
       * ===================================================================== */}
      <section
        data-header-theme="light"
        data-testid="occasion-event-gallery"
        className="border-t border-ink/10 bg-ivory py-24 text-ink md:py-32"
      >
        <div className="editorial-grid">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <LuxuryReveal y={14}>
                <p className="eyebrow text-antique-gold">{data.approach.eyebrow}</p>
              </LuxuryReveal>
              <MaskedEditorialLines
                as="h2"
                text={data.approach.headline}
                maxCharsPerLine={26}
                className="t-h2 mt-3.5 text-balance text-ink"
              />
              <LuxuryReveal delay={0.08}>
                <p className="t-body mt-5 text-ink/70">{data.approach.paragraphs[1]}</p>
              </LuxuryReveal>
            </div>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-7 lg:gap-12">
              {data.highlights.pillars.map((pillar) => (
                <LuxuryReveal key={pillar.title} className="border-t border-ink/10 pt-6">
                  <PillarIcon icon={pillar.icon} />
                  <h3 className="font-display mt-5 text-2xl font-medium leading-snug text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink/70">{pillar.body}</p>
                </LuxuryReveal>
              ))}
            </div>
          </div>

          <div
            data-testid="occasion-context-section"
            className="mt-16 grid grid-cols-1 gap-8 border-y border-ink/10 py-12 md:grid-cols-3 lg:gap-12"
          >
            {data.overview.items.map((item) => (
              <div key={item.number}>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-antique-gold">
                  {item.number} · {item.title}
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink/70">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 md:mt-20">
            <LuxuryReveal className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-antique-gold">{data.eventGallery.eyebrow}</p>
                <h2 className="t-h3 mt-2 text-balance text-ink">{data.eventGallery.headline}</h2>
              </div>
              <Link
                to={data.eventGallery.linkTo}
                className="group inline-flex items-center gap-2.5 border-b border-ink/30 pb-1 text-[11.5px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
              >
                <span>{data.eventGallery.linkLabel}</span>
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </LuxuryReveal>

            {/* Staggered alternating 3:4 portraits & 16:9 banquet horizontals */}
            <div className="mt-12 grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-10">
              {driveMedia.driveAtmosphere.map((frame, idx) => {
                const isWide = idx % 2 === 1;
                const colClass = isWide ? "md:col-span-7" : "md:col-span-5";
                const aspectClass = isWide ? "aspect-[16/9]" : "aspect-[3/4]";

                return (
                  <figure
                    key={`${frame.src}-${idx}`}
                    className={`group m-0 flex flex-col ${colClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxState({ source: "atmosphere", index: idx })}
                      aria-label={`View ${frame.caption} larger`}
                      className="relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                    >
                      <CurtainImage
                        src={frame.src}
                        alt={frame.alt}
                        delay={(idx % 2) * 0.08}
                        className={`w-full ${aspectClass}`}
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-4 top-4 flex size-9 items-center justify-center bg-ink/80 text-ivory opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Expand className="size-3.5" />
                      </span>
                    </button>
                    <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-ink/10 pt-2.5 text-[11px] uppercase tracking-[0.14em] text-ink/60">
                      <span className="t-num shrink-0 font-medium text-antique-gold">
                        FIG. {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate text-right normal-case tracking-normal text-[13.5px] text-ink/72">
                        {frame.caption}
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>

        <EventLightbox
          items={activeLightboxItems}
          activeIndex={lightboxState ? lightboxState.index : null}
          onClose={handleCloseLightbox}
          onStep={handleStepLightbox}
        />
      </section>

      {/* =====================================================================
       * BAND 5A: OBSIDIAN PROOF STRIP
       * ===================================================================== */}
      <section data-header-theme="dark" className="border-y border-ivory/15 bg-ink text-ivory">
        <div className="editorial-grid grid divide-y divide-ivory/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="py-16 md:px-10 md:py-24 md:first:pl-0">
            <p className="eyebrow text-gold">{data.faq.factLeft.label}</p>
            <p className="font-display mt-5 text-[clamp(3.75rem,6vw,5.75rem)] leading-[0.92] tracking-[-0.03em] text-ivory">
              <RollingMetricCounter value={45} suffix="+" />
            </p>
            <p className="mt-4 max-w-xs text-[15.5px] leading-relaxed text-ivory/74">
              {data.faq.factLeft.caption}
            </p>
          </div>

          <div className="py-16 md:px-10 md:py-24">
            <p className="eyebrow text-gold">{data.faq.factRight.label}</p>
            <p className="font-display mt-5 text-[clamp(3.75rem,6vw,5.75rem)] leading-[0.92] tracking-[-0.03em] text-ivory">
              <RollingMetricCounter value={100} suffix="%" />
            </p>
            <p className="mt-4 max-w-xs text-[15.5px] leading-relaxed text-ivory/74">
              {data.faq.factRight.caption}
            </p>
          </div>

          <div className="flex flex-col justify-between py-16 md:py-24 md:pl-10">
            <div>
              <p className="eyebrow text-gold">The Kitchen Standard</p>
              <p className="font-display !italic mt-5 text-[clamp(1.75rem,2.4vw,2.35rem)] leading-[1.2] text-ivory">
                Pure vegetarian craft, composed fresh on site.
              </p>
            </div>
            <p className="mt-5 text-[15.5px] leading-relaxed text-ivory/72">
              Jain, Satvik, heritage Indian & global live stations tailored around your brief.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 5B: CLEAN 4/8 SPLIT FAQ
       * ===================================================================== */}
      <section data-header-theme="light" className="bg-ivory py-24 text-ink md:py-32">
        <div className="editorial-grid grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <LuxuryReveal className="lg:sticky lg:top-28 lg:col-span-4">
            <p className="eyebrow text-antique-gold">{data.faq.eyebrow}</p>
            <MaskedEditorialLines
              as="h2"
              text={data.faq.headline}
              maxCharsPerLine={24}
              className="t-h2 mt-3.5 text-balance text-ink"
            />
            <p className="t-body mt-5 text-ink/70">
              Share your venue, timing, and dietary preferences — our team can walk you through
              sample menus for {resolvedTitle.toLowerCase()}.
            </p>
            <div className="mt-7">
              <Link
                to={data.hero.cta.to}
                search={data.hero.cta.search}
                className="group inline-flex items-center gap-2.5 border-b border-ink/25 pb-1 text-[11.5px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
              >
                <span>Speak with our team</span>
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </LuxuryReveal>

          <div className="border-t border-ink/10 lg:col-span-8">
            {data.faq.items.map((item, idx) => {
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
                    className="flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-antique-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <span className="font-display text-xl font-medium leading-snug text-ink md:text-[1.4rem]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                      className="flex size-8 shrink-0 items-center justify-center text-antique-gold"
                    >
                      <Plus className="size-4" aria-hidden="true" />
                    </motion.span>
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
                        transition={{ duration: 0.34, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="t-body pb-6 pr-8 text-ink/72">{item.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
       * BAND 5C: LUMINOUS SPLIT CLOSING BAND
       * ===================================================================== */}
      <section
        data-header-theme="light"
        className="border-t border-ink/10 bg-linen py-24 text-ink md:py-32"
      >
        <div className="editorial-grid grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <LuxuryReveal y={14}>
              <p className="eyebrow text-antique-gold">PLAN YOUR {resolvedTitle.toUpperCase()}</p>
            </LuxuryReveal>

            <MaskedEditorialLines
              as="h2"
              text={`Hospitality composed with care for your ${resolvedTitle.toLowerCase()}.`}
              maxCharsPerLine={28}
              className="t-h2 mt-4 text-balance text-ink"
            />

            <LuxuryReveal delay={0.08}>
              <p className="t-body mt-5 max-w-xl text-ink/70">{data.closing.body}</p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <MagneticControl>
                  <Link
                    to={data.closing.cta.to}
                    search={data.closing.cta.search}
                    className="t-button group inline-flex min-h-[50px] items-center gap-3.5 bg-ink px-8 py-3.5 font-semibold text-ivory transition-colors duration-300 hover:bg-antique-gold"
                  >
                    <span>{data.closing.cta.label}</span>
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </MagneticControl>

                <Link
                  to="/menu"
                  className="group inline-flex min-h-[46px] items-center gap-2 border-b border-ink/25 pb-1 text-[11.5px] uppercase tracking-[0.16em] text-ink/85 transition-colors hover:border-antique-gold hover:text-antique-gold"
                >
                  <span>Browse full Menu</span>
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </LuxuryReveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <EditorialMediaPlate
              src={closingFeaturePhoto.src}
              alt={closingFeaturePhoto.alt}
              aspectClass="aspect-[16/10]"
              figureCode="FIG. 01"
              caption={resolvedTitle}
              metaRight="DIAMOND EVENTS"
            />
          </div>
        </div>
      </section>

      {/* Quiet hairline adjacent page navigation strip above SiteFooter */}
      {data.footerNav.length > 0 ? (
        <nav
          aria-label="Related event pages"
          data-header-theme="light"
          className="border-t border-ink/10 bg-ivory py-8 text-ink"
        >
          <div className="editorial-grid flex flex-wrap items-center justify-between gap-6">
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
                  <span className="font-display text-xl font-medium text-ink group-hover:text-antique-gold">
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
    </div>
  );
}
