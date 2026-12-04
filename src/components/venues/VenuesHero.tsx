import { ArrowDown } from "lucide-react";
import { VENUES_HERO } from "@/lib/venues-data";
import { VENUES_HERO_MEDIA } from "@/lib/venues-media";

export function VenuesHero() {
  return (
    <section
      aria-label="Venues introduction"
      className="relative isolate flex min-h-[540px] w-full items-end overflow-hidden bg-[#161915] text-[#FAF8F3] lg:h-[66svh] lg:min-h-[580px] lg:max-h-[720px]"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src={VENUES_HERO_MEDIA.src}
          alt={VENUES_HERO_MEDIA.alt}
          style={{ objectPosition: VENUES_HERO_MEDIA.objectPosition }}
          className="venue-hero-reveal h-full w-full object-cover"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#161915]/92 via-[#161915]/44 to-[#161915]/32"
        />
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-5 pb-12 pt-32 md:px-8 lg:px-16 lg:pb-14 xl:px-20">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <p className="eyebrow ih-fade text-[#C1984C]" style={{ animationDelay: "120ms" }}>
              {VENUES_HERO.eyebrow}
            </p>
            <h1 className="mt-4 leading-[1.03] text-[#FAF8F3]">
              {VENUES_HERO.headlineLines.map((line, idx) => (
                <span key={line} className="block pb-[0.06em]">
                  <span className="ih-line" style={{ animationDelay: `${180 + idx * 110}ms` }}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div
            className="ih-fade space-y-4 lg:col-span-4 lg:col-start-9"
            style={{ animationDelay: "340ms" }}
          >
            {VENUES_HERO.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[15px] leading-[1.6] text-[#FAF8F3]/86 lg:text-[16px]"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-2">
              <a
                href="#empanelled-venues"
                className="group inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[.12em] text-[#D9C8AC] transition-colors hover:text-[#FAF8F3]"
              >
                <span>{VENUES_HERO.scrollLabel}</span>
                <ArrowDown
                  className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
