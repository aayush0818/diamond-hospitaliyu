import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { LuxuryReveal, MagneticControl } from "@/components/framer-motion-primitives";
import { VENUES_FINAL_CTA } from "@/lib/venues-data";

export function VenuesFinalCta() {
  return (
    <section
      data-header-theme="dark"
      aria-labelledby="venues-final-cta-heading"
      className="border-t border-ivory/12 bg-ink py-16 text-ivory lg:py-24"
    >
      <div className="editorial-grid">
        <div className="grid grid-cols-1 items-end gap-8 border-y border-ivory/18 py-12 lg:grid-cols-12 lg:gap-6 lg:py-18">
          <LuxuryReveal className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-7 bg-gold/75" />
              <p className="eyebrow text-gold">{VENUES_FINAL_CTA.eyebrow}</p>
            </div>
            <h2 id="venues-final-cta-heading" className="mt-4 not-italic leading-[1.08] text-ivory">
              {VENUES_FINAL_CTA.headline}
            </h2>
          </LuxuryReveal>

          <LuxuryReveal
            delay={0.1}
            className="border-t border-ivory/16 pt-7 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          >
            <p className="text-[16px] leading-[1.64] text-ivory/80">{VENUES_FINAL_CTA.copy}</p>

            <div className="mt-7">
              <MagneticControl>
                <Link
                  to="/contact"
                  search={{ event: undefined, occasion: undefined }}
                  className="t-button group inline-flex min-h-[48px] items-center gap-3.5 border border-gold px-7 py-3.5 uppercase tracking-[.16em] text-ivory transition-colors duration-300 hover:bg-gold hover:text-ink"
                >
                  <span>{VENUES_FINAL_CTA.ctaLabel}</span>
                  <ArrowRight
                    className="size-3.5 text-gold transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-ink"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticControl>
            </div>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}
