import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Heading } from "@/components/internal";
import { menuClosingCopy } from "@/lib/menu-data";
import { menuMedia } from "@/lib/menu-media";

export function MenuClosingSection() {
  const detailMedia = menuMedia["closing-detail"];

  return (
    <section
      data-header-theme="dark"
      className="relative flex min-h-[52svh] items-center overflow-hidden bg-[#252A23] py-20 text-[#F4F0E8] md:min-h-[58svh] md:py-28"
    >
      {/* Subtle cropped hospitality table photograph along right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] overflow-hidden lg:block"
      >
        <img
          src={detailMedia.src}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#252A23] via-[#252A23]/75 to-[#252A23]/40" />
      </div>

      <div className="editorial-grid relative z-10 w-full">
        <div className="grid items-center gap-10 border-y border-[#F4F0E8]/18 py-14 md:py-20 lg:grid-cols-12 lg:gap-6">
          {/* Left: eyebrow + headline spanning 7 columns */}
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#C1984C]">{menuClosingCopy.eyebrow}</p>
            <Heading
              className="mt-4 text-[#FAF8F3]"
              lines={["Let's make room", <>at <em>the table.</em></>]}
              mobile={["Let's make room", <>at <em>the table.</em></>]}
            />
          </div>

          {/* Right: supporting copy + primary CTA + secondary link spanning 4 columns with connecting divider */}
          <div
            data-reveal=""
            className="border-t border-[#F4F0E8]/18 pt-8 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          >
            <p className="t-body text-[#F4F0E8]/82">{menuClosingCopy.supporting}</p>

            <div className="mt-8 flex flex-col items-start gap-5">
              <Link
                to={menuClosingCopy.primaryCta.to}
                search={{ event: undefined, occasion: undefined }}
                className="t-button group inline-flex min-h-[48px] items-center gap-3.5 border border-[#C1984C] bg-transparent px-7 py-3.5 uppercase tracking-[0.14em] text-[#FAF8F3] transition-colors duration-[250ms] ease-out hover:bg-[#C1984C] hover:text-[#161915] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1984C]"
              >
                <span className="whitespace-nowrap">{menuClosingCopy.primaryCta.label}</span>
                <ArrowRight className="size-3.5 text-[#C1984C] transition-[transform,color] duration-[250ms] ease-out group-hover:translate-x-1 group-hover:text-[#161915]" />
              </Link>

              <Link
                to={menuClosingCopy.secondaryCta.to}
                className="group inline-flex items-center gap-2 border-b border-[#F4F0E8]/30 pb-1 text-sm text-[#D9C8AC] transition-colors duration-200 hover:border-[#C1984C] hover:text-[#FAF8F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1984C]"
              >
                <span>{menuClosingCopy.secondaryCta.label}</span>
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
