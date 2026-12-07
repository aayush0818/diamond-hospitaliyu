import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  HOME_EVENT_CITIES,
  HOME_FINAL_CTA,
  HOME_VENUES_SECTION,
  HOME_VENUE_CATEGORIES,
} from "@/lib/home-data";

/**
 * Redesigned Venue & Destination homepage preview (Part 06).
 * - Symmetrical 3-column venue showcase with equal 4:3 official photographs.
 * - Confirmed empanelled venues, selected 5-star hotel venues, and previous event locations.
 * - 7-city horizontal strip (2-col on mobile) + clear CTA linking to /venues.
 */
export function HomeVenueSection() {
  return (
    <section
      data-header-theme="dark"
      data-venue-showcase=""
      className="bg-ink py-20 text-ivory md:py-28"
    >
      <div className="editorial-grid">
        <div className="grid gap-6 border-t border-ivory/15 pt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow text-gold">{HOME_VENUES_SECTION.eyebrow}</p>
            <h2 data-mask-heading="" className="display-lg mt-4">
              {HOME_VENUES_SECTION.headline}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="t-body text-ivory/72">{HOME_VENUES_SECTION.copy}</p>
          </div>
        </div>

        <div
          data-testid="home-venue-grid"
          className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:mt-16 md:grid-cols-2 lg:grid-cols-3"
        >
          {HOME_VENUE_CATEGORIES.map((category) => (
            <article
              key={category.id}
              data-testid={`venue-category-${category.id}`}
              className="group flex flex-col"
            >
              <div
                data-venue-clip=""
                className="relative aspect-[4/3] w-full overflow-hidden bg-ivory/8"
              >
                <img
                  src={category.image}
                  alt={category.alt}
                  loading="lazy"
                  style={{ objectPosition: category.objectPosition }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.025]"
                />
              </div>

              <div data-venue-header="" className="mt-6">
                <p className="eyebrow text-gold">{category.label}</p>
                <h3 className="t-h3 mt-3 text-ivory lg:min-h-[2.3em]">{category.heading}</h3>
              </div>

              <p className="t-support mt-4 text-ivory/70 lg:min-h-[6.5rem]">{category.description}</p>

              <ul
                className={`mt-6 border-t border-ivory/15 pt-4 ${
                  category.id === "beyond"
                    ? "grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
                    : "space-y-2.5"
                }`}
              >
                {category.locations.map((place) => (
                  <li
                    key={place}
                    className="border-b border-ivory/10 pb-2 text-[14px] leading-snug text-ivory/88"
                  >
                    {place}
                  </li>
                ))}
              </ul>

              {category.footnote ? (
                <p className="t-caption mt-4 text-ivory/50">{category.footnote}</p>
              ) : null}
            </article>
          ))}
        </div>

        {/* Selected event cities strip */}
        <div className="mt-14 pt-8 md:mt-16">
          <div data-venue-line="" className="h-px w-full origin-left bg-ivory/20" />
          <div className="mt-7 flex flex-col gap-5 lg:flex-row lg:items-baseline lg:justify-between">
            <p className="eyebrow shrink-0 text-gold">
              {HOME_VENUES_SECTION.citiesEyebrow}
            </p>
            <ul
              data-testid="home-event-cities"
              aria-label="Selected event cities"
              className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-0 sm:gap-y-2"
            >
              {HOME_EVENT_CITIES.map((city, index) => (
                <li
                  key={city}
                  className="inline-flex items-baseline text-[12px] font-medium uppercase tracking-[0.11em] text-ivory/85 sm:text-[13px]"
                >
                  <span>{city}</span>
                  {index < HOME_EVENT_CITIES.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="mx-3.5 hidden text-ivory/30 sm:inline"
                    >
                      /
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Venue CTA */}
        <div className="mt-10 flex flex-col gap-5 border-t border-ivory/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow text-ivory/60">{HOME_VENUES_SECTION.ctaPrompt}</p>
          <Link
            to="/venues"
            className="t-button group inline-flex w-full items-center justify-center gap-3 border border-gold/80 px-7 py-4 uppercase text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-[#161915] sm:w-auto"
          >
            <span>{HOME_VENUES_SECTION.ctaLabel}</span>
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Deliberate Final CTA closing moment (Part 08).
 * - Deep Charcoal #161915, compact editorial height (~390-450px on desktop).
 * - Balanced 2-column 12-grid: 7-col Newsreader headline left, 4-col copy + primary CTA right.
 */
export function HomeFinalCta() {
  return (
    <section
      data-header-theme="dark"
      data-final-cta=""
      className="flex items-center border-t border-ivory/15 bg-[#161915] py-20 text-ivory md:py-24 lg:min-h-[420px]"
    >
      <div className="editorial-grid grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-gold">{HOME_FINAL_CTA.eyebrow}</p>
          <h2 className="display-lg mt-5 max-w-[720px] text-ivory">
            {HOME_FINAL_CTA.headlineLines.map((line) => (
              <span key={line} data-cta-line="" className="block overflow-hidden pb-[0.06em]">
                <span className="block">{line}</span>
              </span>
            ))}
          </h2>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <div aria-hidden="true" className="mb-6 h-px w-12 bg-gold/80" />
          <p data-cta-copy="" className="t-body text-ivory/75">
            {HOME_FINAL_CTA.copy}
          </p>
          <div data-cta-btn="" className="mt-8">
            <Link
              to="/contact"
              className="t-button group inline-flex w-full items-center justify-center gap-3 border border-gold bg-gold px-7 py-4 uppercase text-[#161915] transition-colors duration-300 hover:bg-transparent hover:text-gold sm:w-auto"
            >
              <span>{HOME_FINAL_CTA.ctaLabel}</span>
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
