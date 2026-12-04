import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { VENUES_FINAL_CTA } from "@/lib/venues-data";

export function VenuesFinalCta() {
  return (
    <section
      aria-labelledby="venues-final-cta-heading"
      className="border-t border-[#C1984C]/55 bg-[#252A23] py-16 text-[#FAF8F3] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#C1984C]">{VENUES_FINAL_CTA.eyebrow}</p>
            <h2 id="venues-final-cta-heading" className="mt-4 leading-[1.08] text-[#FAF8F3]">
              {VENUES_FINAL_CTA.headline}
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[16px] leading-[1.62] text-[#FAF8F3]/80">{VENUES_FINAL_CTA.copy}</p>

            <div className="mt-7">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 bg-[#FAF8F3] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[.12em] text-[#161915] transition-colors duration-300 hover:bg-[#D9C8AC]"
              >
                <span>{VENUES_FINAL_CTA.ctaLabel}</span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
