import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Map as MapIcon, X } from "lucide-react";
import { INDIA_EVENT_CITIES, INDIA_SECTION } from "@/lib/venues-data";
import { useInViewOnce } from "@/lib/use-in-view-observer";

const VenueMap = lazy(() => import("@/components/venue-map"));

export function VenuesDestinationsSection() {
  const [activeCity, setActiveCity] = useState<number | null>(5); // Default spotlight on Mumbai (06)
  const [hoveredCity, setHoveredCity] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(false);
  const [mobileMapOpen, setMobileMapOpen] = useState<boolean>(false);
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const nearMap = useInViewOnce(mapWrapRef, "320px 0px");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const shouldMountMap = isDesktop ? nearMap : mobileMapOpen;
  const spotlightCity =
    activeCity !== null ? INDIA_EVENT_CITIES[activeCity] : INDIA_EVENT_CITIES[5];

  return (
    <section
      aria-labelledby="diamond-across-india-heading"
      className="border-t border-[#252A23]/12 bg-[#F4F0E8] py-16 text-[#252A23] md:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16 xl:px-20">
        {/* Section header */}
        <header className="grid grid-cols-1 items-end gap-6 pb-8 md:gap-8 md:pb-10 lg:grid-cols-12 lg:gap-6 lg:pb-14">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#9E7832]">{INDIA_SECTION.eyebrow}</p>
            <h2 id="diamond-across-india-heading" className="mt-4 leading-[1.08] text-[#161915]">
              {INDIA_SECTION.headline}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[16px] leading-[1.62] text-[#4A5046]">{INDIA_SECTION.copy}</p>
          </div>
        </header>

        {/* Mobile lightweight city spotlight (avoids MapLibre WebGL/tile cost until requested) */}
        {!isDesktop && !mobileMapOpen && spotlightCity ? (
          <div
            data-testid="mobile-city-spotlight"
            className="border border-[#252A23]/15 bg-[#EFE9DC] p-5 text-[#252A23]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="t-num text-[#9E7832]">{spotlightCity.number}</span>
                <span aria-hidden="true" className="h-px w-4 bg-[#252A23]/22" />
                <span className="eyebrow text-[#4A5046]">{spotlightCity.state}</span>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#4A5046]">
                7 cities
              </span>
            </div>
            <p className="mt-2 font-display text-[26px] leading-tight text-[#161915]">
              {spotlightCity.displayLabel}
            </p>
            <p className="mt-2 text-[14px] leading-[1.58] text-[#4A5046]">{spotlightCity.note}</p>
            <button
              type="button"
              onClick={() => setMobileMapOpen(true)}
              data-testid="open-mobile-india-map"
              className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#252A23]/25 bg-[#FAF8F3] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[.14em] text-[#161915] transition-colors hover:border-[#9E7832] hover:text-[#9E7832]"
            >
              <MapIcon className="size-3.5 text-[#9E7832]" aria-hidden="true" />
              <span>Explore interactive map</span>
            </button>
          </div>
        ) : null}

        {/* Full-width custom interactive India map (auto-mounts near viewport on md+; on-demand on mobile) */}
        <div
          ref={mapWrapRef}
          className={
            !isDesktop && !mobileMapOpen
              ? "hidden"
              : "relative h-[380px] w-full overflow-hidden border border-[#252A23]/15 bg-[#EFE9DC] sm:h-[460px] lg:h-[550px]"
          }
        >
          {!isDesktop && mobileMapOpen ? (
            <button
              type="button"
              onClick={() => setMobileMapOpen(false)}
              aria-label="Close interactive map"
              className="absolute right-3 top-3 z-20 inline-flex min-h-[44px] items-center gap-1.5 border border-[#252A23]/20 bg-[#FAF8F3]/95 px-3 text-[11px] font-semibold uppercase tracking-[.12em] text-[#161915] shadow-sm backdrop-blur-sm"
            >
              <X className="size-3.5" aria-hidden="true" />
              <span>Hide map</span>
            </button>
          ) : null}

          {shouldMountMap ? (
            <ClientOnly
              fallback={
                <div className="flex h-full w-full items-center justify-center bg-[#EFE9DC] text-sm text-[#4A5046]">
                  Loading India map…
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center bg-[#EFE9DC] text-sm text-[#4A5046]">
                    Loading India map…
                  </div>
                }
              >
                <VenueMap
                  active={activeCity}
                  hovered={hoveredCity}
                  onSelect={(idx) => setActiveCity((prev) => (prev === idx ? null : idx))}
                  onHover={setHoveredCity}
                  onResetView={() => setActiveCity(null)}
                />
              </Suspense>
            </ClientOnly>
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#EFE9DC] text-sm text-[#4A5046]">
              Preparing India map…
            </div>
          )}
        </div>

        {/* Horizontal 7-city index row beneath the map */}
        <div
          aria-label="Selected event cities across India"
          className="mt-0 grid grid-cols-2 border-x border-b border-[#252A23]/15 bg-[#FAF8F3] sm:grid-cols-4 lg:grid-cols-7 lg:divide-x lg:divide-[#252A23]/14"
        >
          {INDIA_EVENT_CITIES.map((city, idx) => {
            const isSelected = activeCity === idx;
            const isHovered = hoveredCity === idx;

            return (
              <button
                key={city.id}
                type="button"
                data-testid={`india-city-btn-${city.id}`}
                aria-pressed={isSelected}
                onClick={() => setActiveCity((prev) => (prev === idx && isDesktop ? null : idx))}
                onMouseEnter={() => setHoveredCity(idx)}
                onMouseLeave={() => setHoveredCity(null)}
                className={`group relative min-h-[44px] border-b border-[#252A23]/12 px-4 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9E7832] lg:border-b-0 lg:px-4 lg:py-5 ${
                  isSelected ? "bg-[#F4F0E8]" : isHovered ? "bg-[#F4F0E8]/60" : "bg-[#FAF8F3]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] transition-colors duration-300 ${
                    isSelected ? "bg-[#C1984C]" : isHovered ? "bg-[#C1984C]/55" : "bg-transparent"
                  }`}
                />
                <span className="t-num block text-[#9E7832]">{city.number}</span>
                <span className="mt-1.5 block font-display text-[18px] leading-[1.18] text-[#161915]">
                  {city.displayLabel}
                </span>
                <span className="mt-1 block text-[11px] uppercase tracking-[.07em] text-[#4A5046]">
                  {city.state}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
