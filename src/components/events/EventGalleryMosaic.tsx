import { Link } from "@tanstack/react-router";
import { ArrowRight, Expand } from "lucide-react";
import { useCallback, useState } from "react";
import { Heading } from "@/components/internal";
import { eventMedia, type EventMediaAsset } from "@/lib/event-images";
import type { EventImageKey } from "@/lib/events-data";
import { EventLightbox } from "@/components/events/EventLightbox";

export type GalleryLayoutVariant = "mosaic" | "centre-focal" | "strip" | "photo-story";

function getMosaicTileClasses(index: number, total: number): string {
  if (total === 3) {
    if (index === 0) return "md:col-span-7 aspect-[16/10] md:h-[460px] md:aspect-auto";
    if (index === 1) return "md:col-span-5 aspect-[3/4] md:h-[460px] md:aspect-auto";
    return "md:col-span-12 aspect-[21/9] md:h-[360px] md:aspect-auto";
  }
  if (total === 4) {
    if (index === 0) return "md:col-span-7 aspect-[16/10] md:h-[430px] md:aspect-auto";
    if (index === 1) return "md:col-span-5 aspect-[4/3] md:h-[430px] md:aspect-auto";
    if (index === 2) return "md:col-span-5 aspect-[4/3] md:h-[360px] md:aspect-auto";
    return "md:col-span-7 aspect-[16/10] md:h-[360px] md:aspect-auto";
  }
  if (total === 5) {
    if (index === 0) return "md:col-span-7 aspect-[16/10] md:h-[430px] md:aspect-auto";
    if (index === 1) return "md:col-span-5 aspect-[4/3] md:h-[430px] md:aspect-auto";
    return "md:col-span-4 aspect-[4/3] md:h-[320px] md:aspect-auto";
  }
  const pattern = [
    "md:col-span-7 aspect-[16/10] md:h-[440px] md:aspect-auto",
    "md:col-span-5 aspect-[4/3] md:h-[440px] md:aspect-auto",
    "md:col-span-4 aspect-[3/4] md:h-[380px] md:aspect-auto",
    "md:col-span-5 aspect-[4/3] md:h-[380px] md:aspect-auto",
    "md:col-span-3 aspect-[3/4] md:h-[380px] md:aspect-auto",
    "md:col-span-7 aspect-[16/10] md:h-[360px] md:aspect-auto",
    "md:col-span-5 aspect-[4/3] md:h-[360px] md:aspect-auto",
    "md:col-span-12 aspect-[21/9] md:h-[360px] md:aspect-auto",
  ];
  return pattern[index % pattern.length]!;
}

/**
 * Component H: Event Gallery supporting 4 editorial compositions
 * (mosaic, centre-focal for Weddings, varied-ratio horizontal strip for Private,
 * and 3-frame large + portrait + food-detail photo-story for Occasion pages).
 */
export function EventGalleryMosaic({
  eyebrow,
  headline,
  body,
  imageKeys,
  ctaLabel,
  surface = "paper",
  variant = "mosaic",
}: {
  eyebrow: string;
  headline: string;
  body?: string;
  imageKeys: readonly EventImageKey[];
  ctaLabel?: string;
  surface?: "paper" | "softwhite" | "charcoal";
  variant?: GalleryLayoutVariant;
}) {
  const items: EventMediaAsset[] = imageKeys.map((key) => eventMedia[key]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setOpenIndex(null), []);
  const handleStep = useCallback(
    (delta: number) => {
      setOpenIndex((current) =>
        current === null ? null : (current + delta + items.length) % items.length,
      );
    },
    [items.length],
  );

  const isDark = surface === "charcoal";
  const bgClass = isDark
    ? "bg-[#252A23] text-[#F4F0E8]"
    : surface === "softwhite"
      ? "bg-[#FAF8F3] text-[#252A23]"
      : "bg-[#F4F0E8] text-[#252A23]";

  const renderTile = (item: EventMediaAsset, index: number, className: string) => (
    <button
      key={`${item.src}-${index}`}
      type="button"
      onClick={() => setOpenIndex(index)}
      aria-label={`View ${item.caption ?? item.alt} larger`}
      className={`group relative flex w-full cursor-pointer flex-col overflow-hidden bg-[#161915] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C] ${className}`}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.035] ${item.objectPosition ?? "object-center"}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#161915]/88 via-[#161915]/38 to-transparent"
      />
      <div className="relative z-10 flex flex-1 flex-col justify-between p-4 md:p-5">
        <div className="flex justify-end">
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center bg-[#161915]/65 text-[#FAF8F3] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          >
            <Expand className="size-3.5" />
          </span>
        </div>
        <div className="text-[#FAF8F3]">
          {item.categoryLabel ? (
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C1984C]">
              {item.categoryLabel}
              {item.illustrative ? " · Illustrative" : ""}
            </span>
          ) : null}
          {item.caption ? (
            <span className="mt-0.5 block text-sm text-[#FAF8F3]/92">{item.caption}</span>
          ) : null}
        </div>
      </div>
    </button>
  );

  return (
    <section data-header-theme={isDark ? "dark" : "light"} className={`${bgClass} py-20 md:py-28`}>
      <div className="editorial-grid">
        <div
          className={`grid items-end gap-6 border-b pb-10 lg:grid-cols-12 ${
            isDark ? "border-[#F4F0E8]/15" : "border-[#252A23]/14"
          }`}
        >
          <div className="lg:col-span-7">
            <p className={`eyebrow ${isDark ? "text-[#C1984C]" : "text-[#7A382B]"}`}>{eyebrow}</p>
            <Heading
              className={`mt-4 ${isDark ? "text-[#FAF8F3]" : "text-[#252A23]"}`}
              lines={[headline]}
            />
          </div>
          {body || ctaLabel ? (
            <div className="lg:col-span-4 lg:col-start-9">
              {body ? (
                <p className={`t-body ${isDark ? "text-[#F4F0E8]/80" : "text-[#4A5046]"}`}>
                  {body}
                </p>
              ) : null}
              {ctaLabel ? (
                <Link
                  to="/gallery"
                  className={`group mt-5 inline-flex min-h-[44px] items-center gap-3 border-b pb-1 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                    isDark
                      ? "border-[#C1984C] text-[#C1984C] hover:border-[#FAF8F3] hover:text-[#FAF8F3]"
                      : "border-[#9E7832] text-[#7A382B] hover:border-[#252A23] hover:text-[#252A23]"
                  }`}
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Variant 1: Centre-focal editorial spread (Weddings) */}
        {variant === "centre-focal" && items.length >= 3 ? (
          <div className="mt-10 grid gap-4 md:grid-cols-12 md:items-center md:gap-5">
            <div className="grid gap-4 md:col-span-3">
              {renderTile(items[0]!, 0, "aspect-[4/3] md:h-[220px] md:aspect-auto")}
              {items[3]
                ? renderTile(items[3]!, 3, "aspect-[4/3] md:h-[220px] md:aspect-auto")
                : null}
            </div>
            <div className="md:col-span-6">
              {renderTile(items[1]!, 1, "aspect-[4/3] md:h-[460px] md:aspect-auto")}
            </div>
            <div className="grid gap-4 md:col-span-3">
              {renderTile(items[2]!, 2, "aspect-[4/3] md:h-[220px] md:aspect-auto")}
              {items[4]
                ? renderTile(items[4]!, 4, "aspect-[4/3] md:h-[220px] md:aspect-auto")
                : null}
            </div>
          </div>
        ) : variant === "strip" ? (
          /* Variant 2: Varied aspect-ratio horizontal photographic strip (Private) */
          <div className="mt-10 flex gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-5">
            {items.map((item, idx) => {
              const widths = [
                "w-[290px] sm:w-[420px] h-[320px] sm:h-[380px]",
                "w-[240px] sm:w-[300px] h-[320px] sm:h-[380px]",
                "w-[310px] sm:w-[460px] h-[320px] sm:h-[380px]",
                "w-[250px] sm:w-[320px] h-[320px] sm:h-[380px]",
              ];
              return (
                <div key={`${item.src}-${idx}`} className="shrink-0">
                  {renderTile(item, idx, widths[idx % widths.length]!)}
                </div>
              );
            })}
          </div>
        ) : variant === "photo-story" && items.length >= 3 ? (
          /* Variant 3: Editorial 3-frame Photo Story (1 Large + 1 Portrait + 1 Food Detail) */
          <div className="mt-10 grid gap-5 md:grid-cols-12">
            <div className="md:col-span-7">
              {renderTile(items[0]!, 0, "aspect-[16/10] md:h-[520px] md:aspect-auto")}
            </div>
            <div className="grid gap-5 md:col-span-5">
              {renderTile(items[1]!, 1, "aspect-[4/3] md:h-[250px] md:aspect-auto")}
              {renderTile(items[2]!, 2, "aspect-[4/3] md:h-[250px] md:aspect-auto")}
            </div>
          </div>
        ) : (
          /* Variant 4: Default asymmetric editorial mosaic */
          <div className="mt-10 grid gap-4 md:grid-cols-12 md:gap-5">
            {items.map((item, index) =>
              renderTile(item, index, getMosaicTileClasses(index, items.length)),
            )}
          </div>
        )}
      </div>

      <EventLightbox
        items={items}
        activeIndex={openIndex}
        onClose={handleClose}
        onStep={handleStep}
      />
    </section>
  );
}
