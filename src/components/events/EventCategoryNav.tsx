import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { eventMedia } from "@/lib/event-images";
import type { EventCategoryData, OccasionData } from "@/lib/events-data";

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
      className="sticky top-0 z-30 border-y border-[#252A23]/14 bg-[#FAF8F3]/95 backdrop-blur-md"
    >
      <div className="editorial-grid flex items-center gap-6 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span className="hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A382B] md:inline">
          {categoryName}
        </span>
        <span
          aria-hidden="true"
          className="hidden h-4 w-px shrink-0 bg-[#252A23]/15 md:inline-block"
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
                className={`relative flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap px-3 text-xs font-medium tracking-[0.02em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9E7832] sm:px-3.5 sm:text-sm ${
                  isActive ? "font-semibold text-[#252A23]" : "text-[#4A5046] hover:text-[#252A23]"
                }`}
              >
                <span
                  className={`t-num text-[11px] ${
                    isActive ? "text-[#9E7832]" : "text-[#4A5046]/65"
                  }`}
                >
                  {occasion.number}
                </span>
                <span>{occasion.title}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-0 h-[2px] origin-left bg-[#C1984C] transition-transform duration-300 ${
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
      className="bg-[#F4F0E8] py-12 text-[#252A23] md:py-16"
    >
      <div className="editorial-grid grid gap-px border-y border-[#252A23]/15 sm:grid-cols-3">
        <Link
          to="/events/$category"
          params={{ category: prev.slug }}
          className="group flex items-center gap-4 py-6 transition-colors hover:text-[#7A382B] sm:pr-6"
        >
          <div className="relative hidden h-16 w-20 shrink-0 overflow-hidden bg-[#161915] md:block">
            <img
              src={prevMedia.src}
              alt={prevMedia.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
            />
          </div>
          <div>
            <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5046]">
              <ArrowLeft className="size-3.5 text-[#9E7832] transition-transform group-hover:-translate-x-1" />
              <span>Previous category</span>
            </span>
            <span className="mt-1.5 block font-display text-2xl">
              {prev.number}. {prev.name}
            </span>
          </div>
        </Link>

        <Link
          to="/events"
          className="group flex flex-col justify-center border-y border-[#252A23]/15 py-6 transition-colors hover:text-[#7A382B] sm:border-x sm:border-y-0 sm:px-6 sm:text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5046]">
            Explore all
          </span>
          <span className="mt-1.5 font-display text-2xl">All Events</span>
        </Link>

        <Link
          to="/events/$category"
          params={{ category: next.slug }}
          className="group flex items-center justify-end gap-4 py-6 text-right transition-colors hover:text-[#7A382B] sm:pl-6"
        >
          <div>
            <span className="flex items-center justify-end gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5046]">
              <span>Next category</span>
              <ArrowRight className="size-3.5 text-[#9E7832] transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-1.5 block font-display text-2xl">
              {next.number}. {next.name}
            </span>
          </div>
          <div className="relative hidden h-16 w-20 shrink-0 overflow-hidden bg-[#161915] md:block">
            <img
              src={nextMedia.src}
              alt={nextMedia.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
            />
          </div>
        </Link>
      </div>
    </nav>
  );
}

/**
 * Related Occasions horizontal navigation WITH small photographic previews for
 * previous and next occasions (Section 06 Part 7), horizontally scrollable on mobile.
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
      className="bg-[#F4F0E8] py-14 text-[#252A23] md:py-20"
    >
      <div className="editorial-grid">
        <p className="eyebrow mb-6 text-[#7A382B]">
          CONTINUE EXPLORING {category.name.toUpperCase()}
        </p>

        <div className="flex gap-4 overflow-x-auto border-y border-[#252A23]/15 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:gap-0 md:overflow-visible md:py-0">
          {prev && prevMedia ? (
            <Link
              to="/events/$category/$sub"
              params={{ category: category.slug, sub: prev.slug }}
              className="group flex min-w-[260px] shrink-0 items-center gap-4 transition-colors hover:text-[#7A382B] md:min-w-0 md:py-7 md:pr-6"
            >
              <div className="relative h-20 w-24 shrink-0 overflow-hidden bg-[#161915]">
                <img
                  src={prevMedia.src}
                  alt={prevMedia.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
              </div>
              <div className="min-w-0">
                <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5046]">
                  <ArrowLeft className="size-3.5 text-[#9E7832] transition-transform group-hover:-translate-x-1" />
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
            className="group flex min-w-[200px] shrink-0 flex-col justify-center border-x border-[#252A23]/15 px-6 text-center transition-colors hover:text-[#7A382B] md:min-w-0 md:py-7"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5046]">
              Back to category
            </span>
            <span className="mt-1.5 font-display text-2xl">{category.name}</span>
          </Link>

          {next && nextMedia ? (
            <Link
              to="/events/$category/$sub"
              params={{ category: category.slug, sub: next.slug }}
              className="group flex min-w-[260px] shrink-0 items-center justify-end gap-4 text-right transition-colors hover:text-[#7A382B] md:min-w-0 md:py-7 md:pl-6"
            >
              <div className="min-w-0">
                <span className="flex items-center justify-end gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5046]">
                  <span>Next</span>
                  <ArrowRight className="size-3.5 text-[#9E7832] transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-1.5 block font-display text-2xl">
                  {next.number}. {next.title}
                </span>
              </div>
              <div className="relative h-20 w-24 shrink-0 overflow-hidden bg-[#161915]">
                <img
                  src={nextMedia.src}
                  alt={nextMedia.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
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
