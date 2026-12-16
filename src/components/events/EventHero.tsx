import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HeroLines } from "@/components/internal";
import { eventMedia } from "@/lib/event-images";
import type { EventImageKey } from "@/lib/events-data";
import type { OccasionHeroVariant } from "@/lib/events-visuals";

export interface BreadcrumbItem {
  label: string;
  to?: "/events" | "/events/$category";
  params?: { category: string };
}

export interface HeroCtaConfig {
  label: string;
  to: "/contact";
  search?: { event?: string | undefined; occasion?: string | undefined } | undefined;
}

interface EventHeroProps {
  variant: OccasionHeroVariant;
  eyebrow: string;
  headlineLines: readonly string[];
  mobileHeadlineLines?: readonly string[];
  standfirst: string;
  imageKey: EventImageKey;
  secondaryImageKey?: EventImageKey;
  breadcrumbs?: readonly BreadcrumbItem[];
  cta?: HeroCtaConfig;
  scrollTargetId?: string;
  scrollLabel?: string;
  indexLabel?: string;
}

function BreadcrumbTrail({ items, dark }: { items: readonly BreadcrumbItem[]; dark: boolean }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`ih-fade flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
        dark ? "text-[#D9C8AC]" : "text-[#4A5046]"
      }`}
      style={{ animationDelay: "90ms" }}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-2.5">
            {idx > 0 ? (
              <span aria-hidden="true" className={dark ? "text-[#F4F0E8]/35" : "text-[#252A23]/30"}>
                /
              </span>
            ) : null}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                params={item.params as never}
                className={`transition-colors ${
                  dark ? "hover:text-[#FAF8F3]" : "hover:text-[#7A382B]"
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={dark ? "text-[#C1984C]" : "text-[#9E7832]"}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

/**
 * Component A: Cinematic Event Hero supporting 5 deliberate editorial compositions
 * (full-bleed, dark-full, split, panoramic, asymmetric-two) across 75-85svh desktop
 * and 68-78svh mobile without covering the focal point of the photograph.
 */
export function EventHero({
  variant,
  eyebrow,
  headlineLines,
  mobileHeadlineLines,
  standfirst,
  imageKey,
  secondaryImageKey,
  breadcrumbs,
  cta,
  scrollTargetId,
  scrollLabel,
  indexLabel,
}: EventHeroProps) {
  const media = eventMedia[imageKey];
  const secondaryMedia = secondaryImageKey ? eventMedia[secondaryImageKey] : null;

  const handleScroll = () => {
    if (!scrollTargetId) return;
    const target = document.getElementById(scrollTargetId);
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  if (variant === "split") {
    return (
      <section
        data-header-theme="light"
        className="flex min-h-[72svh] flex-col justify-center bg-[#F4F0E8] pb-14 pt-32 text-[#252A23] md:min-h-[80svh] md:pb-20 md:pt-40"
      >
        <div className="editorial-grid w-full">
          {breadcrumbs?.length ? <BreadcrumbTrail items={breadcrumbs} dark={false} /> : null}

          <div className="mt-8 grid items-stretch gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="eyebrow ih-fade text-[#7A382B]" style={{ animationDelay: "140ms" }}>
                  {eyebrow}
                </p>
                <h1 className="display-xl mt-4 text-[#252A23]">
                  <HeroLines
                    lines={[...headlineLines]}
                    mobile={mobileHeadlineLines ? [...mobileHeadlineLines] : [...headlineLines]}
                    start={200}
                  />
                </h1>
                <p
                  className="t-lead ih-fade mt-6 max-w-[490px] text-[#4A5046]"
                  style={{ animationDelay: "380ms" }}
                >
                  {standfirst}
                </p>
              </div>

              <div
                className="ih-fade mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#252A23]/14 pt-6"
                style={{ animationDelay: "480ms" }}
              >
                {cta ? (
                  <Link
                    to={cta.to}
                    search={cta.search ?? {}}
                    className="group inline-flex min-h-[48px] items-center gap-3.5 border border-[#252A23] bg-[#252A23] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF8F3] transition-colors duration-250 hover:border-[#9E7832] hover:bg-[#9E7832] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7832]"
                  >
                    <span>{cta.label}</span>
                    <ArrowRight className="size-3.5 transition-transform duration-250 group-hover:translate-x-1" />
                  </Link>
                ) : null}

                {scrollTargetId && scrollLabel ? (
                  <button
                    type="button"
                    onClick={handleScroll}
                    className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A5046] transition-colors hover:text-[#252A23]"
                  >
                    <span>{scrollLabel}</span>
                    <ArrowDown className="size-3.5 text-[#9E7832] transition-transform duration-200 group-hover:translate-y-0.5" />
                  </button>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915] lg:h-[620px] lg:aspect-auto">
                <img
                  src={media.src}
                  alt={media.alt}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`menu-hero-scale h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
                />
                {media.caption ? (
                  <p className="absolute bottom-4 left-4 bg-[#161915]/78 px-3 py-1.5 text-[11px] tracking-[0.04em] text-[#F4F0E8] backdrop-blur-xs">
                    {media.caption}
                    {media.illustrative ? " · Illustrative" : ""}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "asymmetric-two") {
    return (
      <section
        data-header-theme="light"
        className="flex min-h-[72svh] flex-col justify-center bg-[#FAF8F3] pb-16 pt-32 text-[#252A23] md:min-h-[80svh] md:pb-24 md:pt-40"
      >
        <div className="editorial-grid w-full">
          {breadcrumbs?.length ? <BreadcrumbTrail items={breadcrumbs} dark={false} /> : null}

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow ih-fade text-[#7A382B]" style={{ animationDelay: "140ms" }}>
                {eyebrow}
              </p>
              <h1 className="display-xl mt-4 text-[#252A23]">
                <HeroLines
                  lines={[...headlineLines]}
                  mobile={mobileHeadlineLines ? [...mobileHeadlineLines] : [...headlineLines]}
                  start={200}
                />
              </h1>
            </div>

            <div
              className="ih-fade flex flex-col items-start gap-6 lg:col-span-4 lg:col-start-9"
              style={{ animationDelay: "380ms" }}
            >
              <p className="t-body text-[#4A5046]">{standfirst}</p>
              {cta ? (
                <Link
                  to={cta.to}
                  search={cta.search ?? {}}
                  className="group inline-flex min-h-[46px] items-center gap-3 border border-[#252A23] bg-[#252A23] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF8F3] transition-colors duration-250 hover:border-[#9E7832] hover:bg-[#9E7832]"
                >
                  <span>{cta.label}</span>
                  <ArrowRight className="size-3.5 transition-transform duration-250 group-hover:translate-x-1" />
                </Link>
              ) : null}
            </div>
          </div>

          {/* Two-image asymmetrical visual composition */}
          <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-12 lg:gap-6">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#161915] lg:col-span-8 lg:h-[470px] lg:aspect-auto">
              <img
                src={media.src}
                alt={media.alt}
                decoding="async"
                referrerPolicy="no-referrer"
                className={`menu-hero-scale h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
              />
            </div>
            {secondaryMedia ? (
              <div className="relative aspect-[4/3] overflow-hidden bg-[#161915] lg:col-span-4 lg:mt-14 lg:h-[414px] lg:aspect-auto">
                <img
                  src={secondaryMedia.src}
                  alt={secondaryMedia.alt}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`menu-hero-scale h-full w-full object-cover ${secondaryMedia.objectPosition ?? "object-center"}`}
                />
                {secondaryMedia.caption ? (
                  <p className="absolute bottom-3 left-3 bg-[#161915]/78 px-3 py-1 text-[11px] text-[#F4F0E8]">
                    {secondaryMedia.caption}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  if (variant === "panoramic") {
    return (
      <section data-header-theme="dark" className="bg-[#161915] text-[#FAF8F3]">
        <div className="relative flex min-h-[58svh] flex-col justify-between overflow-hidden pt-32 md:min-h-[64svh] md:pt-40">
          <img
            src={media.src}
            alt={media.alt}
            decoding="async"
            referrerPolicy="no-referrer"
            className={`menu-hero-scale absolute inset-0 h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161915] via-[#161915]/35 to-[#161915]/60"
          />

          <div className="editorial-grid relative z-10 flex w-full items-center justify-between gap-4">
            {breadcrumbs?.length ? <BreadcrumbTrail items={breadcrumbs} dark /> : <span />}
            {media.illustrative ? (
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D9C8AC]/80">
                Illustrative setting
              </span>
            ) : null}
          </div>

          <div className="editorial-grid relative z-10 pb-8 pt-20 md:pb-10">
            <p className="eyebrow ih-fade text-[#C1984C]" style={{ animationDelay: "140ms" }}>
              {eyebrow}
            </p>
            <h1 className="display-xl mt-3 max-w-4xl text-[#FAF8F3]">
              <HeroLines
                lines={[...headlineLines]}
                mobile={mobileHeadlineLines ? [...mobileHeadlineLines] : [...headlineLines]}
                start={200}
              />
            </h1>
          </div>
        </div>

        {/* Bottom editorial band */}
        <div className="border-t border-[#F4F0E8]/14 bg-[#252A23] py-8 md:py-10">
          <div className="editorial-grid grid items-center gap-6 lg:grid-cols-12">
            <p className="t-lead text-[#F4F0E8]/88 lg:col-span-7">{standfirst}</p>
            <div className="flex flex-wrap items-center gap-5 lg:col-span-5 lg:justify-end">
              {cta ? (
                <Link
                  to={cta.to}
                  search={cta.search ?? {}}
                  className="group inline-flex min-h-[46px] items-center gap-3 border border-[#C1984C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF8F3] transition-colors duration-250 hover:bg-[#C1984C] hover:text-[#161915]"
                >
                  <span>{cta.label}</span>
                  <ArrowRight className="size-3.5 transition-transform duration-250 group-hover:translate-x-1" />
                </Link>
              ) : null}
              {scrollTargetId && scrollLabel ? (
                <button
                  type="button"
                  onClick={handleScroll}
                  className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9C8AC] transition-colors hover:text-[#FAF8F3]"
                >
                  <span>{scrollLabel}</span>
                  <ArrowDown className="size-3.5 text-[#C1984C] transition-transform duration-200 group-hover:translate-y-0.5" />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Default: "full-bleed" or "dark-full"
  const isDeepDark = variant === "dark-full";

  return (
    <section
      data-header-theme="dark"
      className={`relative flex min-h-[70svh] flex-col justify-between overflow-hidden pb-12 pt-32 text-[#FAF8F3] md:min-h-[82svh] md:pb-16 md:pt-40 ${
        isDeepDark ? "bg-[#161915]" : "bg-[#252A23]"
      }`}
    >
      <img
        src={media.src}
        alt={media.alt}
        decoding="async"
        referrerPolicy="no-referrer"
        className={`menu-hero-scale absolute inset-0 h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isDeepDark
            ? "bg-gradient-to-t from-[#161915]/96 via-[#161915]/58 to-[#161915]/68"
            : "bg-gradient-to-t from-[#161915]/92 via-[#161915]/44 to-[#161915]/55"
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#161915]/58 via-transparent to-[#161915]/40"
      />

      <div className="editorial-grid relative z-10 flex w-full flex-wrap items-center justify-between gap-4">
        {breadcrumbs?.length ? <BreadcrumbTrail items={breadcrumbs} dark /> : <span />}
        {media.illustrative ? (
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D9C8AC]/85">
            Illustrative setting
          </span>
        ) : indexLabel ? (
          <span className="t-num text-xs tracking-[0.14em] text-[#D9C8AC]/75">{indexLabel}</span>
        ) : null}
      </div>

      <div className="editorial-grid relative z-10 mt-16 w-full">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow ih-fade text-[#C1984C]" style={{ animationDelay: "150ms" }}>
              {eyebrow}
            </p>
            <h1 className="display-xl mt-4 text-[#FAF8F3]">
              <HeroLines
                lines={[...headlineLines]}
                mobile={mobileHeadlineLines ? [...mobileHeadlineLines] : [...headlineLines]}
                start={210}
              />
            </h1>
          </div>

          <div
            className="ih-fade flex flex-col items-start gap-6 lg:col-span-4 lg:col-start-9"
            style={{ animationDelay: "430ms" }}
          >
            <p className="t-body text-[#F4F0E8]/88">{standfirst}</p>
            <div className="flex flex-wrap items-center gap-5">
              {cta ? (
                <Link
                  to={cta.to}
                  search={cta.search ?? {}}
                  className="group inline-flex min-h-[46px] items-center gap-3 border border-[#C1984C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF8F3] transition-colors duration-250 hover:bg-[#C1984C] hover:text-[#161915]"
                >
                  <span>{cta.label}</span>
                  <ArrowRight className="size-3.5 transition-transform duration-250 group-hover:translate-x-1" />
                </Link>
              ) : null}
              {scrollTargetId && scrollLabel ? (
                <button
                  type="button"
                  onClick={handleScroll}
                  className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9C8AC] transition-colors hover:text-[#FAF8F3]"
                >
                  <span>{scrollLabel}</span>
                  <ArrowDown className="size-3.5 text-[#C1984C] transition-transform duration-200 group-hover:translate-y-0.5" />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
