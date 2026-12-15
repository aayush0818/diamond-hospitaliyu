import { Maximize2 } from "lucide-react";
import { useCallback, useState } from "react";
import {
  LuxuryReveal,
  LuxuryStagger,
  LuxuryStaggerItem,
} from "@/components/framer-motion-primitives";
import { EventLightbox } from "@/components/events/EventLightbox";
import { eventMedia } from "@/lib/event-images";
import type { EventImageKey } from "@/lib/events-data";

export function EventGalleryMosaic({
  eyebrow = "CURATED MOMENTS",
  headline = "A glimpse across settings and seasons.",
  body,
  imageKeys,
  surface = "softwhite",
  variant = "symmetric",
}: {
  eyebrow?: string;
  headline?: string;
  body?: string;
  imageKeys: readonly EventImageKey[];
  surface?: "paper" | "softwhite" | "charcoal";
  variant?: "symmetric" | "mosaic" | "grid" | "photo-story";
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const assets = imageKeys.map((key) => eventMedia[key]);

  const handleClose = useCallback(() => setActiveIndex(null), []);
  const handleStep = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => {
        if (prev === null) return null;
        return (prev + delta + assets.length) % assets.length;
      });
    },
    [assets.length],
  );

  const isDark = surface === "charcoal";
  const bgClass = isDark
    ? "bg-[#252A23] text-[#F4F0E8]"
    : surface === "softwhite"
      ? "bg-[#FAF8F3] text-[#252A23]"
      : "bg-[#F4F0E8] text-[#252A23]";

  return (
    <section data-header-theme={isDark ? "dark" : "light"} className={`${bgClass} py-20 md:py-28`}>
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
          {body ? (
            <p
              className={`t-body lg:col-span-5 lg:text-right ${
                isDark ? "text-[#F4F0E8]/76" : "text-[#4A5046]"
              }`}
            >
              {body}
            </p>
          ) : null}
        </LuxuryReveal>

        {variant === "photo-story" ? (
          /* Preserved 3-image photo story layout for individual sub-event pages */
          <div className="mt-12 grid gap-4 md:grid-cols-12 md:gap-5">
            {assets.slice(0, 3).map((asset, idx) => {
              const spanClass =
                idx === 0
                  ? "md:col-span-12 aspect-[16/9] lg:aspect-[21/9]"
                  : idx === 1
                    ? "md:col-span-7 aspect-[4/3] lg:h-[420px] lg:aspect-auto"
                    : "md:col-span-5 aspect-[4/3] lg:h-[420px] lg:aspect-auto";

              return (
                <button
                  key={`${asset.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View larger photograph: ${asset.caption ?? asset.alt}`}
                  className={`group relative block w-full cursor-pointer overflow-hidden bg-[#161915] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C] ${spanClass}`}
                >
                  <img
                    src={asset.src}
                    alt={asset.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161915]/78 via-[#161915]/12 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-5">
                    <div className="min-w-0">
                      {asset.categoryLabel ? (
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#C1984C]">
                          {asset.categoryLabel}
                        </p>
                      ) : null}
                      <p className="mt-1 line-clamp-1 text-sm text-[#FAF8F3]">
                        {asset.caption ?? asset.alt}
                      </p>
                    </div>
                    <span className="flex size-9 shrink-0 items-center justify-center border border-[#FAF8F3]/30 bg-[#161915]/55 text-[#FAF8F3] transition-colors duration-200 group-hover:border-[#C1984C] group-hover:text-[#C1984C]">
                      <Maximize2 className="size-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          /* Clean, uniform symmetric 3-column editorial gallery with Framer Motion stagger */
          <LuxuryStagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {assets.map((asset, idx) => (
              <LuxuryStaggerItem key={`${asset.src}-${idx}`}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View larger photograph: ${asset.caption ?? asset.alt}`}
                  className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#161915] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C]"
                >
                  <img
                    src={asset.src}
                    alt={asset.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161915]/80 via-[#161915]/14 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <div className="min-w-0">
                      {asset.categoryLabel ? (
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#C1984C]">
                          {asset.categoryLabel}
                        </p>
                      ) : null}
                      <p className="mt-1 line-clamp-1 text-sm text-[#FAF8F3]">
                        {asset.caption ?? asset.alt}
                      </p>
                    </div>
                    <span className="flex size-9 shrink-0 items-center justify-center border border-[#FAF8F3]/30 bg-[#161915]/55 text-[#FAF8F3] transition-colors duration-200 group-hover:border-[#C1984C] group-hover:text-[#C1984C]">
                      <Maximize2 className="size-3.5" />
                    </span>
                  </div>
                </button>
              </LuxuryStaggerItem>
            ))}
          </LuxuryStagger>
        )}
      </div>

      <EventLightbox
        items={assets}
        activeIndex={activeIndex}
        onClose={handleClose}
        onStep={handleStep}
      />
    </section>
  );
}
