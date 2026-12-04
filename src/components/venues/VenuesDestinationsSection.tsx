import { lazy, Suspense, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { INDIA_EVENT_CITIES, INDIA_SECTION } from "@/lib/venues-data";

const VenueMap = lazy(() => import("@/components/venue-map"));

export function VenuesDestinationsSection() {
  const [activeCity, setActiveCity] = useState<number | null>(5); // Default spotlight on Mumbai (06)
  const [hoveredCity, setHoveredCity] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="diamond-across-india-heading"
      className="border-t border-[#252A23]/12 bg-[#F4F0E8] py-20 text-[#252A23] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16 xl:px-20">
        {/* Section header */}
        <header className="grid grid-cols-1 items-end gap-8 pb-10 lg:grid-cols-12 lg:gap-6 lg:pb-14">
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

        {/* Full-width custom interactive India map */}
        <div className="h-[400px] w-full overflow-hidden border border-[#252A23]/15 bg-[#EFE9DC] sm:h-[460px] lg:h-[550px]">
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
                onClick={() => setActiveCity((prev) => (prev === idx ? null : idx))}
                onMouseEnter={() => setHoveredCity(idx)}
                onMouseLeave={() => setHoveredCity(null)}
                className={`group relative border-b border-[#252A23]/12 px-4 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9E7832] lg:border-b-0 lg:px-4 lg:py-5 ${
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
