import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";
import { eventMedia } from "@/lib/event-images";
import {
  eventCategories,
  type EventCategoryData,
  type EventCategorySlug,
  type OccasionData,
} from "@/lib/events-data";

/**
 * Hairline pinned top category selector bar with active gold underline.
 * Anchors navigation across /events and all 6 /events/$category pages.
 */
export function PinnedEventsCategoryBar({
  activeSlug,
}: {
  activeSlug?: EventCategorySlug;
}) {
  return (
    <nav
      aria-label="Event categories"
      data-testid="events-category-selector-bar"
      className="sticky top-16 z-30 border-y border-ink/10 bg-ivory/95 text-ink backdrop-blur-md lg:top-[82px]"
    >
      <div className="editorial-grid overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex min-w-max items-center justify-between gap-2 md:gap-4">
          <Link
            to="/events"
            className={`relative inline-flex min-h-[48px] shrink-0 items-center gap-2 px-3 text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 ${
              !activeSlug ? "font-semibold text-ink" : "text-ink/55 hover:text-ink"
            }`}
          >
            <span>All Events</span>
            {!activeSlug ? (
              <motion.span
                layoutId="events-pinned-category-underline"
                transition={{ duration: 0.36, ease: LUXURY_EASE }}
                className="absolute inset-x-3 bottom-0 h-[2px] bg-gold"
              />
            ) : null}
          </Link>

          <span aria-hidden="true" className="h-4 w-px shrink-0 bg-ink/12" />

          <div className="flex items-center gap-1 md:gap-2">
            {eventCategories.map((cat) => {
              const isActive = activeSlug === cat.slug;
              return (
                <Link
                  key={cat.slug}
                  to="/events/$category"
                  params={{ category: cat.slug }}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative inline-flex min-h-[48px] shrink-0 items-center gap-2 px-3 text-[11px] uppercase tracking-[0.15em] transition-colors duration-200 ${
                    isActive ? "font-semibold text-ink" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  <span
                    className={`t-num text-[10px] ${
                      isActive ? "text-antique-gold" : "text-ink/40"
                    }`}
                  >
                    {cat.number}
                  </span>
                  <span>{cat.name}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="events-pinned-category-underline"
                      transition={{ duration: 0.36, ease: LUXURY_EASE }}
                      className="absolute inset-x-3 bottom-0 h-[2px] bg-gold"
                    />
                  ) : null}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

/**
 * Sticky horizontal occasion index placed below the category intro so visitors
 * can orient themselves and jump cleanly between visual chapters.
 */
export function StickyOccasionNav({
  categoryName,
  occasions,
  activeSlug,
  onSelect,
}: {
  categoryName: string;
  occasions: readonly OccasionData[];
  activeSlug: string;
  onSelect: (slug: string) => void;
}) {
  if (occasions.length === 0) return null;

  return (
    <nav
      aria-label={`${categoryName} occasions index`}
      data-testid="category-occasion-nav"
      className="sticky top-16 z-30 border-y border-ink/10 bg-ivory/95 backdrop-blur-md lg:top-[82px]"
    >
      <div className="editorial-grid flex items-center gap-6 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span className="hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-antique-gold md:inline">
          {categoryName}
        </span>
        <span
          aria-hidden="true"
          className="hidden h-4 w-px shrink-0 bg-ink/15 md:inline-block"
        />
        <div className="flex items-center gap-1 sm:gap-2">
          {occasions.map((occasion) => {
            const isActive = activeSlug === occasion.slug;
            return (
              <button
                key={occasion.slug}
                type="button"
                onClick={() => onSelect(occasion.slug)}
                aria-current={isActive ? "true" : undefined}
                className={`relative flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap px-3 text-xs font-medium tracking-[0.02em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-antique-gold sm:px-3.5 sm:text-sm ${
                  isActive ? "font-semibold text-ink" : "text-ink/60 hover:text-ink"
                }`}
              >
                <span
                  className={`t-num text-[11px] ${
                    isActive ? "text-antique-gold" : "text-ink/45"
                  }`}
                >
                  {occasion.number}
                </span>
                <span>{occasion.title}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-0 h-[2px] origin-left bg-gold transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

/**
 * Previous / All Events / Next category navigation with photographic previews.
 */
export function AdjacentCategoryNav({
  prev,
  next,
}: {
  prev: EventCategoryData;
  next: EventCategoryData;
}) {
  const prevMedia = eventMedia[prev.heroImageKey];
  const nextMedia = eventMedia[next.heroImageKey];

  return (
    <nav
      aria-label="Other event categories"
      data-header-theme="light"
      className="border-t border-ink/10 bg-linen py-12 text-ink md:py-16"
    >
      <div className="editorial-grid grid gap-px border-y border-ink/10 sm:grid-cols-3">
        <Link
          to="/events/$category"
          params={{ category: prev.slug }}
          className="group flex items-center gap-4 py-6 transition-colors hover:text-antique-gold sm:pr-6"
        >
          <div className="relative hidden h-16 w-20 shrink-0 overflow-hidden bg-ink md:block">
            <img
              src={prevMedia.src}
              alt={prevMedia.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="editorial-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
            />
          </div>
          <div>
            <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">
              <ArrowLeft className="size-3.5 text-antique-gold transition-transform group-hover:-translate-x-1" />
              <span>Previous category</span>
            </span>
            <span className="mt-1.5 block font-display text-2xl">
              {prev.number}. {prev.name}
            </span>
          </div>
        </Link>

        <Link
          to="/events"
          className="group flex flex-col justify-center border-y border-ink/10 py-6 transition-colors hover:text-antique-gold sm:border-x sm:border-y-0 sm:px-6 sm:text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">
            Explore all
          </span>
          <span className="mt-1.5 font-display text-2xl">All Events</span>
        </Link>

        <Link
          to="/events/$category"
          params={{ category: next.slug }}
          className="group flex items-center justify-end gap-4 py-6 text-right transition-colors hover:text-antique-gold sm:pl-6"
        >
          <div>
            <span className="flex items-center justify-end gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">
              <span>Next category</span>
              <ArrowRight className="size-3.5 text-antique-gold transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-1.5 block font-display text-2xl">
              {next.number}. {next.name}
            </span>
          </div>
          <div className="relative hidden h-16 w-20 shrink-0 overflow-hidden bg-ink md:block">
            <img
              src={nextMedia.src}
              alt={nextMedia.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="editorial-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
            />
          </div>
        </Link>
      </div>
    </nav>
  );
}

/**
 * Related Occasions horizontal navigation WITH small photographic previews for
 * previous and next occasions.
 */
export function AdjacentOccasionNav({
  category,
  prev,
  next,
}: {
  category: EventCategoryData;
  prev: OccasionData | null;
  next: OccasionData | null;
}) {
  const prevMedia = prev ? eventMedia[prev.heroImageKey] : null;
  const nextMedia = next ? eventMedia[next.heroImageKey] : null;

  return (
    <nav
      aria-label={`More ${category.name} occasions`}
      data-header-theme="light"
      className="border-t border-ink/10 bg-linen py-14 text-ink md:py-20"
    >
      <div className="editorial-grid">
        <p className="eyebrow mb-6 text-antique-gold">
          CONTINUE EXPLORING {category.name.toUpperCase()}
        </p>

        <div className="flex gap-4 overflow-x-auto border-y border-ink/10 py-6 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-0 md:overflow-visible md:py-0 [&::-webkit-scrollbar]:hidden">
          {prev && prevMedia ? (
            <Link
              to="/events/$category/$sub"
              params={{ category: category.slug, sub: prev.slug }}
              className="group flex min-w-[260px] shrink-0 items-center gap-4 transition-colors hover:text-antique-gold md:min-w-0 md:py-7 md:pr-6"
            >
              <div className="relative h-20 w-24 shrink-0 overflow-hidden bg-ink">
                <img
                  src={prevMedia.src}
                  alt={prevMedia.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="editorial-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
              </div>
              <div className="min-w-0">
                <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">
                  <ArrowLeft className="size-3.5 text-antique-gold transition-transform group-hover:-translate-x-1" />
                  <span>Previous</span>
                </span>
                <span className="mt-1.5 block font-display text-2xl">
                  {prev.number}. {prev.title}
                </span>
              </div>
            </Link>
          ) : (
            <div className="hidden md:block" />
          )}

          <Link
            to="/events/$category"
            params={{ category: category.slug }}
            className="group flex min-w-[200px] shrink-0 flex-col justify-center border-x border-ink/10 px-6 text-center transition-colors hover:text-antique-gold md:min-w-0 md:py-7"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">
              Back to category
            </span>
            <span className="mt-1.5 font-display text-2xl">{category.name}</span>
          </Link>

          {next && nextMedia ? (
            <Link
              to="/events/$category/$sub"
              params={{ category: category.slug, sub: next.slug }}
              className="group flex min-w-[260px] shrink-0 items-center justify-end gap-4 text-right transition-colors hover:text-antique-gold md:min-w-0 md:py-7 md:pl-6"
            >
              <div className="min-w-0">
                <span className="flex items-center justify-end gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">
                  <span>Next</span>
                  <ArrowRight className="size-3.5 text-antique-gold transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-1.5 block font-display text-2xl">
                  {next.number}. {next.title}
                </span>
              </div>
              <div className="relative h-20 w-24 shrink-0 overflow-hidden bg-ink">
                <img
                  src={nextMedia.src}
                  alt={nextMedia.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="editorial-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
              </div>
            </Link>
          ) : (
            <div className="hidden md:block" />
          )}
        </div>
      </div>
    </nav>
  );
}
