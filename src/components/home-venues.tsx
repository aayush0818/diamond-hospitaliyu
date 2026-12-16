import { useCallback, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { LuxuryReveal } from "@/components/framer-motion-primitives";
import { HOME_FINAL_CTA, HOME_VENUES_SECTION, HOME_VENUE_LOGOS } from "@/lib/home-data";
import { useIsInView } from "@/lib/use-in-view-observer";

/**
 * Refined Venue Logo Carousel on the homepage (Part 07).
 * - Compact, single-band horizontal strip of official venue logos on clean ivory.
 * - Calm automatic advance that pauses on hover/focus/off-screen, supports desktop drag and
 *   mobile touch swipe, offers accessible prev/next controls, and respects reduced motion.
 */
export function HomeVenueSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useIsInView(sectionRef, { rootMargin: "120px 0px", initialValue: false });
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: true,
    containScroll: false,
  });
  const pausedRef = useRef(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (!pausedRef.current) {
        emblaApi.scrollNext();
      }
    }, 3400);

    return () => window.clearInterval(timer);
  }, [emblaApi, inView]);

  return (
    <section
      ref={sectionRef}
      data-header-theme="light"
      data-venue-carousel=""
      aria-label="Venues Diamond has worked with"
      className="border-t border-ink/15 bg-ivory py-12 text-ink md:py-24"
    >
      <div className="editorial-grid">
        <LuxuryReveal
          y={16}
          className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-6"
        >
          <div>
            <p className="eyebrow text-gold">{HOME_VENUES_SECTION.eyebrow}</p>
            <h2 className="display-lg mt-3 md:mt-4">{HOME_VENUES_SECTION.headline}</h2>
            <p className="t-body mt-3 hidden text-ink/70 sm:block md:mt-4">{HOME_VENUES_SECTION.copy}</p>
          </div>

          <div className="flex items-center gap-2.5 self-start lg:self-end">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous venues"
              className="flex size-11 items-center justify-center border border-ink/20 text-ink/75 transition-colors duration-200 hover:border-gold hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next venues"
              className="flex size-11 items-center justify-center border border-ink/20 text-ink/75 transition-colors duration-200 hover:border-gold hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </LuxuryReveal>

        {/* Horizontal logo carousel */}
        <div
          data-testid="home-venue-carousel"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
          onFocusCapture={() => {
            pausedRef.current = true;
          }}
          onBlurCapture={() => {
            pausedRef.current = false;
          }}
          className="relative mt-7 border-y border-ink/15 py-6 md:mt-14 md:py-12"
        >
          {/* Subtle edge fades matching ivory background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-ivory to-transparent md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-ivory to-transparent md:block"
          />

          <div ref={emblaRef} className="cursor-grab overflow-hidden active:cursor-grabbing">
            <div className="flex items-center">
              {HOME_VENUE_LOGOS.map((venue) => (
                <div
                  key={venue.id}
                  data-testid="venue-logo-slide"
                  title={venue.name}
                  className="flex min-w-0 flex-[0_0_50%] flex-col items-center justify-center px-5 sm:flex-[0_0_33.333%] md:flex-[0_0_25%] md:px-7 lg:flex-[0_0_20%] xl:flex-[0_0_16.666%]"
                >
                  <div className="flex h-20 w-full flex-col items-center justify-center">
                    {venue.logo ? (
                      <>
                        <img
                          src={venue.logo}
                          alt={venue.name}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className={`w-auto max-w-[155px] select-none object-contain transition-opacity duration-300 hover:opacity-100 ${
                            venue.heightClass ?? "h-12"
                          } ${
                            venue.invertOnLight ? "opacity-85 brightness-0" : "opacity-90"
                          } ${venue.framedBadge ? "rounded-[3px]" : ""}`}
                        />
                        {venue.sublabel ? (
                          <span className="mt-2 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-ink/65">
                            {venue.sublabel}
                          </span>
                        ) : null}
                      </>
                    ) : (
                      <span className="max-w-[160px] text-center font-display text-[17px] leading-snug tracking-[-0.01em] text-ink/82 transition-colors duration-300 hover:text-ink">
                        {venue.name}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <LuxuryReveal delay={0.08} y={12} className="mt-7 flex justify-start md:mt-10">
          <Link
            to="/venues"
            className="t-button group inline-flex w-full items-center justify-center gap-3 border border-ink bg-ink px-7 py-4 uppercase text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-[#161915] sm:w-auto"
          >
            <span>{HOME_VENUES_SECTION.ctaLabel}</span>
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </LuxuryReveal>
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
      className="flex items-center border-t border-ivory/15 bg-[#161915] py-14 text-ivory md:py-24 lg:min-h-[420px]"
    >
      <div className="editorial-grid grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-gold">{HOME_FINAL_CTA.eyebrow}</p>
          <h2 className="display-lg mt-3.5 max-w-[720px] text-ivory md:mt-5">
            {HOME_FINAL_CTA.headlineLines.map((line) => (
              <span key={line} data-cta-line="" className="block overflow-hidden pb-[0.06em]">
                <span className="block">{line}</span>
              </span>
            ))}
          </h2>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <div aria-hidden="true" className="mb-4 h-px w-12 bg-gold/80 md:mb-6" />
          <p data-cta-copy="" className="t-body text-ivory/75">
            {HOME_FINAL_CTA.copy}
          </p>
          <div data-cta-btn="" className="mt-6 md:mt-8">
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
