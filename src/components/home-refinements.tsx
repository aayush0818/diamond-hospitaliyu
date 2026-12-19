import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";
import { HOME_ABOUT_COPY, HOME_GALLERY_SECTION, type HomeGalleryShot } from "@/lib/home-data";
import { buildResponsiveImageProps } from "@/lib/responsive-image";
import { useIsInView } from "@/lib/use-in-view-observer";

/** About Us — refined family story ("More than four decades of food and family."). */
export function AboutUsSection({ image }: { image: string }) {
  const imageProps = buildResponsiveImageProps(image, "feature");
  const [expandedMobile, setExpandedMobile] = useState(false);

  return (
    <section
      data-header-theme="light"
      data-about-us=""
      className="bg-ivory py-12 text-ink md:py-28 lg:py-32"
    >
      <div className="editorial-grid grid gap-7 lg:grid-cols-[54fr_46fr] lg:gap-16">
        <div
          data-about-frame=""
          className="relative aspect-[16/10] overflow-hidden sm:aspect-[4/3] lg:aspect-auto lg:min-h-[38rem]"
        >
          <img
            data-about-photo=""
            {...imageProps}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            alt="Uniformed Diamond Hospitality chefs serving beneath a lush floral arch at the emerald fluted Global Fusion Project buffet"
            style={{ objectPosition: "50% 42%" }}
            className="editorial-photo absolute inset-x-0 -top-[5%] h-[110%] w-full object-cover lg:will-change-transform"
          />
        </div>
        <div className="flex flex-col justify-center lg:w-[90%]">
          <p data-about-label="" className="eyebrow text-gold">
            {HOME_ABOUT_COPY.eyebrow}
          </p>
          <h2 className="display-lg mt-3.5 md:mt-6">
            {HOME_ABOUT_COPY.headlineLines.map((line) => (
              <span key={line} data-about-line="" className="block overflow-hidden pb-1.5 -mb-1.5">
                <span className="block">{line}</span>
              </span>
            ))}
          </h2>
          <p data-about-p="" className="t-lead mt-4 text-ink/84 md:mt-8">
            {HOME_ABOUT_COPY.paragraphs[0]}
          </p>

          {/* Desktop shows full story; mobile reveals extra paragraphs on tap */}
          <div className="hidden lg:block">
            <p data-about-p="" className="t-body mt-5 text-ink/70">
              {HOME_ABOUT_COPY.paragraphs[1]}
            </p>
            <p data-about-p="" className="t-body mt-5 text-ink/70">
              {HOME_ABOUT_COPY.paragraphs[2]}
            </p>
          </div>

          <div className="lg:hidden">
            <AnimatePresence initial={false}>
              {expandedMobile ? (
                <motion.div
                  key="about-mobile-more"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.36, ease: LUXURY_EASE }}
                  className="overflow-hidden"
                >
                  <p className="t-body mt-3.5 text-ink/72">{HOME_ABOUT_COPY.paragraphs[1]}</p>
                  <p className="t-body mt-3.5 text-ink/72">{HOME_ABOUT_COPY.paragraphs[2]}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
            <button
              type="button"
              aria-expanded={expandedMobile}
              onClick={() => setExpandedMobile((prev) => !prev)}
              className="mt-3.5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-antique-gold transition-colors hover:text-ink"
            >
              <span>{expandedMobile ? "Show less" : "Read our story"}</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-300 ${
                  expandedMobile ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <blockquote data-about-p="" className="mt-5 border-t border-gold/45 pt-4 md:mt-9 md:pt-6">
            <p className="text-ink">{HOME_ABOUT_COPY.closingLine}</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

const stats = [
  { value: 45, suffix: "+", label: "Years of hospitality" },
  { value: 1, suffix: " Cr+", label: "People fed" },
  { value: 5000, suffix: "+", label: "Events served" },
  { value: 100, suffix: "+", label: "Venues" },
  { value: 50, suffix: "+", label: "Occasions" },
  { value: 20, suffix: "+", label: "Cities" },
] as const;

/** Approved statistical strip: 6 key Diamond Hospitality milestones. */
export function StatisticsStrip() {
  return (
    <section
      data-header-theme="light"
      data-stats-strip=""
      aria-label="Diamond Hospitality at a glance"
      className="border-y border-ink/15 bg-ivory py-10 text-ink md:py-24"
    >
      <div className="editorial-grid mb-7 grid gap-3 md:mb-16 md:grid-cols-12 md:gap-6">
        <p className="eyebrow text-gold md:col-span-4">The scale behind the table</p>
        <h2 className="display-lg md:col-span-8">
          45 years. Countless occasions. One continuing story.
        </h2>
      </div>
      <div className="editorial-grid grid grid-cols-3 border-t border-ink/15 pt-4 md:pt-8 lg:grid-cols-6">
        {stats.map((stat, index) => (
          <article
            key={stat.label}
            className={`px-2.5 py-3.5 md:px-6 md:py-3 ${index % 3 ? "border-l border-ink/15" : ""} ${index >= 3 ? "max-lg:border-t max-lg:border-ink/15" : ""} ${index > 0 ? "lg:border-l lg:border-ink/15" : ""}`}
          >
            <p className="font-display text-[clamp(1.65rem,3.3vw,3.35rem)] leading-none tracking-[-0.025em]">
              <span data-stat-value={String(stat.value)}>0</span>
              <span className="ml-0.5 align-[0.14em] text-[0.52em] text-gold md:ml-1">{stat.suffix}</span>
            </p>
            <p data-stat-label="" className="mt-2 text-[10px] font-medium uppercase leading-snug tracking-[0.06em] text-ink/60 md:t-caption md:mt-3">
              {stat.label}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Branded first-visit loader: ivory surface, brand mark, one photograph through a
 *  vertical oval mask, then the overlay clears into the ready homepage hero. */
export function DiamondLoader({ logo, image }: { logo: string; image: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem("diamond-loader-seen") === "1";
    } catch {
      seen = false;
    }
    if (seen) {
      setDone(true);
      return;
    }
    try {
      window.sessionStorage.setItem("diamond-loader-seen", "1");
    } catch {
      /* private mode */
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const duration = reduced ? 700 : isMobile ? 1200 : 2600;
    const timer = window.setTimeout(() => setDone(true), duration);
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;
  return (
    <div
      data-loader=""
      aria-hidden="true"
      onClick={() => setDone(true)}
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-ivory text-ink"
    >
      <div className="relative flex flex-col items-center px-6">
        <div className="relative aspect-[3/4] w-[min(52vw,19rem)] overflow-hidden rounded-[50%]">
          <img
            src={image}
            alt=""
            referrerPolicy="no-referrer"
            className="loader-frame-img absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <img src={logo} alt="" className="loader-mark mt-8 h-11 w-auto md:mt-9 md:h-14" />
      </div>
    </div>
  );
}

/** Two-row opposing moving homepage gallery ribbon (1 calm row on small mobile). */
export function GalleryPreview({
  shots,
  cta,
}: {
  shots: readonly HomeGalleryShot[];
  cta: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useIsInView(sectionRef, { rootMargin: "140px 0px", initialValue: true });
  const splitAt = Math.ceil(shots.length / 2);
  const rowOne = shots.slice(0, splitAt);
  const rowTwo = shots.slice(splitAt);

  const renderRibbon = (
    items: readonly HomeGalleryShot[],
    direction: "left" | "right",
    rowIndex: number,
    extraClass = "",
  ) => (
    <div
      key={rowIndex}
      data-testid={`home-gallery-ribbon-${rowIndex + 1}`}
      className={`home-gallery-row overflow-hidden ${extraClass}`}
    >
      <div
        className={`home-gallery-track flex w-max gap-3.5 sm:gap-5 md:gap-6 ${
          direction === "left" ? "home-gallery-track-left" : "home-gallery-track-right"
        } ${inView ? "" : "home-gallery-paused"}`}
      >
        {[0, 1].map((pass) => (
          <div
            key={pass}
            aria-hidden={pass === 1 || undefined}
            className="flex shrink-0 gap-3.5 sm:gap-5 md:gap-6"
          >
            {items.map((shot) => {
              const imgProps = buildResponsiveImageProps(shot.image, "ribbon");
              return (
                <figure
                  key={`${pass}-${shot.index}`}
                  data-testid={pass === 0 ? "home-gallery-tile" : undefined}
                  className="group flex w-[56vw] shrink-0 flex-col sm:w-[44vw] md:w-[36vw] lg:w-[29vw] xl:w-[25vw]"
                >
                  <Link
                    to="/gallery"
                    tabIndex={pass === 1 ? -1 : undefined}
                    aria-label={`${shot.category} — explore in gallery`}
                    className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink/8">
                      <img
                        {...imgProps}
                        alt={pass === 0 ? shot.alt : ""}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: shot.objectPosition }}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    </div>
                    <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 border-t border-ink/12 pt-2">
                      <span className="t-caption text-ink/85 transition-colors duration-300 group-hover:text-ink">
                        {shot.category}
                      </span>
                      <span className="t-num shrink-0 text-gold">{shot.index}</span>
                    </figcaption>
                  </Link>
                </figure>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      data-header-theme="light"
      data-gallery-preview=""
      className="bg-ivory py-12 text-ink md:py-28"
    >
      <div className="editorial-grid">
        <div className="border-t border-ink/15 pt-6 md:pt-8">
          <p className="eyebrow text-gold">{HOME_GALLERY_SECTION.eyebrow}</p>
          <div className="mt-3 grid gap-3 lg:grid-cols-12 lg:items-end lg:gap-10 md:mt-4">
            <h2 data-mask-heading="" className="display-lg lg:col-span-6">
              {HOME_GALLERY_SECTION.headline}
            </h2>
            <p className="t-body hidden text-ink/70 md:block lg:col-span-5 lg:col-start-8">
              {HOME_GALLERY_SECTION.supporting}
            </p>
          </div>
        </div>
      </div>

      <div data-testid="home-gallery-grid" className="mt-7 space-y-5 md:mt-12 lg:mt-14 lg:space-y-7">
        {renderRibbon(rowOne, "left", 0)}
        {rowTwo.length > 0 ? renderRibbon(rowTwo, "right", 1) : null}
      </div>

      <div className="editorial-grid mt-7 md:mt-14">
        <div className="flex justify-start border-t border-ink/15 pt-6 md:pt-8">{cta}</div>
      </div>
    </section>
  );
}
