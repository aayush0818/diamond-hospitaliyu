import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { LuxuryReveal } from "@/components/framer-motion-primitives";
import { Heading } from "@/components/internal";
import { eventMedia } from "@/lib/event-images";
import { buildContactHref, type EventCategorySlug, type EventImageKey } from "@/lib/events-data";

/**
 * Component I: Substantial, visually composed Enquiry Feature.
 * Supports full-bleed photographic atmosphere or composed dark split framing
 * while passing category & occasion search params directly to /contact.
 */
export function EventEnquiryBand({
  eyebrow,
  headline,
  body,
  ctaLabel,
  categorySlug,
  occasionSlug,
  backdropKey = "wedding-hall",
  secondaryLink,
  fullBleed = false,
}: {
  eyebrow: string;
  headline: string;
  body: string;
  ctaLabel: string;
  categorySlug?: EventCategorySlug;
  occasionSlug?: string;
  backdropKey?: EventImageKey;
  secondaryLink?: { label: string; to: "/diamond-experience" | "/menu" | "/events" };
  fullBleed?: boolean;
}) {
  const contactTarget = buildContactHref(categorySlug, occasionSlug);
  const backdrop = eventMedia[backdropKey];

  return (
    <section
      data-header-theme="dark"
      className="relative flex min-h-[58svh] items-center overflow-hidden bg-[#161915] py-20 text-[#FAF8F3] md:py-28"
    >
      {fullBleed ? (
        <>
          <img
            src={backdrop.src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-42"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#161915]/92 via-[#161915]/78 to-[#161915]/55"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] overflow-hidden opacity-30 lg:block"
        >
          <img
            src={backdrop.src}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#161915] via-[#161915]/55 to-transparent" />
        </div>
      )}

      <div className="editorial-grid relative z-10 w-full">
        <div className="grid items-end gap-10 border-y border-[#F4F0E8]/20 py-14 lg:grid-cols-12 lg:py-20">
          <LuxuryReveal className="lg:col-span-7">
            <p className="eyebrow text-[#C1984C]">{eyebrow}</p>
            <Heading className="mt-4 max-w-[18ch] text-[#FAF8F3]" lines={[headline]} />
          </LuxuryReveal>

          <LuxuryReveal
            delay={0.12}
            className="border-t border-[#F4F0E8]/18 pt-8 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            <p className="t-body text-[#F4F0E8]/86">{body}</p>

            <div className="mt-8 flex flex-col items-start gap-5">
              <Link
                to={contactTarget.to}
                search={contactTarget.search}
                className="group inline-flex min-h-[48px] items-center gap-3.5 border border-[#C1984C] bg-[#C1984C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#161915] transition-colors duration-250 hover:bg-transparent hover:text-[#FAF8F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1984C]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="size-4 transition-transform duration-250 group-hover:translate-x-1" />
              </Link>

              {secondaryLink ? (
                <Link
                  to={secondaryLink.to}
                  className="group inline-flex min-h-[40px] items-center gap-2 border-b border-[#D9C8AC]/45 pb-1 text-sm text-[#D9C8AC] transition-colors duration-200 hover:border-[#C1984C] hover:text-[#FAF8F3]"
                >
                  <span>{secondaryLink.label}</span>
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              ) : null}
            </div>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}
