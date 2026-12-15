import { ClientOnly } from "@tanstack/react-router";
import { Map as MapIcon, X } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { LuxuryReveal, MaskedEditorialLines } from "@/components/framer-motion-primitives";
import { useInViewOnce } from "@/lib/use-in-view-observer";
import { INDIA_EVENT_CITIES, INDIA_SECTION } from "@/lib/venues-data";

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
      data-header-theme="light"
      aria-labelledby="diamond-across-india-heading"
      className="border-t border-ink/10 bg-ivory py-20 text-ink lg:py-28"
    >
      <div className="editorial-grid">
        {/* Section header */}
        <LuxuryReveal className="grid grid-cols-1 items-end gap-6 pb-10 md:gap-8 lg:grid-cols-12 lg:gap-6 lg:pb-14">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold" />
              <p className="eyebrow text-antique-gold">{INDIA_SECTION.eyebrow}</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              text={INDIA_SECTION.headline}
              maxCharsPerLine={28}
              className="t-h2 mt-4 text-ink"
            />
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="t-body text-ink/72">{INDIA_SECTION.copy}</p>
          </div>
        </LuxuryReveal>

        {/* Mobile lightweight city spotlight (avoids MapLibre WebGL/tile cost until requested) */}
        {!isDesktop && !mobileMapOpen && spotlightCity ? (
          <div
            data-testid="mobile-city-spotlight"
            className="border border-ink/10 bg-linen p-5 text-ink"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="t-num text-antique-gold">{spotlightCity.number}</span>
                <span aria-hidden="true" className="h-px w-4 bg-ink/20" />
                <span className="eyebrow text-ink/60">{spotlightCity.state}</span>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[.1em] text-ink/60">
                7 cities
              </span>
            </div>
            <p className="mt-2 font-display text-[26px] leading-tight text-ink">
              {spotlightCity.displayLabel}
            </p>
            <p className="mt-2 text-[14px] leading-[1.58] text-ink/72">{spotlightCity.note}</p>
            <button
              type="button"
              onClick={() => setMobileMapOpen(true)}
              data-testid="open-mobile-india-map"
              className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-ink/20 bg-ivory px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[.14em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
            >
              <MapIcon className="size-3.5 text-antique-gold" aria-hidden="true" />
              <span>Explore interactive map</span>
            </button>
          </div>
        ) : null}

        {/* Full-width custom interactive India map on clean warm ivory/linen surface */}
        <div
          ref={mapWrapRef}
          className={
            !isDesktop && !mobileMapOpen
              ? "hidden"
              : "relative h-[380px] w-full overflow-hidden border border-ink/10 bg-linen sm:h-[460px] lg:h-[550px]"
          }
        >
          {!isDesktop && mobileMapOpen ? (
            <button
              type="button"
              onClick={() => setMobileMapOpen(false)}
              aria-label="Close interactive map"
              className="absolute right-3 top-3 z-20 inline-flex min-h-[44px] items-center gap-1.5 border border-ink/15 bg-ivory/95 px-3 text-[11px] font-semibold uppercase tracking-[.12em] text-ink shadow-sm backdrop-blur-sm"
            >
              <X className="size-3.5" aria-hidden="true" />
              <span>Hide map</span>
            </button>
          ) : null}

          {shouldMountMap ? (
            <ClientOnly
              fallback={
                <div className="flex h-full w-full items-center justify-center bg-linen text-sm text-ink/65">
                  Loading India map…
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center bg-linen text-sm text-ink/65">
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
            <div className="flex h-full w-full items-center justify-center bg-linen text-sm text-ink/65">
              Preparing India map…
            </div>
          )}
        </div>

        {/* Horizontal 7-city index row beneath the map */}
        <div
          aria-label="Selected event cities across India"
          className="mt-0 grid grid-cols-2 border-x border-b border-ink/10 bg-ivory sm:grid-cols-4 lg:grid-cols-7 lg:divide-x lg:divide-ink/10"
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
                className={`group relative min-h-[44px] cursor-pointer border-b border-ink/10 px-4 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-antique-gold lg:border-b-0 lg:px-4 lg:py-5 ${
                  isSelected ? "bg-linen" : isHovered ? "bg-linen/60" : "bg-ivory"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] transition-colors duration-300 ${
                    isSelected ? "bg-gold" : isHovered ? "bg-gold/55" : "bg-transparent"
                  }`}
                />
                <span className="t-num block text-antique-gold">{city.number}</span>
                <span className="mt-1.5 block font-display text-[18px] leading-[1.18] text-ink">
                  {city.displayLabel}
                </span>
                <span className="mt-1 block text-[11px] uppercase tracking-[.07em] text-ink/60">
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
