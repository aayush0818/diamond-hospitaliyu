import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, ChevronRight, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  CurtainImage,
  LUXURY_EASE,
  LuxuryReveal,
  MagneticControl,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { CATEGORY_EDITORIAL_CONFIG, type EditorialFoodPhoto } from "@/lib/events-editorial-media";
import {
  buildContactHref,
  eventCategories,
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

export function RollingMetricCounter({ value, suffix }: { value: number; suffix: string }) {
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
      <span className="text-gold">{suffix}</span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Main /events Full-Bleed Cinema-Poster Hero                              */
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
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.11]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);

  return (
    <section
      ref={heroRef}
      data-header-theme="dark"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ink text-ivory"
    >
      {/* Full-bleed atmospheric hospitality photograph with unified film grade */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.img
          src={backdrop.src}
          alt={backdrop.alt}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          style={
            prefersReducedMotion
              ? { objectPosition: backdrop.objectPosition ?? "50% 42%" }
              : {
                  objectPosition: backdrop.objectPosition ?? "50% 42%",
                  scale: bgScale,
                  y: bgY,
                }
          }
          className="editorial-photo h-full w-full object-cover will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/34 to-ink/52"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/84 via-ink/35 to-transparent"
        />
      </div>

      {/* Asymmetric cinema-poster editorial stage */}
      <div className="editorial-grid relative z-10 flex flex-1 items-end pb-14 pt-32 md:pb-20 md:pt-40">
        <div className="grid w-full items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 1, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="eyebrow inline-flex items-center gap-3 text-gold"
            >
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <span>{eyebrow}</span>
            </motion.p>

            <MaskedEditorialLines
              as="h1"
              immediate
              lines={headlineLines}
              className="t-h1 mt-5 text-balance text-ivory"
            />
          </div>

          <div className="flex flex-col items-start lg:col-span-4 lg:col-start-9 lg:pb-1">
            <motion.p
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: LUXURY_EASE }}
              className="t-body text-ivory/82"
            >
              {standfirst}
            </motion.p>

            <motion.div
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: LUXURY_EASE }}
              className="mt-8 flex flex-wrap items-center gap-6"
            >
              <MagneticControl>
                <Link
                  to="/contact"
                  className="group inline-flex min-h-[48px] items-center gap-3.5 bg-gold px-7 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:bg-ivory"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticControl>

              <a
                href={`#${scrollTargetId}`}
                className="group inline-flex py-2 text-[11.5px] uppercase tracking-[0.15em] text-ivory/88 transition-colors hover:text-gold"
              >
                <span className="inline-flex items-center gap-2.5 border-b border-ivory/35 pb-1 transition-colors group-hover:border-gold">
                  <span>Six categories</span>
                  <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom architectural quick-jump category strip */}
      <div className="relative z-10 border-t border-ivory/14 bg-ink/76 backdrop-blur-sm">
        <div className="editorial-grid overflow-x-auto">
          <nav
            aria-label="Event categories"
            className="flex min-w-max items-center justify-between gap-6 py-4 md:gap-8"
          >
            {eventCategories.map((cat) => (
              <Link
                key={cat.slug}
                to="/events/$category"
                params={{ category: cat.slug }}
                className="group inline-flex items-baseline gap-2.5 text-[11.5px] uppercase tracking-[0.16em] text-ivory/75 transition-colors duration-200 hover:text-gold"
              >
                <span className="t-num text-[10.5px] text-gold/90">{cat.number}</span>
                <span>{cat.name}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Editorial Food Philosophy Diptych (borderless curtain photography)      */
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
      className={`scroll-mt-24 border-t py-24 md:py-32 ${
        isDark
          ? "border-ivory/10 bg-ink text-ivory"
          : "border-ink/10 bg-ivory text-ink"
      }`}
    >
      <div className="editorial-grid grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <LuxuryReveal y={14}>
            <p
              className={`eyebrow inline-flex items-center gap-3 ${
                isDark ? "text-gold" : "text-antique-gold"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-px w-8 ${isDark ? "bg-gold/70" : "bg-antique-gold/65"}`}
              />
              <span>{eyebrow}</span>
            </p>
          </LuxuryReveal>
          <MaskedEditorialLines
            as="h2"
            text={headline}
            maxCharsPerLine={26}
            className={`t-h2 mt-5 text-balance ${isDark ? "text-ivory" : "text-ink"}`}
          />
          <LuxuryReveal
            delay={0.08}
            className={`mt-7 space-y-5 ${isDark ? "text-ivory/74" : "text-ink/72"}`}
          >
            {paragraphs.map((p) => (
              <p key={p} className="t-body">
                {p}
              </p>
            ))}
          </LuxuryReveal>
          {plaqueText ? (
            <LuxuryReveal delay={0.12}>
              <p
                className={`mt-8 border-t pt-5 text-[11px] uppercase tracking-[0.18em] ${
                  isDark
                    ? "border-ivory/14 text-gold"
                    : "border-ink/12 text-antique-gold"
                }`}
              >
                {plaqueText}
              </p>
            </LuxuryReveal>
          ) : null}
          <LuxuryReveal delay={0.16} className="mt-10">
            <MagneticControl>
              <Link
                to="/menu"
                className={`group inline-flex min-h-[50px] items-center gap-3.5 px-7 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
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
          <CurtainImage
            src={photo.src}
            alt={photo.alt}
            objectPosition={photo.objectPosition ?? "50% 50%"}
            className="aspect-[4/3] w-full"
          />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Cinema-Poster Full-Bleed Dark Editorial Hero (All 6 Category Pages)     */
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
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.11]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);
  const contactTarget = buildContactHref(categorySlug);
  const resolvedBackdrop =
    backdropPhoto ?? CATEGORY_EDITORIAL_CONFIG[categorySlug].heroBackdropPhoto;
  const standfirst = paragraphs[0] ?? "";

  return (
    <section
      ref={ref}
      data-header-theme="dark"
      className="relative flex min-h-[96svh] flex-col justify-end overflow-hidden bg-ink text-ivory"
    >
      {/* Full-bleed atmospheric venue & celebration photograph */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.img
          src={resolvedBackdrop.src}
          alt={resolvedBackdrop.alt}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          style={
            prefersReducedMotion
              ? { objectPosition: resolvedBackdrop.objectPosition ?? "50% 44%" }
              : {
                  objectPosition: resolvedBackdrop.objectPosition ?? "50% 44%",
                  scale: bgScale,
                  y: bgY,
                }
          }
          className="editorial-photo h-full w-full object-cover will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/82 via-ink/34 to-transparent"
        />
      </div>

      {/* Cinema-poster content plane: Monumental headline left, concise editorial standfirst + CTA right */}
      <div className="editorial-grid relative z-10 pb-16 pt-36 md:pb-24 md:pt-44">
        <div className="grid w-full items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.nav
              aria-label="Breadcrumb"
              initial={{ opacity: 1, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: LUXURY_EASE }}
              className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/72"
            >
              <Link to="/events" className="transition-colors hover:text-gold">
                Events
              </Link>
              <ChevronRight className="size-3.5 text-gold" aria-hidden="true" />
              <span className="text-gold">{categoryName}</span>
            </motion.nav>

            <MaskedEditorialLines
              as="h1"
              immediate
              lines={headlineLines}
              className="t-h1 mt-5 text-balance text-ivory"
            />
          </div>

          <div className="flex flex-col items-start lg:col-span-4 lg:col-start-9 lg:pb-1">
            {standfirst ? (
              <motion.p
                initial={{ opacity: 1, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: LUXURY_EASE }}
                className="t-body text-ivory/84"
              >
                {standfirst}
              </motion.p>
            ) : null}

            <motion.div
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: LUXURY_EASE }}
              className="mt-8 flex flex-wrap items-center gap-6"
            >
              <MagneticControl>
                <Link
                  to={contactTarget.to}
                  search={contactTarget.search}
                  className="group inline-flex min-h-[48px] items-center gap-3.5 bg-gold px-7 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:bg-ivory"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticControl>

              <a
                href={`#${scrollTargetId}`}
                className="group inline-flex py-2 text-[11.5px] uppercase tracking-[0.15em] text-ivory/88 transition-colors hover:text-gold"
              >
                <span className="inline-flex items-center gap-2.5 border-b border-ivory/35 pb-1 transition-colors group-hover:border-gold">
                  <span>{scrollLabel}</span>
                  <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Sticky Split Editorial Magazine Monograph (Category Occasion Showcase)  */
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
      className="scroll-mt-24 border-t border-ink/10 bg-ivory py-24 text-ink md:py-32 lg:py-36"
    >
      <div className="editorial-grid grid items-start gap-14 lg:grid-cols-12 lg:gap-14 xl:gap-16">
        {/* LEFT 4 COLS (STICKY): Chapter Narrative + Architectural Vertical Filter Rail */}
        <aside className="lg:sticky lg:top-28 lg:col-span-4">
          <LuxuryReveal y={14}>
            <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
              <span aria-hidden="true" className="h-px w-7 bg-antique-gold/65" />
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
              className="mt-10 border-t border-ink/14"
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
                    className={`group relative flex min-h-[50px] w-full cursor-pointer items-center justify-between border-b border-ink/14 py-3 text-left text-[11.5px] uppercase tracking-[0.15em] transition-colors duration-200 ${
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
            <div className="mt-10 flex items-baseline justify-between border-y border-ink/14 py-4">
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
              className="group inline-flex items-center gap-2.5 border-b border-ink/30 pb-1 text-[11.5px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
            >
              <span>Inquire about {categoryName}</span>
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </aside>

        {/* RIGHT 8 COLS: Uniform-Proportion 2-Column Editorial Grid with CurtainImage Reveal */}
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, ease: LUXURY_EASE }}
          className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:col-span-8 lg:gap-x-10 lg:gap-y-16"
        >
          {visibleOccasions.map((occasion, idx) => {
            const photo = occasionPhotos[occasion.slug];
            const subtitleCue = occasionBadges[occasion.slug] ?? categoryName;

            return (
              <article
                key={occasion.slug}
                className="group flex flex-col border-t border-ink/15 pt-5"
              >
                <Link
                  to="/events/$category/$sub"
                  params={{ category: categorySlug, sub: occasion.slug }}
                  className="flex flex-1 flex-col"
                >
                  <div className="mb-3.5 flex items-baseline justify-between gap-3">
                    <span className="t-num text-[11px] font-medium tracking-[0.16em] text-antique-gold">
                      {occasion.number}
                    </span>
                    <span className="truncate text-[10.5px] uppercase tracking-[0.16em] text-ink/55">
                      {subtitleCue}
                    </span>
                  </div>

                  {photo ? (
                    <CurtainImage
                      src={photo.src}
                      alt={photo.alt}
                      objectPosition={photo.objectPosition ?? "50% 48%"}
                      delay={(idx % 2) * 0.06}
                      className="aspect-[4/3] w-full"
                      imgClassName="group-hover:scale-[1.04]"
                    />
                  ) : null}

                  <div className="mt-5 flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-display text-[clamp(1.75rem,2.3vw,2.2rem)] font-normal leading-[1.1] tracking-[-0.015em] text-ink transition-colors duration-300 group-hover:text-antique-gold">
                        {occasion.title}
                      </h3>
                      <p className="mt-2.5 line-clamp-3 text-[14.5px] leading-relaxed text-ink/70">
                        {occasion.categoryDescription}
                      </p>
                    </div>

                    <div className="mt-5">
                      <span className="inline-flex items-center gap-2.5 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors group-hover:border-antique-gold group-hover:text-antique-gold">
                        <span>Explore {occasion.title}</span>
                        <ArrowRight className="size-3.5 text-antique-gold transition-transform duration-300 group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </div>
                </Link>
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
      className="scroll-mt-24 border-t border-ink/10 bg-ivory py-24 text-ink md:py-32 lg:py-36"
    >
      <div className="editorial-grid grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:col-span-4">
          <LuxuryReveal y={14}>
            <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
              <span aria-hidden="true" className="h-px w-7 bg-antique-gold/65" />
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
                className="group inline-flex min-h-[48px] items-center gap-3 bg-ink px-7 py-3 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-antique-gold"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </MagneticControl>
          </div>
        </aside>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:col-span-8 lg:gap-x-10 lg:gap-y-16">
          {items.map((item, idx) => (
            <article key={item.number} className="group flex flex-col border-t border-ink/15 pt-5">
              <div className="mb-3.5 flex items-baseline justify-between gap-3">
                <span className="t-num text-[11px] font-medium tracking-[0.16em] text-antique-gold">
                  {item.number}
                </span>
                <span className="truncate text-[10.5px] uppercase tracking-[0.15em] text-ink/55">
                  {item.eyebrow}
                </span>
              </div>
              <CurtainImage
                src={item.photo.src}
                alt={item.photo.alt}
                objectPosition={item.photo.objectPosition ?? "50% 50%"}
                delay={(idx % 2) * 0.06}
                className="aspect-[4/3] w-full"
                imgClassName="group-hover:scale-[1.04]"
              />
              <h3 className="font-display mt-5 text-[clamp(1.7rem,2.2vw,2.15rem)] font-normal leading-[1.1] text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink/72">{item.body}</p>
            </article>
          ))}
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
  const bgClass = isDark ? "bg-ink text-ivory border-ivory/10" : "bg-linen text-ink border-ink/10";
  const doubled = [...photos, ...photos];

  return (
    <section
      data-header-theme={isDark ? "dark" : "light"}
      data-testid="food-carousel-section"
      className={`${bgClass} overflow-hidden border-t py-20 md:py-24`}
    >
      <div className="editorial-grid flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <LuxuryReveal y={12}>
            <p
              className={`eyebrow inline-flex items-center gap-3 ${
                isDark ? "text-gold" : "text-antique-gold"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-px w-8 ${isDark ? "bg-gold/70" : "bg-antique-gold/65"}`}
              />
              <span>{eyebrow}</span>
            </p>
          </LuxuryReveal>
          <MaskedEditorialLines
            as="h2"
            text={headline}
            maxCharsPerLine={34}
            className={`t-h2 mt-3.5 text-balance ${isDark ? "text-ivory" : "text-ink"}`}
          />
        </div>

        <Link
          to="/menu"
          className={`group inline-flex items-center gap-2.5 border-b pb-1 text-[11.5px] font-medium uppercase tracking-[0.16em] transition-colors ${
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
        className="home-gallery-row mt-12 overflow-hidden md:mt-14"
      >
        <div className="home-gallery-track home-gallery-track-left flex w-max gap-5 md:gap-6">
          {doubled.map((item, idx) => (
            <div
              key={`${item.src}-${idx}`}
              aria-hidden={idx >= photos.length ? true : undefined}
              className="group relative aspect-[4/3] w-[260px] shrink-0 overflow-hidden bg-ink sm:w-[310px] lg:w-[360px]"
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
      <section data-header-theme="dark" className="border-y border-ivory/10 bg-ink text-ivory">
        <div className="editorial-grid grid divide-y divide-ivory/12 md:grid-cols-3 md:divide-x md:divide-y-0">
          {metrics.map((m) => (
            <div key={m.label} className="py-12 md:px-10 md:py-16 md:first:pl-0">
              <p className="eyebrow text-gold">{m.label}</p>
              <p className="font-display mt-4 text-5xl leading-none tracking-[-0.02em] text-ivory md:text-6xl">
                <RollingMetricCounter value={m.value} suffix={m.suffix} />
              </p>
              <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-ivory/68">{m.note}</p>
            </div>
          ))}

          <div className="flex flex-col justify-between py-12 md:py-16 md:pl-10">
            <div>
              <p className="eyebrow text-gold">The Kitchen Standard</p>
              <p className="font-display mt-4 text-2xl leading-snug text-ivory md:text-[1.75rem]">
                Pure vegetarian craft, composed fresh on site.
              </p>
            </div>
            <p className="mt-4 text-sm text-ivory/68">
              Jain, Satvik, regional Indian & global live stations tailored to your brief.
            </p>
          </div>
        </div>
      </section>

      <section data-header-theme="light" className="bg-ivory py-24 text-ink md:py-32">
        <div className="editorial-grid grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <LuxuryReveal className="lg:sticky lg:top-28 lg:col-span-4">
            <p className="eyebrow text-antique-gold">{eyebrow}</p>
            <h2 className="t-h2 mt-3.5 text-balance text-ink">{headline}</h2>
            <p className="t-body mt-5 text-ink/70">
              Have a specific venue, guest count, or dietary brief in mind? Our planners can walk
              you through how we structure menus and service.
            </p>
            <div className="mt-7">
              <Link
                to={contactTarget.to}
                search={contactTarget.search}
                className="group inline-flex items-center gap-2.5 border-b border-ink/30 pb-1 text-[11.5px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
              >
                <span>Speak with our team</span>
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </LuxuryReveal>

          <div className="border-t border-ink/14 lg:col-span-8">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="border-b border-ink/14">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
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
      className="relative overflow-hidden border-t border-ivory/10 bg-ink py-28 text-center text-ivory md:py-36"
    >
      <div className="editorial-grid mx-auto max-w-4xl">
        <LuxuryReveal>
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-gold/50" />
            <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
            <span aria-hidden="true" className="h-px w-10 bg-gold/50" />
          </div>

          <p className="eyebrow mt-6 text-gold">{eyebrow}</p>

          <h2 className="t-h2 mt-5 text-balance text-ivory">
            <span className="block">{prefix}</span>
            <span className="mt-1 block min-h-[1.18em]">
              <EditorialTypewriterText
                words={words}
                className="text-gold"
                cursorClassName="bg-ivory"
              />
            </span>
          </h2>

          <p className="t-body mx-auto mt-6 max-w-xl text-ivory/74">{body}</p>

          <div className="mt-11 flex flex-wrap items-center justify-center gap-6">
            <MagneticControl>
              <Link
                to={contactTarget.to}
                search={contactTarget.search}
                className="group inline-flex min-h-[50px] items-center gap-3.5 bg-gold px-8 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:bg-ivory"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </MagneticControl>

            <Link
              to="/menu"
              className="group inline-flex min-h-[46px] items-center gap-2 border-b border-ivory/30 pb-1 text-[11.5px] uppercase tracking-[0.16em] text-ivory/84 transition-colors hover:border-gold hover:text-gold"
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
