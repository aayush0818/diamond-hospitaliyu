import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import {
  LUXURY_EASE,
  LuxuryReveal,
  LuxuryStagger,
  LuxuryStaggerItem,
} from "@/components/framer-motion-primitives";
import { eventMedia } from "@/lib/event-images";
import type { EventCategorySlug, EventImageKey, OccasionData } from "@/lib/events-data";
import { getOccasionVisualConfig } from "@/lib/events-visuals";

export interface EventBreadcrumbItem {
  label: string;
  to?: "/events" | "/events/$category";
  params?: { category: EventCategorySlug };
}

export interface EventHeroQuickLink {
  number: string;
  label: string;
  to: "/events/$category";
  params: { category: EventCategorySlug };
}

/**
 * Clean, balanced, full-bleed dark hero with subtle Framer Motion scroll parallax
 * and masked headline line rises. Used on /events and all 6 event category pages.
 */
export function EventCinematicHero({
  eyebrow,
  headlineLines,
  standfirst,
  imageKey,
  breadcrumbs,
  cta,
  scrollTargetId,
  scrollLabel = "Explore below",
  quickLinks,
}: {
  eyebrow: string;
  headlineLines: readonly string[];
  standfirst: string;
  imageKey: EventImageKey;
  breadcrumbs?: readonly EventBreadcrumbItem[];
  cta: {
    label: string;
    to: "/contact";
    search?: { event?: string; occasion?: string } | undefined;
  };
  scrollTargetId?: string;
  scrollLabel?: string;
  quickLinks?: readonly EventHeroQuickLink[];
  indexLabel?: string;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);
  const media = eventMedia[imageKey];

  return (
    <section
      ref={heroRef}
      data-header-theme="dark"
      className="relative flex min-h-[78svh] flex-col justify-end overflow-hidden bg-[#161915] text-[#FAF8F3] md:min-h-[84svh]"
    >
      {/* Scroll-linked atmospheric photography */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src={media.src}
          alt={media.alt}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Balanced dark editorial gradient for crisp WCAG AA legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141713]/92 via-[#141713]/52 to-[#141713]/42"
      />

      <div className="editorial-grid relative z-10 flex w-full flex-col justify-end pb-12 pt-32 md:pb-16 md:pt-40">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#D9C8AC]/84"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                {idx > 0 ? <ChevronRight className="size-3.5 text-[#C1984C]/70" /> : null}
                {crumb.to === "/events" ? (
                  <Link to="/events" className="transition-colors hover:text-[#FAF8F3]">
                    {crumb.label}
                  </Link>
                ) : crumb.to === "/events/$category" && crumb.params ? (
                  <Link
                    to="/events/$category"
                    params={crumb.params}
                    className="transition-colors hover:text-[#FAF8F3]"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#FAF8F3]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : null}

        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="eyebrow text-[#C1984C]"
            >
              {eyebrow}
            </motion.p>

            <h1 className="t-h1 mt-4 text-balance text-[#FAF8F3]">
              {headlineLines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.08 + index * 0.09,
                      ease: LUXURY_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: LUXURY_EASE }}
              className="t-body mt-5 max-w-2xl text-[#F4F0E8]/86"
            >
              {standfirst}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: LUXURY_EASE }}
            className="flex flex-wrap items-center gap-5 lg:col-span-4 lg:flex-col lg:items-end lg:justify-end"
          >
            <Link
              to={cta.to}
              search={{ event: cta.search?.event, occasion: cta.search?.occasion }}
              className="group inline-flex min-h-[48px] items-center gap-3 bg-[#C1984C] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#161915] transition-colors duration-300 hover:bg-[#FAF8F3]"
            >
              <span>{cta.label}</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {scrollTargetId ? (
              <a
                href={`#${scrollTargetId}`}
                className="group inline-flex min-h-[44px] items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#F4F0E8]/84 transition-colors duration-300 hover:text-[#C1984C]"
              >
                <span>{scrollLabel}</span>
                <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            ) : null}
          </motion.div>
        </div>

        {/* Hairline rule + optional 6-category quick jump rail */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.36, ease: LUXURY_EASE }}
          className="mt-10 h-px origin-left bg-[#F4F0E8]/18 md:mt-12"
        />

        {quickLinks && quickLinks.length > 0 ? (
          <motion.nav
            aria-label="Event categories"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: LUXURY_EASE }}
            className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-6"
          >
            {quickLinks.map((item) => (
              <Link
                key={item.params.category}
                to={item.to}
                params={item.params}
                className="group flex items-baseline justify-between border-b border-transparent pb-1.5 text-xs tracking-[0.06em] text-[#F4F0E8]/80 transition-colors duration-300 hover:border-[#C1984C] hover:text-[#FAF8F3]"
              >
                <span className="flex items-baseline gap-2">
                  <span className="t-num text-[11px] text-[#C1984C]">{item.number}</span>
                  <span className="font-medium">{item.label}</span>
                </span>
                <ArrowRight className="size-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            ))}
          </motion.nav>
        ) : null}
      </div>
    </section>
  );
}

/**
 * Clean, 100% symmetric 2-column editorial overview section.
 * Replaces awkward overlapping cutout boxes and uneven height mosaics.
 */
export function EventCategoryOverviewBand({
  id,
  eyebrow,
  headline,
  paragraphs,
  imageKey,
  caption,
  highlights,
  surface = "softwhite",
}: {
  id?: string;
  eyebrow: string;
  headline: string;
  paragraphs: readonly string[];
  imageKey: EventImageKey;
  caption?: string;
  highlights?: readonly { label: string; value: string }[];
  surface?: "softwhite" | "paper";
}) {
  const media = eventMedia[imageKey];
  const bgClass = surface === "paper" ? "bg-[#F4F0E8]" : "bg-[#FAF8F3]";

  return (
    <section
      id={id}
      data-header-theme="light"
      className={`${bgClass} scroll-mt-24 py-20 text-[#252A23] md:py-28`}
    >
      <div className="editorial-grid grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <LuxuryReveal className="lg:col-span-6">
          <p className="eyebrow text-[#9E7832]">{eyebrow}</p>
          <h2 className="t-h2 mt-4 text-balance text-[#252A23]">{headline}</h2>
          <div className="mt-6 space-y-4 text-[#4A5046]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="t-body">
                {paragraph}
              </p>
            ))}
          </div>

          {highlights && highlights.length > 0 ? (
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-[#252A23]/12 pt-7">
              {highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#9E7832]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-display text-lg font-medium text-[#252A23] md:text-xl">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </LuxuryReveal>

        <LuxuryReveal delay={0.1} className="lg:col-span-6">
          <figure>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915]">
              <motion.img
                src={media.src}
                alt={media.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.95, ease: LUXURY_EASE }}
                className="h-full w-full object-cover"
              />
            </div>
            {caption || media.caption ? (
              <figcaption className="mt-3 text-xs tracking-[0.04em] text-[#4A5046]/80">
                {caption ?? media.caption}
              </figcaption>
            ) : null}
          </figure>
        </LuxuryReveal>
      </div>
    </section>
  );
}

export interface EditorialStageItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  imageKey: EventImageKey;
  caption?: string;
  link?: {
    label: string;
    to: "/events/$category/$sub" | "/events/$category" | "/contact";
    params?: { category: EventCategorySlug; sub?: string };
    search?: { event?: string; occasion?: string } | undefined;
  };
}

/**
 * Signature Framer Motion interactive showcase:
 * Clean symmetric 2-column split (interactive numbered rail on left + crossfading 4:3 visual frame on right)
 * with gliding layoutId active indicator and seamless zero-flash overlapping crossfade transitions.
 */
export function InteractiveEditorialStage({
  id,
  eyebrow,
  headline,
  intro,
  items,
  layoutGroupId,
  surface = "charcoal",
}: {
  id?: string;
  eyebrow: string;
  headline: string;
  intro?: string;
  items: readonly EditorialStageItem[];
  layoutGroupId: string;
  surface?: "charcoal" | "paper" | "softwhite";
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex] ?? items[0]!;
  const activeMedia = eventMedia[active.imageKey];
  const isDark = surface === "charcoal";

  const bgClass = isDark
    ? "bg-[#252A23] text-[#F4F0E8]"
    : surface === "paper"
      ? "bg-[#F4F0E8] text-[#252A23]"
      : "bg-[#FAF8F3] text-[#252A23]";

  return (
    <section
      id={id}
      data-header-theme={isDark ? "dark" : "light"}
      className={`${bgClass} scroll-mt-24 py-20 md:py-28`}
    >
      <div className="editorial-grid">
        <LuxuryReveal
          className={`grid items-end gap-6 border-b pb-10 lg:grid-cols-12 ${
            isDark ? "border-[#F4F0E8]/14" : "border-[#252A23]/12"
          }`}
        >
          <div className="lg:col-span-7">
            <p className={`eyebrow ${isDark ? "text-[#C1984C]" : "text-[#9E7832]"}`}>{eyebrow}</p>
            <h2
              className={`t-h2 mt-3 text-balance ${isDark ? "text-[#FAF8F3]" : "text-[#252A23]"}`}
            >
              {headline}
            </h2>
          </div>
          {intro ? (
            <p
              className={`t-body lg:col-span-5 lg:text-right ${
                isDark ? "text-[#F4F0E8]/76" : "text-[#4A5046]"
              }`}
            >
              {intro}
            </p>
          ) : null}
        </LuxuryReveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive numbered list on left (5 cols) */}
          <div role="tablist" aria-label={headline} className="flex flex-col lg:col-span-5">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group relative cursor-pointer border-b py-5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C] ${
                    isDark ? "border-[#F4F0E8]/12" : "border-[#252A23]/12"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId={`${layoutGroupId}-indicator`}
                      transition={{ duration: 0.42, ease: LUXURY_EASE }}
                      className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#C1984C]"
                    />
                  ) : null}

                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`t-num text-xs transition-colors duration-300 ${
                          isActive
                            ? "text-[#C1984C]"
                            : isDark
                              ? "text-[#F4F0E8]/45 group-hover:text-[#C1984C]"
                              : "text-[#252A23]/45 group-hover:text-[#9E7832]"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`font-display text-xl font-medium tracking-[-0.01em] transition-colors duration-300 md:text-2xl ${
                          isActive
                            ? isDark
                              ? "text-[#FAF8F3]"
                              : "text-[#252A23]"
                            : isDark
                              ? "text-[#F4F0E8]/62 group-hover:text-[#FAF8F3]"
                              : "text-[#252A23]/60 group-hover:text-[#252A23]"
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>

                    <ArrowRight
                      className={`size-4 shrink-0 transition-all duration-300 ${
                        isActive
                          ? "translate-x-0 text-[#C1984C] opacity-100"
                          : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                      }`}
                    />
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        key={`${item.id}-body`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <p
                          className={`mt-3 pl-8 text-[15px] leading-relaxed ${
                            isDark ? "text-[#F4F0E8]/80" : "text-[#4A5046]"
                          }`}
                        >
                          {item.description}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Seamless overlapping crossfade frame on right (7 cols) — zero black flash */}
          <div className="lg:sticky lg:top-28 lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915]">
              {items.map((item, idx) => {
                const media = eventMedia[item.imageKey];
                const isActive = idx === activeIndex;
                return (
                  <motion.div
                    key={item.id}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.03,
                    }}
                    transition={{ duration: 0.52, ease: LUXURY_EASE }}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 ${isActive ? "z-10" : "pointer-events-none z-0"}`}
                  >
                    <img
                      src={media.src}
                      alt={media.alt}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
                    />
                  </motion.div>
                );
              })}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-[#161915]/88 via-[#161915]/36 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 p-5 md:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: LUXURY_EASE }}
                  >
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#C1984C]">
                      {active.number} · {active.subtitle ?? active.title}
                    </p>
                    <p className="mt-1 text-sm text-[#FAF8F3]/92">
                      {active.caption ?? activeMedia.caption ?? activeMedia.alt}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {active.link?.to === "/events/$category/$sub" && active.link.params?.sub ? (
                  <Link
                    to="/events/$category/$sub"
                    params={{
                      category: active.link.params.category,
                      sub: active.link.params.sub,
                    }}
                    className="group/cta inline-flex shrink-0 items-center gap-2 border border-[#FAF8F3]/35 bg-[#161915]/65 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-[#FAF8F3] backdrop-blur-xs transition-colors duration-300 hover:border-[#C1984C] hover:bg-[#C1984C] hover:text-[#161915]"
                  >
                    <span>{active.link.label}</span>
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export interface OccasionFilterGroup {
  id: string;
  label: string;
  slugs?: readonly string[];
}

/**
 * Clean, balanced, symmetrical grid of sub-occasions for category pages.
 * - Uses per-occasion heroImageOverride so every card displays a distinct curated photograph.
 * - Supports 2-column (4 items) or 3-column (3, 6, 9, or 5+1 bespoke card) symmetry.
 * - Optional interactive filter bar with gliding Framer Motion layoutId underline.
 */
export function SymmetricOccasionsGrid({
  id,
  eyebrow,
  headline,
  intro,
  categorySlug,
  occasions,
  columns = 3,
  filters,
  cardImageOverrides,
  closingCard,
  surface = "paper",
}: {
  id?: string;
  eyebrow: string;
  headline: string;
  intro?: string;
  categorySlug: EventCategorySlug;
  occasions: readonly OccasionData[];
  columns?: 2 | 3;
  filters?: readonly OccasionFilterGroup[];
  cardImageOverrides?: Partial<Record<string, EventImageKey>>;
  closingCard?: {
    number: string;
    eyebrow: string;
    title: string;
    body: string;
    ctaLabel: string;
    search?: { event?: string; occasion?: string } | undefined;
  };
  surface?: "paper" | "softwhite";
}) {
  const [activeFilter, setActiveFilter] = useState(filters?.[0]?.id ?? "all");
  const bgClass = surface === "softwhite" ? "bg-[#FAF8F3]" : "bg-[#F4F0E8]";
  const cardBgClass = surface === "softwhite" ? "bg-[#F4F0E8]" : "bg-[#FAF8F3]";

  const currentFilter = filters?.find((f) => f.id === activeFilter);
  const visibleOccasions =
    currentFilter?.slugs && currentFilter.slugs.length > 0
      ? occasions.filter((o) => currentFilter.slugs!.includes(o.slug))
      : occasions;

  const gridColsClass =
    columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id={id}
      data-header-theme="light"
      className={`${bgClass} scroll-mt-24 py-20 text-[#252A23] md:py-28`}
    >
      <div className="editorial-grid">
        <LuxuryReveal className="grid items-end gap-6 border-b border-[#252A23]/12 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#9E7832]">{eyebrow}</p>
            <h2 className="t-h2 mt-3 text-balance text-[#252A23]">{headline}</h2>
          </div>
          {intro ? (
            <p className="t-body text-[#4A5046] lg:col-span-5 lg:text-right">{intro}</p>
          ) : null}
        </LuxuryReveal>

        {filters && filters.length > 0 ? (
          <div
            role="tablist"
            aria-label="Filter occasions"
            className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-[#252A23]/10 pb-3"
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
                  className={`relative cursor-pointer pb-2 text-xs uppercase tracking-[0.14em] transition-colors duration-200 ${
                    isSelected
                      ? "font-medium text-[#252A23]"
                      : "text-[#4A5046]/75 hover:text-[#252A23]"
                  }`}
                >
                  <span>{group.label}</span>
                  <span className="t-num ml-2 text-[11px] text-[#9E7832]">
                    {String(count).padStart(2, "0")}
                  </span>
                  {isSelected ? (
                    <motion.span
                      layoutId={`occasion-filter-underline-${categorySlug}`}
                      transition={{ duration: 0.36, ease: LUXURY_EASE }}
                      className="absolute inset-x-0 bottom-[-13px] h-[2px] bg-[#9E7832]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}

        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: LUXURY_EASE }}
          className={`mt-12 grid gap-8 ${gridColsClass}`}
        >
          {visibleOccasions.map((occasion, idx) => {
            const cfg = getOccasionVisualConfig(categorySlug, occasion.slug);
            const media =
              eventMedia[
                cardImageOverrides?.[occasion.slug] ??
                  cfg.heroImageOverride ??
                  occasion.heroImageKey
              ];
            return (
              <motion.article
                key={occasion.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.52,
                  delay: Math.min(idx * 0.045, 0.22),
                  ease: LUXURY_EASE,
                }}
                className={`group flex flex-col border border-[#252A23]/10 ${cardBgClass} transition-colors duration-300 hover:border-[#C1984C]/60`}
              >
                <Link
                  to="/events/$category/$sub"
                  params={{ category: categorySlug, sub: occasion.slug }}
                  className="flex h-full flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${media.objectPosition ?? "object-center"}`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#161915]/72 via-[#161915]/25 to-transparent"
                    />
                    <span className="t-num absolute left-4 top-4 text-xs font-medium tracking-[0.14em] text-[#FAF8F3]">
                      {occasion.number}
                    </span>
                  </div>

                  <div className="relative flex flex-1 flex-col justify-between p-6 md:p-7">
                    <div>
                      <h3 className="font-display text-2xl font-medium tracking-[-0.01em] text-[#252A23] transition-colors duration-300 group-hover:text-[#7A382B]">
                        {occasion.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-[#4A5046]">
                        {occasion.categoryDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#252A23]/10 pt-4">
                      <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#252A23] transition-colors duration-300 group-hover:text-[#9E7832]">
                        Explore {occasion.title}
                      </span>
                      <ArrowRight className="size-4 text-[#9E7832] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>

                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#C1984C] transition-transform duration-500 ease-out group-hover:scale-x-100"
                    />
                  </div>
                </Link>
              </motion.article>
            );
          })}

          {closingCard && activeFilter === (filters?.[0]?.id ?? "all") ? (
            <motion.article
              key="closing-enquiry-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.52, delay: 0.18, ease: LUXURY_EASE }}
              className="group flex flex-col justify-between border border-[#252A23]/20 bg-[#252A23] p-7 text-[#FAF8F3] md:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-[#C1984C]">{closingCard.eyebrow}</span>
                  <span className="t-num text-xs text-[#C1984C]/80">{closingCard.number}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium leading-snug text-[#FAF8F3] md:text-3xl">
                  {closingCard.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[#F4F0E8]/78">
                  {closingCard.body}
                </p>
              </div>

              <Link
                to="/contact"
                search={{
                  event: closingCard.search?.event,
                  occasion: closingCard.search?.occasion,
                }}
                className="mt-8 inline-flex items-center justify-between border-t border-[#F4F0E8]/16 pt-5 text-xs font-medium uppercase tracking-[0.14em] text-[#C1984C] transition-colors duration-300 hover:text-[#FAF8F3]"
              >
                <span>{closingCard.ctaLabel}</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.article>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Clean 4-column symmetric card band for structured capability modules
 * (e.g. Destinations "What travels with the brief").
 */
export function SymmetricModulesGrid({
  id,
  eyebrow,
  headline,
  intro,
  modules,
  surface = "paper",
}: {
  id?: string;
  eyebrow: string;
  headline: string;
  intro?: string;
  modules: readonly { title: string; body: string }[];
  surface?: "paper" | "softwhite";
}) {
  const bgClass = surface === "softwhite" ? "bg-[#FAF8F3]" : "bg-[#F4F0E8]";
  const cardBgClass = surface === "softwhite" ? "bg-[#F4F0E8]" : "bg-[#FAF8F3]";

  return (
    <section
      id={id}
      data-header-theme="light"
      className={`${bgClass} scroll-mt-24 py-20 text-[#252A23] md:py-28`}
    >
      <div className="editorial-grid">
        <LuxuryReveal className="grid items-end gap-6 border-b border-[#252A23]/12 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#9E7832]">{eyebrow}</p>
            <h2 className="t-h2 mt-3 text-balance text-[#252A23]">{headline}</h2>
          </div>
          {intro ? (
            <p className="t-body text-[#4A5046] lg:col-span-5 lg:text-right">{intro}</p>
          ) : null}
        </LuxuryReveal>

        <LuxuryStagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {modules.map((mod, idx) => (
            <LuxuryStaggerItem
              key={mod.title}
              className={`group relative flex flex-col justify-between border border-[#252A23]/10 ${cardBgClass} p-7 transition-colors duration-300 hover:border-[#C1984C]/60`}
            >
              <div>
                <span className="t-num text-xs text-[#9E7832]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium text-[#252A23]">
                  {mod.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4A5046]">{mod.body}</p>
              </div>
              <span
                aria-hidden="true"
                className="mt-6 block h-px w-8 bg-[#C1984C]/60 transition-all duration-500 group-hover:w-full group-hover:bg-[#C1984C]"
              />
            </LuxuryStaggerItem>
          ))}
        </LuxuryStagger>
      </div>
    </section>
  );
}
