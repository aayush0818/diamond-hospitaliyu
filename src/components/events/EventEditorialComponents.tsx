import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PinnedEventsCategoryBar } from "@/components/events/EventCategoryNav";
import {
  EditorialMediaPlate,
  LUXURY_EASE,
  LuxuryReveal,
  MagneticControl,
  MaskedEditorialLines,
  UnifiedInternalHero,
} from "@/components/framer-motion-primitives";
import { CATEGORY_EDITORIAL_CONFIG, type EditorialFoodPhoto } from "@/lib/events-editorial-media";
import {
  buildContactHref,
  type EventCategorySlug,
  type EventFaqItem,
  type OccasionData,
} from "@/lib/events-data";

/* -------------------------------------------------------------------------- */
/* 1. Editorial Typewriter Text — Diamond's signature animated final phrase   */
/* -------------------------------------------------------------------------- */

export function EditorialTypewriterText({
  words,
  className = "",
  cursorClassName = "bg-gold",
}: {
  words: readonly string[];
  className?: string;
  cursorClassName?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || words.length <= 1) {
      setDisplayed(words[0] ?? "");
      return;
    }

    const currentWord = words[wordIndex % words.length] ?? "";

    if (!deleting && displayed === currentWord) {
      const pause = window.setTimeout(() => setDeleting(true), 2100);
      return () => window.clearTimeout(pause);
    }

    if (deleting && displayed.length === 0) {
      const nextPause = window.setTimeout(() => {
        setDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 260);
      return () => window.clearTimeout(nextPause);
    }

    const stepMs = deleting ? 42 : 74;
    const timer = window.setTimeout(() => {
      if (deleting) {
        setDisplayed((prev) => prev.slice(0, -1));
      } else {
        setDisplayed(currentWord.slice(0, displayed.length + 1));
      }
    }, stepMs);

    return () => window.clearTimeout(timer);
  }, [deleting, displayed, prefersReducedMotion, wordIndex, words]);

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span>{displayed}</span>
      {!prefersReducedMotion && words.length > 1 ? (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, times: [0, 0.5, 0.51, 1] }}
          className={`ml-1 inline-block h-[0.82em] w-[2px] translate-y-[0.06em] ${cursorClassName}`}
        />
      ) : null}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Rolling Metric Counter — SSR-safe count-up inside milestone proof band  */
/* -------------------------------------------------------------------------- */

export function RollingMetricCounter({
  value,
  suffix,
  suffixClassName = "text-gold",
}: {
  value: number;
  suffix: string;
  suffixClassName?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const [current, setCurrent] = useState(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;
    if (prefersReducedMotion) {
      setCurrent(value);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();
    const startValue = Math.max(1, Math.floor(value * 0.15));

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setCurrent(Math.round(startValue + eased * (value - startValue)));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setCurrent(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion, value]);

  const formatted = current >= 1000 ? current.toLocaleString("en-IN") : String(current);

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      <span className={suffixClassName}>{suffix}</span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Main /events Unified Architectural Hero + Pinned Category Bar           */
/* -------------------------------------------------------------------------- */

export function EventsCenteredHero({
  eyebrow,
  headlineLines,
  standfirst,
  backdrop,
  ctaLabel,
  scrollTargetId,
}: {
  eyebrow: string;
  headlineLines: readonly string[];
  standfirst: string;
  backdrop: EditorialFoodPhoto;
  dishSpotlight?: EditorialFoodPhoto;
  ctaLabel: string;
  scrollTargetId: string;
}) {
  return (
    <>
      <UnifiedInternalHero
        eyebrow={eyebrow}
        chapterIndex="CHAPTER 04 · EVENTS & OCCASIONS"
        headlineLines={headlineLines}
        lead={standfirst}
        imageSrc={backdrop.src}
        imageAlt={backdrop.alt}
        imageObjectPosition={backdrop.objectPosition ?? "50% 42%"}
        scrollHref={`#${scrollTargetId}`}
        scrollLabel="Six categories"
        actions={
          <MagneticControl>
            <Link
              to="/contact"
              className="t-button group inline-flex min-h-[48px] items-center gap-3.5 bg-gold px-7 py-3.5 font-semibold text-ink transition-colors duration-300 hover:bg-ivory"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </MagneticControl>
        }
      />
      <PinnedEventsCategoryBar />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Editorial Food Philosophy Diptych (Strict 16:10 Plate + Hairline)       */
/* -------------------------------------------------------------------------- */

export function EditorialFoodIntroSection({
  id,
  eyebrow,
  headline,
  paragraphs,
  photo,
  plaqueText,
  theme = "light",
}: {
  id?: string;
  eyebrow: string;
  headline: string;
  paragraphs: readonly string[];
  photo: EditorialFoodPhoto;
  secondaryPhoto?: EditorialFoodPhoto;
  plaqueText?: string;
  theme?: "light" | "dark";
}) {
  const isDark = theme === "dark";

  return (
    <section
      id={id}
      data-header-theme={isDark ? "dark" : "light"}
      className={`scroll-mt-28 border-t py-14 md:py-32 ${
        isDark
          ? "border-ivory/15 bg-ink text-ivory"
          : "border-ink/10 bg-ivory text-ink"
      }`}
    >
      <div className="editorial-grid grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <LuxuryReveal y={14}>
            <p
              className={`eyebrow inline-flex items-center gap-3 ${
                isDark ? "text-gold" : "text-antique-gold"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-px w-8 ${isDark ? "bg-gold/75" : "bg-antique-gold/70"}`}
              />
              <span>{eyebrow}</span>
            </p>
          </LuxuryReveal>
          <MaskedEditorialLines
            as="h2"
            text={headline}
            maxCharsPerLine={26}
            className={`t-h2 mt-3.5 text-balance md:mt-5 ${isDark ? "text-ivory" : "text-ink"}`}
          />
          <LuxuryReveal
            delay={0.08}
            className={`mt-4 space-y-4 md:mt-7 md:space-y-5 ${isDark ? "text-ivory/78" : "text-ink/72"}`}
          >
            {paragraphs.map((p, idx) => (
              <p key={p} className={`t-body ${idx > 0 ? "hidden md:block" : ""}`}>
                {p}
              </p>
            ))}
          </LuxuryReveal>
          {plaqueText ? (
            <LuxuryReveal delay={0.12}>
              <p
                className={`mt-5 border-t pt-4 text-[10.5px] uppercase tracking-[0.18em] md:mt-8 md:pt-5 md:text-[11px] ${
                  isDark
                    ? "border-ivory/15 text-gold"
                    : "border-ink/10 text-antique-gold"
                }`}
              >
                {plaqueText}
              </p>
            </LuxuryReveal>
          ) : null}
          <LuxuryReveal delay={0.16} className="mt-6 md:mt-10">
            <MagneticControl>
              <Link
                to="/menu"
                className={`t-button group inline-flex min-h-[46px] items-center gap-3.5 px-6 py-3 font-semibold transition-colors duration-300 md:min-h-[50px] md:px-7 md:py-3.5 ${
                  isDark
                    ? "bg-gold text-ink hover:bg-ivory"
                    : "border border-ink text-ink hover:bg-ink hover:text-ivory"
                }`}
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </MagneticControl>
          </LuxuryReveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <EditorialMediaPlate
            src={photo.src}
            alt={photo.alt}
            aspectClass="aspect-[16/10]"
            objectPosition={photo.objectPosition ?? "50% 50%"}
            figureCode="FIG. 01"
            caption={plaqueText ?? "On-site Culinary Brigade"}
            metaRight="PURE VEGETARIAN"
            tone={isDark ? "dark" : "light"}
          />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Unified Architectural Hero (All 6 Category Pages) + Pinned Bar          */
/* -------------------------------------------------------------------------- */

export function CategorySplitFoodHero({
  categoryName,
  headlineLines,
  paragraphs,
  backdropPhoto,
  ctaLabel,
  categorySlug,
  scrollTargetId,
  scrollLabel,
}: {
  eyebrow?: string;
  categoryName: string;
  headlineLines: readonly string[];
  paragraphs: readonly string[];
  primaryPhoto?: EditorialFoodPhoto;
  backdropPhoto?: EditorialFoodPhoto;
  secondaryPhoto?: EditorialFoodPhoto;
  ctaLabel: string;
  categorySlug: EventCategorySlug;
  scrollTargetId: string;
  scrollLabel: string;
}) {
  const contactTarget = buildContactHref(categorySlug);
  const resolvedBackdrop =
    backdropPhoto ?? CATEGORY_EDITORIAL_CONFIG[categorySlug].heroBackdropPhoto;
  const standfirst = paragraphs[0] ?? "";

  return (
    <>
      <UnifiedInternalHero
        eyebrow={categoryName}
        chapterIndex={`CHAPTER 04 · ${categoryName.toUpperCase()}`}
        headlineLines={headlineLines}
        lead={standfirst}
        imageSrc={resolvedBackdrop.src}
        imageAlt={resolvedBackdrop.alt}
        imageObjectPosition={resolvedBackdrop.objectPosition ?? "50% 44%"}
        scrollHref={`#${scrollTargetId}`}
        scrollLabel={scrollLabel}
        breadcrumb={
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/72"
          >
            <Link to="/events" className="transition-colors hover:text-gold">
              Events
            </Link>
            <ChevronRight className="size-3.5 text-gold" aria-hidden="true" />
            <span className="text-gold">{categoryName}</span>
          </nav>
        }
        actions={
          <MagneticControl>
            <Link
              to={contactTarget.to}
              search={contactTarget.search}
              className="t-button group inline-flex min-h-[48px] items-center gap-3.5 bg-gold px-7 py-3.5 font-semibold text-ink transition-colors duration-300 hover:bg-ivory"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </MagneticControl>
        }
      />
      <PinnedEventsCategoryBar activeSlug={categorySlug} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Asymmetrical Editorial Story Blocks (Category Occasion Showcase)        */
/* -------------------------------------------------------------------------- */

export interface OccasionTabFilter {
  id: string;
  label: string;
  slugs?: readonly string[];
}

export function AlternatingOccasionShowcase({
  id,
  eyebrow,
  headline,
  intro,
  categorySlug,
  categoryName,
  occasions,
  occasionPhotos,
  occasionBadges,
  filters,
}: {
  id?: string;
  eyebrow: string;
  headline: string;
  intro?: string;
  categorySlug: EventCategorySlug;
  categoryName: string;
  occasions: readonly OccasionData[];
  occasionPhotos: Record<string, { src: string; alt: string; objectPosition?: string }>;
  occasionBadges: Record<string, string>;
  filters?: readonly OccasionTabFilter[];
}) {
  const [activeFilter, setActiveFilter] = useState(filters?.[0]?.id ?? "all");
  const currentFilter = filters?.find((f) => f.id === activeFilter);
  const visibleOccasions =
    currentFilter?.slugs && currentFilter.slugs.length > 0
      ? occasions.filter((o) => currentFilter.slugs!.includes(o.slug))
      : occasions;
  const contactTarget = buildContactHref(categorySlug);

  return (
    <section
      id={id}
      data-header-theme="light"
      data-testid="category-monograph-showcase"
      className="scroll-mt-32 border-t border-ink/10 bg-ivory py-24 text-ink md:py-32 lg:py-36"
    >
      <div className="editorial-grid grid items-start gap-14 lg:grid-cols-12 lg:gap-14 xl:gap-16">
        {/* LEFT 4 COLS (STICKY): Chapter Narrative + Architectural Vertical Filter Rail */}
        <aside className="lg:sticky lg:top-36 lg:col-span-4">
          <LuxuryReveal y={14}>
            <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
              <span aria-hidden="true" className="h-px w-7 bg-antique-gold/70" />
              <span>{eyebrow}</span>
            </p>
          </LuxuryReveal>

          <MaskedEditorialLines
            as="h2"
            text={headline}
            maxCharsPerLine={22}
            className="t-h2 mt-4 text-balance text-ink"
          />

          {intro ? (
            <LuxuryReveal delay={0.08}>
              <p className="t-body mt-5 text-ink/70">{intro}</p>
            </LuxuryReveal>
          ) : null}

          {filters && filters.length > 0 ? (
            <div
              role="tablist"
              aria-label={`Filter ${categoryName} formats`}
              className="mt-10 border-t border-ink/10"
            >
              {filters.map((group) => {
                const isSelected = group.id === activeFilter;
                const count = group.slugs ? group.slugs.length : occasions.length;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(group.id)}
                    className={`group relative flex min-h-[50px] w-full cursor-pointer items-center justify-between border-b border-ink/10 py-3 text-left text-[11.5px] uppercase tracking-[0.15em] transition-colors duration-200 ${
                      isSelected ? "font-semibold text-ink" : "text-ink/55 hover:text-ink"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {isSelected ? (
                        <motion.span
                          layoutId={`editorial-occasion-filter-${categorySlug}`}
                          transition={{ duration: 0.34, ease: LUXURY_EASE }}
                          className="h-px w-5 bg-antique-gold"
                        />
                      ) : (
                        <span className="h-px w-2 bg-ink/25 transition-all group-hover:w-4 group-hover:bg-antique-gold" />
                      )}
                      <span>{group.label}</span>
                    </span>
                    <span className="t-num text-[11px] text-antique-gold">
                      {String(count).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 flex items-baseline justify-between border-y border-ink/10 py-4">
              <span className="text-[11px] uppercase tracking-[0.16em] text-ink/60">
                Curated {categoryName}
              </span>
              <span className="t-num text-sm text-antique-gold">
                {String(visibleOccasions.length).padStart(2, "0")} Formats
              </span>
            </div>
          )}

          <div className="mt-8">
            <Link
              to={contactTarget.to}
              search={contactTarget.search}
              className="group inline-flex items-center gap-2.5 border-b border-ink/25 pb-1 text-[11.5px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
            >
              <span>Inquire about {categoryName}</span>
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </aside>

        {/* RIGHT 8 COLS: Asymmetrical Editorial Story Blocks with Uniform 4:5 Portrait Plates */}
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, ease: LUXURY_EASE }}
          className="space-y-16 lg:col-span-8 lg:space-y-20"
        >
          {visibleOccasions.map((occasion, idx) => {
            const photo = occasionPhotos[occasion.slug];
            const subtitleCue = occasionBadges[occasion.slug] ?? categoryName;
            const flip = idx % 2 === 1;

            return (
              <article
                key={occasion.slug}
                className="group border-t border-ink/10 pt-8 md:pt-10"
              >
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
                  <div className={`md:col-span-6 ${flip ? "md:order-2" : "md:order-1"}`}>
                    {photo ? (
                      <Link
                        to="/events/$category/$sub"
                        params={{ category: categorySlug, sub: occasion.slug }}
                        className="block"
                      >
                        <EditorialMediaPlate
                          src={photo.src}
                          alt={photo.alt}
                          aspectClass="aspect-[4/5]"
                          objectPosition={photo.objectPosition ?? "50% 48%"}
                          figureCode={`FIG. ${occasion.number}`}
                          caption={subtitleCue}
                          delay={(idx % 2) * 0.06}
                          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </Link>
                    ) : null}
                  </div>

                  <div
                    className={`flex flex-col justify-between md:col-span-6 ${
                      flip ? "md:order-1 md:pr-2" : "md:order-2 md:pl-2"
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
                        <span className="font-display text-4xl leading-none tracking-[-0.03em] text-antique-gold/85">
                          {occasion.number}
                        </span>
                        <span className="t-caption uppercase tracking-[0.16em] text-ink/55">
                          {subtitleCue}
                        </span>
                      </div>

                      <Link
                        to="/events/$category/$sub"
                        params={{ category: categorySlug, sub: occasion.slug }}
                        className="mt-5 block"
                      >
                        <h3 className="t-h3 text-ink transition-colors duration-300 group-hover:text-antique-gold">
                          {occasion.title}
                        </h3>
                      </Link>

                      <p className="t-body mt-4 text-ink/72">
                        {occasion.categoryDescription}
                      </p>

                      <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10 text-[12px]">
                        <div className="flex items-baseline justify-between gap-4 py-2.5">
                          <dt className="uppercase tracking-[0.14em] text-ink/50">Chapter</dt>
                          <dd className="font-display !italic font-display text-[16px] text-ink">
                            {categoryName}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4 py-2.5">
                          <dt className="uppercase tracking-[0.14em] text-ink/50">Kitchen</dt>
                          <dd className="text-ink/80">100% Pure Vegetarian · Live Craft</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-7">
                      <Link
                        to="/events/$category/$sub"
                        params={{ category: categorySlug, sub: occasion.slug }}
                        className="group/cta inline-flex min-h-[44px] items-center gap-3 border-b border-ink/30 pb-1 text-[11.5px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                      >
                        <span>Explore {occasion.title}</span>
                        <ArrowRight className="size-3.5 text-antique-gold transition-transform duration-300 group-hover/cta:translate-x-1.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Sticky Split Monograph for Destinations Travel Pillars                  */
/* -------------------------------------------------------------------------- */

export interface AlternatingFeatureItem {
  number: string;
  eyebrow: string;
  title: string;
  body: string;
  badge: string;
  photo: { src: string; alt: string; objectPosition?: string };
}

export function AlternatingFeatureShowcase({
  id,
  eyebrow,
  headline,
  intro,
  items,
  ctaLabel,
  categorySlug,
}: {
  id?: string;
  eyebrow: string;
  headline: string;
  intro?: string;
  items: readonly AlternatingFeatureItem[];
  ctaLabel: string;
  categorySlug: EventCategorySlug;
}) {
  const contactTarget = buildContactHref(categorySlug);

  return (
    <section
      id={id}
      data-header-theme="light"
      className="scroll-mt-32 border-t border-ink/10 bg-ivory py-24 text-ink md:py-32 lg:py-36"
    >
      <div className="editorial-grid grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
        <aside className="lg:sticky lg:top-36 lg:col-span-4">
          <LuxuryReveal y={14}>
            <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
              <span aria-hidden="true" className="h-px w-7 bg-antique-gold/70" />
              <span>{eyebrow}</span>
            </p>
          </LuxuryReveal>
          <MaskedEditorialLines
            as="h2"
            text={headline}
            maxCharsPerLine={22}
            className="t-h2 mt-4 text-balance text-ink"
          />
          {intro ? (
            <LuxuryReveal delay={0.08}>
              <p className="t-body mt-5 text-ink/70">{intro}</p>
            </LuxuryReveal>
          ) : null}
          <div className="mt-9">
            <MagneticControl>
              <Link
                to={contactTarget.to}
                search={contactTarget.search}
                className="t-button group inline-flex min-h-[48px] items-center gap-3 bg-ink px-7 py-3 font-semibold text-ivory transition-colors duration-300 hover:bg-antique-gold"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </MagneticControl>
          </div>
        </aside>

        <div className="space-y-16 lg:col-span-8">
          {items.map((item, idx) => {
            const flip = idx % 2 === 1;
            return (
              <article
                key={item.number}
                className="group border-t border-ink/10 pt-8 md:pt-10"
              >
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
                  <div className={`md:col-span-7 ${flip ? "md:order-2" : "md:order-1"}`}>
                    <EditorialMediaPlate
                      src={item.photo.src}
                      alt={item.photo.alt}
                      aspectClass="aspect-[16/10]"
                      objectPosition={item.photo.objectPosition ?? "50% 50%"}
                      figureCode={`FIG. ${item.number}`}
                      caption={item.eyebrow}
                      delay={(idx % 2) * 0.06}
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className={`md:col-span-5 ${flip ? "md:order-1" : "md:order-2"}`}>
                    <span className="font-display text-4xl leading-none text-antique-gold/85">
                      {item.number}
                    </span>
                    <h3 className="t-h3 mt-4 text-ink">{item.title}</h3>
                    <p className="t-body mt-3 text-ink/72">{item.body}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Pure Food Photography Moving Carousel (Zero Text Over or Below Photos)  */
/* -------------------------------------------------------------------------- */

export function FoodForwardGalleryRibbon({
  eyebrow,
  headline,
  photos,
  surface = "obsidian",
}: {
  eyebrow: string;
  headline: string;
  supporting?: string;
  photos: readonly EditorialFoodPhoto[];
  surface?: "paper" | "softwhite" | "obsidian";
}) {
  const isDark = surface === "obsidian" || surface === "softwhite";
  const bgClass = isDark
    ? "bg-ink text-ivory border-ivory/15"
    : "bg-linen text-ink border-ink/10";
  const doubled = [...photos, ...photos];

  return (
    <section
      data-header-theme={isDark ? "dark" : "light"}
      data-testid="food-carousel-section"
      className={`${bgClass} overflow-hidden border-t py-12 md:py-24`}
    >
      <div className="editorial-grid flex flex-wrap items-end justify-between gap-4 md:gap-6">
        <div className="max-w-2xl">
          <LuxuryReveal y={12}>
            <p
              className={`eyebrow inline-flex items-center gap-3 ${
                isDark ? "text-gold" : "text-antique-gold"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-px w-8 ${isDark ? "bg-gold/75" : "bg-antique-gold/70"}`}
              />
              <span>{eyebrow}</span>
            </p>
          </LuxuryReveal>
          <MaskedEditorialLines
            as="h2"
            text={headline}
            maxCharsPerLine={34}
            className={`t-h2 mt-3 text-balance md:mt-3.5 ${isDark ? "text-ivory" : "text-ink"}`}
          />
        </div>

        <Link
          to="/menu"
          className={`group inline-flex items-center gap-2.5 border-b pb-1 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors md:text-[11.5px] ${
            isDark
              ? "border-gold/55 text-gold hover:border-ivory hover:text-ivory"
              : "border-ink/30 text-ink hover:border-antique-gold hover:text-antique-gold"
          }`}
        >
          <span>Explore Full Menu</span>
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Seamless horizontal moving food photography carousel — pure imagery, zero text */}
      <div
        aria-label={eyebrow}
        className="home-gallery-row mt-7 overflow-hidden md:mt-14"
      >
        <div className="home-gallery-track home-gallery-track-left flex w-max gap-4 md:gap-6">
          {doubled.map((item, idx) => (
            <div
              key={`${item.src}-${idx}`}
              aria-hidden={idx >= photos.length ? true : undefined}
              className="group relative aspect-[4/5] w-[195px] shrink-0 overflow-hidden bg-ink sm:w-[270px] lg:w-[300px]"
            >
              <img
                src={item.src}
                alt={idx < photos.length ? item.alt : ""}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                style={{ objectPosition: item.objectPosition ?? "50% 50%" }}
                className="editorial-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. Obsidian Milestone Proof Strip + Clean 4/8 Split FAQ                    */
/* -------------------------------------------------------------------------- */

export function EventFaqWithProofSection({
  eyebrow = "FREQUENTLY ASKED",
  headline = "Questions families & teams ask early.",
  items,
  metrics,
  categorySlug,
}: {
  eyebrow?: string;
  headline?: string;
  items: readonly EventFaqItem[];
  photo?: EditorialFoodPhoto;
  categorySlug?: EventCategorySlug;
  metrics: readonly [
    { value: number; suffix: string; label: string; note: string },
    { value: number; suffix: string; label: string; note: string },
  ];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const contactTarget = buildContactHref(categorySlug);

  return (
    <>
      <section data-header-theme="dark" className="border-y border-ivory/15 bg-ink text-ivory">
        <div className="editorial-grid grid grid-cols-2 md:grid-cols-3 md:divide-x md:divide-ivory/15">
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              className={`py-8 md:px-10 md:py-24 md:first:pl-0 ${
                idx === 0 ? "pr-4" : "border-l border-ivory/15 pl-4 md:border-l-0"
              }`}
            >
              <p className="eyebrow text-gold">{m.label}</p>
              <p className="font-display mt-3 text-[clamp(2.6rem,6vw,5.75rem)] leading-[0.92] tracking-[-0.03em] text-ivory md:mt-5">
                <RollingMetricCounter value={m.value} suffix={m.suffix} />
              </p>
              <p className="mt-2.5 max-w-xs text-[13px] leading-snug text-ivory/72 md:mt-4 md:text-[15.5px] md:leading-relaxed">
                {m.note}
              </p>
            </div>
          ))}

          <div className="col-span-2 flex flex-col justify-between border-t border-ivory/15 py-7 md:col-span-1 md:border-t-0 md:py-24 md:pl-10">
            <div>
              <p className="eyebrow text-gold">The Kitchen Standard</p>
              <p className="font-display !italic mt-2.5 text-[clamp(1.45rem,2.4vw,2.35rem)] leading-[1.2] text-ivory md:mt-5">
                Pure vegetarian craft, composed fresh on site.
              </p>
            </div>
            <p className="mt-3 text-[13.5px] leading-relaxed text-ivory/72 md:mt-5 md:text-[15.5px]">
              Jain, Satvik, regional Indian & global live stations tailored to your brief.
            </p>
          </div>
        </div>
      </section>

      <section data-header-theme="light" className="bg-ivory py-14 text-ink md:py-32">
        <div className="editorial-grid grid items-start gap-7 lg:grid-cols-12 lg:gap-16">
          <LuxuryReveal className="lg:sticky lg:top-36 lg:col-span-4">
            <p className="eyebrow text-antique-gold">{eyebrow}</p>
            <MaskedEditorialLines
              as="h2"
              text={headline}
              maxCharsPerLine={24}
              className="t-h2 mt-3 text-balance text-ink md:mt-3.5"
            />
            <p className="t-body mt-5 hidden text-ink/70 md:block">
              Have a specific venue, guest count, or dietary brief in mind? Our planners can walk
              you through how we structure menus and service.
            </p>
            <div className="mt-5 md:mt-7">
              <Link
                to={contactTarget.to}
                search={contactTarget.search}
                className="group inline-flex items-center gap-2.5 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold md:text-[11.5px]"
              >
                <span>Speak with our team</span>
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </LuxuryReveal>

          <div className="border-t border-ink/10 lg:col-span-8">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="border-b border-ink/10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors duration-200 hover:text-antique-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:min-h-[68px] md:gap-6 md:py-5"
                  >
                    <span className="font-display text-[1.15rem] font-medium leading-snug text-ink md:text-[1.4rem]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                      className="flex size-8 shrink-0 items-center justify-center text-antique-gold"
                    >
                      <Plus className="size-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key={`${item.question}-answer`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="t-body pb-5 pr-4 text-ink/72 md:pb-6 md:pr-8">{item.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Signature Dark Obsidian Typewriter Closing Band                        */
/* -------------------------------------------------------------------------- */

export function EventEditorialClosingBand({
  eyebrow,
  prefix,
  words,
  body,
  ctaLabel,
  categorySlug,
}: {
  eyebrow: string;
  prefix: string;
  words: readonly string[];
  body: string;
  ctaLabel: string;
  categorySlug?: EventCategorySlug;
  photo?: EditorialFoodPhoto;
}) {
  const contactTarget = buildContactHref(categorySlug);

  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden border-t border-ivory/15 bg-ink py-16 text-center text-ivory md:py-36"
    >
      <div className="editorial-grid mx-auto max-w-4xl">
        <LuxuryReveal>
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-gold/50" />
            <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
            <span aria-hidden="true" className="h-px w-10 bg-gold/50" />
          </div>

          <p className="eyebrow mt-5 text-gold md:mt-6">{eyebrow}</p>

          <h2 className="t-h2 mt-3.5 text-balance text-ivory md:mt-5">
            <span className="block">{prefix}</span>
            <span className="mt-1 block min-h-[1.18em]">
              <EditorialTypewriterText
                words={words}
                className="font-display !italic text-gold"
                cursorClassName="bg-ivory"
              />
            </span>
          </h2>

          <p className="t-body mx-auto mt-4 max-w-xl text-ivory/74 md:mt-6">{body}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 md:mt-11 md:gap-6">
            <MagneticControl>
              <Link
                to={contactTarget.to}
                search={contactTarget.search}
                className="t-button group inline-flex min-h-[48px] items-center gap-3.5 bg-gold px-7 py-3 font-semibold text-ink transition-colors duration-300 hover:bg-ivory md:min-h-[50px] md:px-8 md:py-3.5"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </MagneticControl>

            <Link
              to="/menu"
              className="group inline-flex min-h-[44px] items-center gap-2 border-b border-ivory/30 pb-1 text-[11px] uppercase tracking-[0.16em] text-ivory/84 transition-colors hover:border-gold hover:text-gold md:min-h-[46px] md:text-[11.5px]"
            >
              <span>Browse our menu</span>
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </LuxuryReveal>
      </div>
    </section>
  );
}
