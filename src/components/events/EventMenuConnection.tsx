import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  LuxuryReveal,
  LuxuryStagger,
  LuxuryStaggerItem,
} from "@/components/framer-motion-primitives";
import { eventMedia } from "@/lib/event-images";
import type { EventImageKey } from "@/lib/events-data";
import type { MenuConnectionLink } from "@/lib/events-visuals";

/**
 * Clean, balanced Menu Connection section linking Event pages to genuine cuisines on /menu.
 */
export function EventMenuConnection({
  eyebrow = "FOOD FOR THIS OCCASION",
  headline,
  paragraphs,
  imageKey,
  menuLinks,
  surface = "softwhite",
}: {
  eyebrow?: string;
  headline: string;
  paragraphs: readonly string[];
  imageKey: EventImageKey;
  menuLinks: readonly MenuConnectionLink[];
  surface?: "paper" | "softwhite";
}) {
  const heroMedia = eventMedia[imageKey];
  const bgClass = surface === "softwhite" ? "bg-[#FAF8F3]" : "bg-[#F4F0E8]";
  const cardBgClass = surface === "softwhite" ? "bg-[#F4F0E8]" : "bg-[#FAF8F3]";

  return (
    <section data-header-theme="light" className={`${bgClass} py-20 text-[#252A23] md:py-28`}>
      <div className="editorial-grid">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <LuxuryReveal className="lg:col-span-6">
            <p className="eyebrow text-[#9E7832]">{eyebrow}</p>
            <h2 className="t-h2 mt-3 text-balance text-[#252A23]">{headline}</h2>
            <div className="mt-6 space-y-4 text-[#4A5046]">
              {paragraphs.map((p) => (
                <p key={p} className="t-body">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8">
              <Link
                to="/menu"
                className="group inline-flex min-h-[46px] items-center gap-3 border border-[#252A23]/22 px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#252A23] transition-colors duration-300 hover:border-[#252A23] hover:bg-[#252A23] hover:text-[#FAF8F3]"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </LuxuryReveal>

          <LuxuryReveal delay={0.1} className="lg:col-span-6">
            <figure>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915]">
                <img
                  src={heroMedia.src}
                  alt={heroMedia.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              {heroMedia.caption ? (
                <figcaption className="mt-3 text-xs tracking-[0.04em] text-[#4A5046]/80">
                  {heroMedia.caption}
                </figcaption>
              ) : null}
            </figure>
          </LuxuryReveal>
        </div>

        {/* Clean symmetric 3-column cuisine links */}
        <div className="mt-14 border-t border-[#252A23]/12 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="eyebrow text-[#9E7832]">CUISINES OFTEN CHOSEN HERE</p>
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#252A23] transition-colors hover:text-[#9E7832]"
            >
              <span>View all cuisines on The Menu</span>
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <LuxuryStagger className="mt-7 grid gap-6 md:grid-cols-3">
            {menuLinks.map((item) => {
              const tileMedia = eventMedia[item.imageKey];
              return (
                <LuxuryStaggerItem key={item.cuisineId}>
                  <Link
                    to="/menu"
                    className={`group flex h-full flex-col border border-[#252A23]/10 ${cardBgClass} transition-colors duration-300 hover:border-[#C1984C]/65`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915]">
                      <img
                        src={tileMedia.src}
                        alt={tileMedia.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-display text-xl font-medium text-[#252A23] transition-colors group-hover:text-[#7A382B]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A5046]">{item.note}</p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#9E7832]">
                        <span>See on Menu</span>
                        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </LuxuryStaggerItem>
              );
            })}
          </LuxuryStagger>
        </div>
      </div>
    </section>
  );
}
