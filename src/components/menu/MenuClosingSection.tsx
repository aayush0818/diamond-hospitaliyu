import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { LuxuryReveal, MagneticControl } from "@/components/framer-motion-primitives";
import { menuClosingCopy } from "@/lib/menu-data";
import { menuMedia } from "@/lib/menu-media";
import { buildResponsiveImageProps } from "@/lib/responsive-image";

export function MenuClosingSection() {
  const detailMedia = menuMedia["closing-detail"];

  return (
    <section
      data-header-theme="dark"
      className="relative flex min-h-[46svh] items-center overflow-hidden bg-ink py-16 text-ivory md:min-h-[56svh] md:py-24"
    >
      {/* Subtle cropped hospitality photograph along right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] overflow-hidden lg:block"
      >
        <img
          {...buildResponsiveImageProps(detailMedia.src, "feature")}
          alt=""
          className="editorial-photo h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/35" />
      </div>

      <div className="editorial-grid relative z-10 w-full">
        <div className="grid items-center gap-8 border-y border-ivory/18 py-12 md:py-18 lg:grid-cols-12 lg:gap-6">
          {/* Left: upright headline spanning 7 columns */}
          <LuxuryReveal className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-7 bg-gold/75" />
              <p className="eyebrow text-gold">{menuClosingCopy.eyebrow}</p>
            </div>
            <h2 className="mt-4 not-italic text-ivory">
              <span className="block">Let us compose</span>
              <span className="block">your menu.</span>
            </h2>
          </LuxuryReveal>

          {/* Right: supporting copy + primary CTA + secondary link spanning 4 columns */}
          <LuxuryReveal
            delay={0.12}
            className="border-t border-ivory/18 pt-7 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          >
            <p className="t-body text-ivory/82">{menuClosingCopy.supporting}</p>

            <div className="mt-7 flex flex-col items-start gap-4">
              <MagneticControl>
                <Link
                  to={menuClosingCopy.primaryCta.to}
                  search={{ event: undefined, occasion: undefined }}
                  className="t-button group inline-flex min-h-[48px] items-center gap-3.5 border border-gold bg-transparent px-7 py-3.5 uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span className="whitespace-nowrap">{menuClosingCopy.primaryCta.label}</span>
                  <ArrowRight className="size-3.5 text-gold transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-ink" />
                </Link>
              </MagneticControl>

              <Link
                to={menuClosingCopy.secondaryCta.to}
                className="group inline-flex min-h-[44px] items-center gap-2 border-b border-ivory/30 pb-1 text-sm text-ivory/75 transition-colors duration-200 hover:border-gold hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span>{menuClosingCopy.secondaryCta.label}</span>
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}
