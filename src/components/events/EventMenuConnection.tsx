import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Heading } from "@/components/internal";
import { eventMedia } from "@/lib/event-images";
import type { EventImageKey } from "@/lib/events-data";
import type { MenuConnectionLink } from "@/lib/events-visuals";

interface EventMenuConnectionProps {
  eyebrow: string;
  headline: string;
  paragraphs: readonly string[];
  imageKey: EventImageKey;
  menuLinks?: readonly MenuConnectionLink[];
  /** Optional descriptive themes instead of cuisine links (e.g. Private menu section) */
  descriptiveThemes?: readonly { number: string; title: string; note: string }[];
  surface?: "paper" | "softwhite" | "charcoal";
  ctaLabel?: string;
}

/**
 * Component G: Menu Connection.
 * Connects an event category or occasion to Diamond's Menu page with prominent
 * culinary photography, approved food narrative, and links to genuine existing
 * cuisine categories on /menu without claiming fixed packages.
 */
export function EventMenuConnection({
  eyebrow,
  headline,
  paragraphs,
  imageKey,
  menuLinks,
  descriptiveThemes,
  surface = "paper",
  ctaLabel = "Explore the Diamond Menu",
}: EventMenuConnectionProps) {
  const media = eventMedia[imageKey];
  const isDark = surface === "charcoal";
  const bgClass = isDark
    ? "bg-[#252A23] text-[#F4F0E8]"
    : surface === "softwhite"
      ? "bg-[#FAF8F3] text-[#252A23]"
      : "bg-[#F4F0E8] text-[#252A23]";

  return (
    <section data-header-theme={isDark ? "dark" : "light"} className={`${bgClass} py-20 md:py-28`}>
      <div className="editorial-grid">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 7-column large food photograph */}
          <div className="lg:col-span-7">
            <div
              data-clip=""
              className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915] lg:h-[520px] lg:aspect-auto"
            >
              <img
                src={media.src}
                alt={media.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.03]"
              />
            </div>
            {media.caption ? (
              <p
                className={`mt-3 text-xs tracking-[0.04em] ${
                  isDark ? "text-[#D9C8AC]/75" : "text-[#4A5046]"
                }`}
              >
                {media.caption}
              </p>
            ) : null}
          </div>

          {/* 5-column culinary narrative + primary Menu CTA */}
          <div data-reveal="" className="lg:col-span-5">
            <p className={`eyebrow ${isDark ? "text-[#C1984C]" : "text-[#7A382B]"}`}>{eyebrow}</p>
            <Heading
              className={`mt-4 ${isDark ? "text-[#FAF8F3]" : "text-[#252A23]"}`}
              lines={[headline]}
            />
            <div className={`mt-6 space-y-4 ${isDark ? "text-[#F4F0E8]/82" : "text-[#4A5046]"}`}>
              {paragraphs.map((p) => (
                <p key={p} className="t-body">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/menu"
                className={`group inline-flex min-h-[46px] items-center gap-3 border px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1984C] ${
                  isDark
                    ? "border-[#C1984C] text-[#FAF8F3] hover:bg-[#C1984C] hover:text-[#161915]"
                    : "border-[#252A23] text-[#252A23] hover:border-[#9E7832] hover:bg-[#9E7832] hover:text-[#FAF8F3]"
                }`}
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="size-3.5 transition-transform duration-250 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Selected existing Menu categories */}
        {menuLinks && menuLinks.length > 0 ? (
          <div
            className={`mt-14 border-t pt-10 ${
              isDark ? "border-[#F4F0E8]/15" : "border-[#252A23]/14"
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className={`eyebrow ${isDark ? "text-[#C1984C]" : "text-[#9E7832]"}`}>
                FROM THE DIAMOND KITCHEN — STARTING POINTS FOR DISCUSSION
              </p>
              <span className={`text-xs ${isDark ? "text-[#D9C8AC]/70" : "text-[#4A5046]"}`}>
                Menus are shaped around your brief, not fixed packages
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {menuLinks.map((item) => {
                const thumb = eventMedia[item.imageKey];
                return (
                  <Link
                    key={item.cuisineId}
                    to="/menu"
                    hash="cuisine-collection"
                    className={`group flex items-start gap-4 border-t pt-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1984C] ${
                      isDark ? "border-[#F4F0E8]/14" : "border-[#252A23]/14"
                    }`}
                  >
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden bg-[#161915]">
                      <img
                        src={thumb.src}
                        alt={thumb.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-display text-xl transition-colors ${
                            isDark
                              ? "text-[#FAF8F3] group-hover:text-[#C1984C]"
                              : "text-[#252A23] group-hover:text-[#7A382B]"
                          }`}
                        >
                          {item.title}
                        </span>
                        <ArrowRight className="size-3.5 shrink-0 text-[#C1984C] transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                      <p
                        className={`mt-1.5 text-sm leading-relaxed ${
                          isDark ? "text-[#F4F0E8]/74" : "text-[#4A5046]"
                        }`}
                      >
                        {item.note}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Descriptive themes band (e.g. Private menu section) */}
        {descriptiveThemes && descriptiveThemes.length > 0 ? (
          <div
            className={`mt-14 grid gap-8 border-t pt-10 md:grid-cols-3 ${
              isDark ? "border-[#F4F0E8]/15" : "border-[#252A23]/14"
            }`}
          >
            {descriptiveThemes.map((theme) => (
              <div key={theme.number}>
                <span className={`t-num ${isDark ? "text-[#C1984C]" : "text-[#9E7832]"}`}>
                  {theme.number}
                </span>
                <h3
                  className={`mt-2.5 font-display text-2xl ${
                    isDark ? "text-[#FAF8F3]" : "text-[#252A23]"
                  }`}
                >
                  {theme.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isDark ? "text-[#F4F0E8]/76" : "text-[#4A5046]"
                  }`}
                >
                  {theme.note}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
