import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Heading } from "@/components/internal";
import { eventMedia } from "@/lib/event-images";
import type { EventCategorySlug, EventImageKey, OccasionData } from "@/lib/events-data";
import { getOccasionVisualConfig, largeScaleVenueFactors } from "@/lib/events-visuals";

/**
 * Editorial Treatment B: Verbatim pull quote extracted from approved copy.
 * Separated by fine hairline dividers above and below (never thick left accent bars).
 */
export function PullQuoteStatement({
  quote,
  label,
  surface = "softwhite",
}: {
  quote: string;
  label?: string;
  surface?: "paper" | "softwhite" | "charcoal";
}) {
  const isDark = surface === "charcoal";
  return (
    <figure
      className={`border-y py-8 md:py-10 ${
        isDark ? "border-[#F4F0E8]/18 text-[#FAF8F3]" : "border-[#252A23]/15 text-[#252A23]"
      }`}
    >
      {label ? (
        <figcaption className={`eyebrow mb-4 ${isDark ? "text-[#C1984C]" : "text-[#9E7832]"}`}>
          {label}
        </figcaption>
      ) : null}
      <blockquote className="font-display text-[clamp(1.65rem,2.7vw,2.5rem)] font-medium leading-[1.16] tracking-[-0.01em] text-balance">
        “{quote}”
      </blockquote>
    </figure>
  );
}

/**
 * Component F: Full-Width Visual Statement.
 * Pairs one commanding editorial headline with a wide cinematic photograph
 * and optional three-part editorial information band underneath.
 */
export function FullWidthVisualStatement({
  eyebrow,
  headlineLines,
  mobileHeadlineLines,
  imageKey,
  caption,
  fragments,
  surface = "charcoal",
}: {
  eyebrow?: string;
  headlineLines: readonly string[];
  mobileHeadlineLines?: readonly string[];
  imageKey: EventImageKey;
  caption?: string;
  fragments?: readonly { label: string; text: string }[];
  surface?: "charcoal" | "paper" | "softwhite";
}) {
  const media = eventMedia[imageKey];
  const isDark = surface === "charcoal";
  const bgClass = isDark
    ? "bg-[#252A23] text-[#F4F0E8]"
    : surface === "softwhite"
      ? "bg-[#FAF8F3] text-[#252A23]"
      : "bg-[#F4F0E8] text-[#252A23]";

  return (
    <section
      data-header-theme={isDark ? "dark" : "light"}
      className={`${bgClass} py-20 md:py-28 lg:py-32`}
    >
      <div className="editorial-grid">
        <div className="max-w-4xl">
          {eyebrow ? (
            <p className={`eyebrow mb-4 ${isDark ? "text-[#C1984C]" : "text-[#7A382B]"}`}>
              {eyebrow}
            </p>
          ) : null}
          <Heading
            className={isDark ? "text-[#FAF8F3]" : "text-[#252A23]"}
            lines={[...headlineLines]}
            mobile={mobileHeadlineLines ? [...mobileHeadlineLines] : undefined}
          />
        </div>

        <div className="mt-10 md:mt-12">
          <div
            data-clip=""
            className="relative aspect-[16/10] w-full overflow-hidden bg-[#161915] lg:aspect-[21/9]"
          >
            <img
              src={media.src}
              alt={media.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          {caption || media.caption ? (
            <p
              className={`mt-3 text-xs tracking-[0.04em] ${
                isDark ? "text-[#D9C8AC]/72" : "text-[#4A5046]"
              }`}
            >
              {caption ?? media.caption}
            </p>
          ) : null}
        </div>

        {fragments && fragments.length > 0 ? (
          <div
            className={`mt-10 grid gap-8 border-t pt-8 md:mt-12 md:grid-cols-3 md:gap-10 md:pt-10 ${
              isDark ? "border-[#F4F0E8]/15" : "border-[#252A23]/14"
            }`}
          >
            {fragments.map((frag) => (
              <div key={frag.label} data-reveal="">
                <p className={`eyebrow ${isDark ? "text-[#C1984C]" : "text-[#7A382B]"}`}>
                  {frag.label}
                </p>
                <p
                  className={`mt-3 text-[15px] leading-relaxed md:text-base ${
                    isDark ? "text-[#F4F0E8]/82" : "text-[#4A5046]"
                  }`}
                >
                  {frag.text}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/**
 * Component B: Editorial Feature Image (7-8 col photo + 4-5 col composed text, never 50:50).
 */
export function EditorialFeatureImage({
  eyebrow,
  headline,
  paragraphs,
  imageKey,
  caption,
  imageSide = "left",
  pullQuote,
  surface = "paper",
}: {
  eyebrow: string;
  headline: string;
  paragraphs: readonly string[];
  imageKey: EventImageKey;
  caption?: string;
  imageSide?: "left" | "right";
  pullQuote?: string;
  surface?: "paper" | "softwhite" | "charcoal";
}) {
  const media = eventMedia[imageKey];
  const isDark = surface === "charcoal";
  const bgClass = isDark
    ? "bg-[#252A23] text-[#F4F0E8]"
    : surface === "softwhite"
      ? "bg-[#FAF8F3] text-[#252A23]"
      : "bg-[#F4F0E8] text-[#252A23]";

  return (
    <section data-header-theme={isDark ? "dark" : "light"} className={`${bgClass} py-18 md:py-26`}>
      <div className="editorial-grid grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div
          className={`lg:col-span-7 ${imageSide === "right" ? "lg:order-2 lg:col-start-6" : ""}`}
        >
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
              className="h-full w-full object-cover"
            />
          </div>
          {caption || media.caption ? (
            <p
              className={`mt-3 text-xs tracking-[0.04em] ${
                isDark ? "text-[#D9C8AC]/75" : "text-[#4A5046]"
              }`}
            >
              {caption ?? media.caption}
            </p>
          ) : null}
        </div>

        <div
          data-reveal=""
          className={`lg:col-span-5 ${imageSide === "right" ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}
        >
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
          {pullQuote ? (
            <div className="mt-8">
              <PullQuoteStatement quote={pullQuote} surface={surface} />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export type ChapterVariant =
  | "image-left"
  | "image-right"
  | "panoramic-below"
  | "full-bleed-dark"
  | "restrained-split"
  | "panoramic-inset"
  | "portrait-focus"
  | "collage-split";

/**
 * Component D: Event Chapter Feature.
 * Large numbered editorial chapter (min-h ~480px on desktop) with 8 distinct
 * architectural treatments so category pages never feel like repeated rows.
 */
export function EventChapterFeature({
  categorySlug,
  occasion,
  variant,
  secondaryImageKey,
  extraContent,
}: {
  categorySlug: EventCategorySlug;
  occasion: OccasionData;
  variant: ChapterVariant;
  secondaryImageKey?: EventImageKey;
  extraContent?: React.ReactNode;
}) {
  const visualCfg = getOccasionVisualConfig(categorySlug, occasion.slug);
  const primaryKey =
    visualCfg.heroImageOverride && visualCfg.heroImageOverride !== "detail-gem"
      ? visualCfg.heroImageOverride
      : occasion.heroImageKey;
  const media = eventMedia[primaryKey];
  const rawSecondary = secondaryImageKey
    ? eventMedia[secondaryImageKey]
    : eventMedia[occasion.featureImageKey];
  const secondary =
    rawSecondary.src === media.src
      ? eventMedia[occasion.featureImageKey].src !== media.src
        ? eventMedia[occasion.featureImageKey]
        : eventMedia["detail-featured"]
      : rawSecondary;

  const linkLight = (
    <Link
      to="/events/$category/$sub"
      params={{ category: categorySlug, sub: occasion.slug }}
      className="group mt-7 inline-flex min-h-[44px] items-center gap-3 border-b border-[#9E7832] pb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#252A23] transition-colors duration-250 hover:border-[#7A382B] hover:text-[#7A382B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7832]"
    >
      <span>Explore {occasion.title}</span>
      <ArrowRight className="size-3.5 text-[#9E7832] transition-transform duration-250 group-hover:translate-x-1" />
    </Link>
  );

  if (variant === "full-bleed-dark") {
    return (
      <article
        id={`occasion-${occasion.slug}`}
        data-occasion-section={occasion.slug}
        className="scroll-mt-24 py-10 md:py-14"
      >
        <div className="relative overflow-hidden bg-[#161915]">
          <div className="relative aspect-[4/3] w-full sm:aspect-[16/10] lg:h-[560px] lg:aspect-auto">
            <img
              src={media.src}
              alt={media.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.03] ${media.objectPosition ?? "object-center"}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161915]/94 via-[#161915]/48 to-transparent lg:bg-gradient-to-r lg:from-[#161915]/92 lg:via-[#161915]/58 lg:to-[#161915]/15"
            />
          </div>

          <div className="relative z-10 bg-[#161915] p-7 text-[#FAF8F3] sm:p-10 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[54%] lg:flex-col lg:justify-center lg:bg-transparent lg:p-14">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-4xl font-medium tabular-nums text-[#C1984C] md:text-5xl">
                {occasion.number}
              </span>
              <span className="eyebrow text-[#D9C8AC]">{occasion.title}</span>
            </div>
            <h3 className="display-lg mt-4 text-[#FAF8F3]">{occasion.categoryHeadline}</h3>
            <p className="t-body mt-4 text-[#F4F0E8]/85">{occasion.categoryDescription}</p>
            <div className="mt-7">
              <Link
                to="/events/$category/$sub"
                params={{ category: categorySlug, sub: occasion.slug }}
                className="group inline-flex min-h-[46px] items-center gap-3 border border-[#C1984C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] transition-colors duration-250 hover:bg-[#C1984C] hover:text-[#161915]"
              >
                <span>Explore {occasion.title}</span>
                <ArrowRight className="size-3.5 transition-transform duration-250 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "panoramic-below" || variant === "panoramic-inset") {
    return (
      <article
        id={`occasion-${occasion.slug}`}
        data-occasion-section={occasion.slug}
        className="scroll-mt-24 border-t border-[#252A23]/14 py-14 md:py-20"
      >
        <div
          data-occasion-media=""
          className="relative aspect-[16/10] w-full overflow-hidden bg-[#161915] lg:h-[520px] lg:aspect-auto"
        >
          <img
            src={media.src}
            alt={media.alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.028]"
          />
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-baseline gap-3.5">
              <span className="font-display text-3xl font-medium tabular-nums text-[#9E7832] md:text-4xl">
                {occasion.number}
              </span>
              <span className="eyebrow text-[#7A382B]">{occasion.title}</span>
            </div>
            <h3 className="display-lg mt-3 text-[#252A23]">{occasion.categoryHeadline}</h3>
          </div>

          <div
            className={
              variant === "panoramic-inset" ? "lg:col-span-4" : "lg:col-span-6 lg:col-start-7"
            }
          >
            <p className="t-body text-[#4A5046]">{occasion.categoryDescription}</p>
            {linkLight}
          </div>

          {variant === "panoramic-inset" ? (
            <div className="lg:col-span-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915]">
                <img
                  src={secondary.src}
                  alt={secondary.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              {secondary.caption ? (
                <p className="mt-2 text-xs text-[#4A5046]">{secondary.caption}</p>
              ) : null}
            </div>
          ) : null}
        </div>
        {extraContent ? <div className="mt-10">{extraContent}</div> : null}
      </article>
    );
  }

  if (variant === "portrait-focus") {
    return (
      <article
        id={`occasion-${occasion.slug}`}
        data-occasion-section={occasion.slug}
        className="scroll-mt-24 grid items-center gap-10 border-t border-[#252A23]/14 py-14 md:py-20 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-5">
          <div
            data-occasion-media=""
            className="relative aspect-[3/4] w-full overflow-hidden bg-[#161915] lg:h-[560px] lg:aspect-auto"
          >
            <img
              src={media.src}
              alt={media.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-[650ms] hover:scale-[1.03]"
            />
          </div>
          {media.caption ? <p className="mt-3 text-xs text-[#4A5046]">{media.caption}</p> : null}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="flex items-baseline gap-4">
            <span className="font-display text-4xl font-medium tabular-nums text-[#9E7832] md:text-5xl">
              {occasion.number}
            </span>
            <span className="eyebrow text-[#7A382B]">{occasion.title}</span>
          </div>
          <h3 className="display-lg mt-4 text-[#252A23]">{occasion.categoryHeadline}</h3>
          <p className="t-lead mt-6 text-[#4A5046]">{occasion.categoryDescription}</p>
          {linkLight}
        </div>
      </article>
    );
  }

  if (variant === "collage-split") {
    return (
      <article
        id={`occasion-${occasion.slug}`}
        data-occasion-section={occasion.slug}
        className="scroll-mt-24 grid items-center gap-10 border-t border-[#252A23]/14 py-14 md:py-20 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-5">
          <div className="flex items-baseline gap-3.5">
            <span className="font-display text-3xl font-medium tabular-nums text-[#9E7832] md:text-4xl">
              {occasion.number}
            </span>
            <span className="eyebrow text-[#7A382B]">{occasion.title}</span>
          </div>
          <h3 className="display-lg mt-4 text-[#252A23]">{occasion.categoryHeadline}</h3>
          <p className="t-body mt-5 text-[#4A5046]">{occasion.categoryDescription}</p>
          {linkLight}
        </div>

        <div className="grid grid-cols-12 items-start gap-4 lg:col-span-7">
          <div
            data-occasion-media=""
            className="relative col-span-7 aspect-[4/5] overflow-hidden bg-[#161915] lg:h-[500px] lg:aspect-auto"
          >
            <img
              src={media.src}
              alt={media.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-[650ms] hover:scale-[1.03]"
            />
          </div>
          <div className="relative col-span-5 mt-8 aspect-[3/4] overflow-hidden bg-[#161915] lg:mt-16 lg:h-[430px] lg:aspect-auto">
            <img
              src={secondary.src}
              alt={secondary.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-[650ms] hover:scale-[1.03]"
            />
          </div>
        </div>
      </article>
    );
  }

  // image-left, image-right, or restrained-split (always asymmetrical 7/5 or 8/4, min-h 480px desktop)
  const isRight = variant === "image-right";
  const isRestrained = variant === "restrained-split";

  return (
    <article
      id={`occasion-${occasion.slug}`}
      data-occasion-section={occasion.slug}
      className="scroll-mt-24 border-t border-[#252A23]/14 py-14 md:py-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div
          className={`${isRestrained ? "lg:col-span-6" : "lg:col-span-7"} ${
            isRight ? "lg:order-2 lg:col-start-6" : ""
          }`}
        >
          <div
            data-occasion-media=""
            className="relative aspect-[4/3] w-full overflow-hidden bg-[#161915] lg:h-[490px] lg:aspect-auto"
          >
            <img
              src={media.src}
              alt={media.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover transition-transform duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.03] ${media.objectPosition ?? "object-center"}`}
            />
          </div>
          {media.caption ? <p className="mt-3 text-xs text-[#4A5046]">{media.caption}</p> : null}
        </div>

        <div
          className={`${isRestrained ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-5"} ${
            isRight ? "lg:order-1 lg:col-start-1" : isRestrained ? "" : "lg:col-start-8"
          }`}
        >
          <div className="flex items-baseline gap-3.5">
            <span className="font-display text-3xl font-medium tabular-nums text-[#9E7832] md:text-4xl">
              {occasion.number}
            </span>
            <span className="eyebrow text-[#7A382B]">{occasion.title}</span>
          </div>
          <h3 className="display-lg mt-4 text-[#252A23]">{occasion.categoryHeadline}</h3>
          <p className="t-body mt-5 text-[#4A5046]">{occasion.categoryDescription}</p>
          {linkLight}
        </div>
      </div>

      {extraContent ? <div className="mt-10">{extraContent}</div> : null}
    </article>
  );
}

/**
 * Architectural Venue & Crowd-Flow Diagram built with clean, real interface elements
 * (zero invented capacity numbers or SVG characters). Used on Large Scale, Exhibitions & Town Halls.
 */
export function VenueFlowDiagram({
  eyebrow = "UNDERSTANDING THE VENUE",
  headline = "Four spatial factors that shape large-scale catering.",
  surface = "charcoal",
}: {
  eyebrow?: string;
  headline?: string;
  surface?: "charcoal" | "paper" | "softwhite";
}) {
  const [selectedId, setSelectedId] = useState<string>(largeScaleVenueFactors[0].id);
  const active =
    largeScaleVenueFactors.find((f) => f.id === selectedId) ?? largeScaleVenueFactors[0];
  const isDark = surface === "charcoal";

  return (
    <section
      data-header-theme={isDark ? "dark" : "light"}
      className={`${
        isDark
          ? "bg-[#252A23] text-[#F4F0E8]"
          : surface === "softwhite"
            ? "bg-[#FAF8F3] text-[#252A23]"
            : "bg-[#F4F0E8] text-[#252A23]"
      } py-20 md:py-28`}
    >
      <div className="editorial-grid">
        <div
          className={`grid items-end gap-8 border-b pb-10 lg:grid-cols-12 ${
            isDark ? "border-[#F4F0E8]/15" : "border-[#252A23]/14"
          }`}
        >
          <div className="lg:col-span-7">
            <p className={`eyebrow ${isDark ? "text-[#C1984C]" : "text-[#7A382B]"}`}>{eyebrow}</p>
            <Heading
              className={`mt-4 ${isDark ? "text-[#FAF8F3]" : "text-[#252A23]"}`}
              lines={[headline]}
            />
          </div>
          <p
            className={`t-body lg:col-span-4 lg:col-start-9 ${
              isDark ? "text-[#F4F0E8]/78" : "text-[#4A5046]"
            }`}
          >
            Select any spatial layer to see how venue layout, back-of-house staging and programme
            timing shape catering decisions.
          </p>
        </div>

        {/* Interactive architectural zone plan */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div
            className={`grid grid-cols-1 gap-3 border p-5 sm:grid-cols-2 lg:col-span-7 lg:p-8 ${
              isDark ? "border-[#F4F0E8]/15 bg-[#161915]" : "border-[#252A23]/14 bg-[#FAF8F3]"
            }`}
          >
            {largeScaleVenueFactors.map((factor) => {
              const isSelected = factor.id === active.id;
              return (
                <button
                  key={factor.id}
                  type="button"
                  onClick={() => setSelectedId(factor.id)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[140px] cursor-pointer flex-col justify-between border p-5 text-left transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C] ${
                    isSelected
                      ? "border-[#C1984C] bg-[#C1984C]/12"
                      : isDark
                        ? "border-[#F4F0E8]/14 bg-[#252A23]/55 hover:border-[#F4F0E8]/35"
                        : "border-[#252A23]/12 bg-[#F4F0E8]/60 hover:border-[#252A23]/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="t-num text-[#C1984C]">{factor.number}</span>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isSelected
                          ? "text-[#C1984C]"
                          : isDark
                            ? "text-[#D9C8AC]/65"
                            : "text-[#4A5046]"
                      }`}
                    >
                      {factor.zone}
                    </span>
                  </div>
                  <div className="mt-6">
                    <span
                      className={`block font-display text-2xl ${
                        isDark ? "text-[#FAF8F3]" : "text-[#252A23]"
                      }`}
                    >
                      {factor.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            key={active.id}
            className={`menu-text-enter flex flex-col justify-between border p-7 lg:col-span-5 lg:p-10 ${
              isDark ? "border-[#F4F0E8]/15 bg-[#252A23]" : "border-[#252A23]/14 bg-[#F4F0E8]"
            }`}
          >
            <div>
              <p className="eyebrow text-[#C1984C]">
                FACTOR {active.number} · {active.zone}
              </p>
              <h3 className={`display-lg mt-4 ${isDark ? "text-[#FAF8F3]" : "text-[#252A23]"}`}>
                {active.label}
              </h3>
              <p className={`t-lead mt-5 ${isDark ? "text-[#F4F0E8]/84" : "text-[#4A5046]"}`}>
                {active.summary}
              </p>
            </div>
            <p
              className={`mt-8 border-t pt-5 text-xs leading-relaxed ${
                isDark
                  ? "border-[#F4F0E8]/14 text-[#D9C8AC]/75"
                  : "border-[#252A23]/14 text-[#4A5046]"
              }`}
            >
              Conceptual planning diagram illustrating how physical space and scheduling influence
              the catering brief; exact layouts are planned per site.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
