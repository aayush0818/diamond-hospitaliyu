import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Pause, Play } from "lucide-react";
import { HOME_GALLERY_SECTION, type HomeGalleryShot } from "@/lib/home-data";

/** About Us — approved top About Diamond section ("Built around the table."). */
export function AboutUsSection({ image }: { image: string }) {
  return (
    <section
      data-header-theme="light"
      data-about-us=""
      className="bg-ivory py-24 text-ink md:py-32"
    >
      <div className="editorial-grid grid gap-12 lg:grid-cols-[54fr_46fr] lg:gap-16">
        <div
          data-about-frame=""
          className="relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:min-h-[38rem]"
        >
          <img
            data-about-photo=""
            src={image}
            alt="Candlelit evening celebration table styled by Diamond Hospitality with brass lanterns, silver chargers and warm florals"
            className="absolute inset-x-0 -top-[5%] h-[110%] w-full object-cover will-change-transform"
          />
        </div>
        <div className="flex flex-col justify-center lg:w-[88%]">
          <p data-about-label="" className="eyebrow text-gold">
            02 / About us
          </p>
          <h2 className="display-lg mt-6">
            <span data-about-line="" className="block overflow-hidden">
              <span className="block will-change-transform">Built around</span>
            </span>
            <span data-about-line="" className="block overflow-hidden">
              <span className="block will-change-transform">the table.</span>
            </span>
          </h2>
          <p data-about-p="" className="t-lead mt-8 text-ink/82">
            Founded in 1981, Diamond Hospitality began as a family-led catering business with a
            simple belief: bringing people together starts with bringing the right things to the
            table.
          </p>
          <p data-about-p="" className="t-body mt-5 text-ink/68">
            Over the years, that belief has grown into a hospitality business spanning weddings,
            private celebrations, corporate gatherings, community occasions and large-scale events.
            From the food and the people behind it to the planning, preparation and service that
            hold everything together, we look after the details that make an occasion feel complete.
          </p>
          <blockquote data-about-p="" className="mt-9 border-t border-gold/45 pt-6">
            <p className="text-ink">
              Because the best occasions are about more than what is served. They are about everyone
              who comes together.
            </p>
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
      className="border-y border-ink/15 bg-ivory py-16 text-ink md:py-24"
    >
      <div className="editorial-grid mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
        <p className="eyebrow text-gold md:col-span-4">The scale behind the table</p>
        <h2 className="display-lg md:col-span-8">
          45 years. Countless occasions. One continuing story.
        </h2>
      </div>
      <div className="editorial-grid grid grid-cols-2 border-t border-ink/15 pt-8 md:grid-cols-3 lg:grid-cols-6">
        {stats.map((stat, index) => (
          <article
            key={stat.label}
            className={`px-5 py-5 md:px-6 md:py-3 ${index % 2 ? "border-l border-ink/15" : ""} ${index >= 2 ? "max-md:border-t max-md:border-ink/15" : ""} ${index > 0 ? "lg:border-l lg:border-ink/15" : ""} ${index % 3 ? "md:border-l md:border-ink/15" : "md:border-l-0"} ${index >= 3 ? "md:max-lg:border-t md:max-lg:border-ink/15" : ""}`}
          >
            <p className="font-display text-[clamp(2.35rem,3.3vw,3.35rem)] leading-none tracking-[-0.025em]">
              <span data-stat-value={String(stat.value)}>0</span>
              <span className="ml-1 align-[0.16em] text-[0.52em] text-gold">{stat.suffix}</span>
            </p>
            <p data-stat-label="" className="t-caption mt-3 uppercase text-ink/60">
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
    const timer = window.setTimeout(() => setDone(true), reduced ? 800 : 2600);
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;
  return (
    <div
      data-loader=""
      aria-hidden="true"
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-ivory text-ink"
    >
      <div className="relative flex flex-col items-center px-6">
        <div className="relative aspect-[3/4] w-[min(56vw,19rem)] overflow-hidden rounded-[50%]">
          <img
            src={image}
            alt=""
            className="loader-frame-img absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <img src={logo} alt="" className="loader-mark mt-9 h-12 w-auto md:h-14" />
      </div>
    </div>
  );
}

function GalleryRibbonCard({ shot, duplicate }: { shot: HomeGalleryShot; duplicate?: boolean }) {
  const widthClass =
    shot.orientation === "portrait"
      ? "w-[210px] sm:w-[235px] lg:w-[265px]"
      : "w-[320px] sm:w-[390px] lg:w-[450px]";

  return (
    <figure
      data-testid={duplicate ? undefined : "home-gallery-tile"}
      className={`group/card shrink-0 flex flex-col ${widthClass}`}
    >
      <Link
        to="/gallery"
        tabIndex={duplicate ? -1 : undefined}
        aria-label={duplicate ? undefined : `${shot.category} — explore in gallery`}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <div className="relative h-[230px] w-full overflow-hidden bg-ink/8 sm:h-[268px] lg:h-[306px]">
          <img
            src={shot.image}
            alt={duplicate ? "" : shot.alt}
            loading="eager"
            decoding="async"
            style={{ objectPosition: shot.objectPosition }}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover/card:scale-[1.035]"
          />
        </div>
        <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-ink/12 pt-2.5">
          <span className="t-caption text-ink/85 transition-colors duration-300 group-hover/card:text-ink">
            {shot.category}
          </span>
          <span className="t-num shrink-0 text-gold">{shot.index}</span>
        </figcaption>
      </Link>
    </figure>
  );
}

/** Editorial dual-row opposing moving gallery ribbon showcasing curated official Google Drive photography. */
export function GalleryPreview({
  shots,
  cta,
}: {
  shots: readonly HomeGalleryShot[];
  cta: ReactNode;
}) {
  const [paused, setPaused] = useState(false);
  const row1 = shots.filter((s) => s.row === 1);
  const row2 = shots.filter((s) => s.row === 2);

  return (
    <section
      data-header-theme="light"
      data-gallery-preview=""
      data-gallery-paused={paused}
      className="bg-ivory py-20 text-ink md:py-28"
    >
      <div className="editorial-grid">
        <div className="grid gap-6 border-t border-ink/15 pt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow text-gold">{HOME_GALLERY_SECTION.eyebrow}</p>
            <h2 data-mask-heading="" className="display-lg mt-4">
              {HOME_GALLERY_SECTION.headline}
            </h2>
          </div>
          <div className="space-y-3 lg:col-span-5">
            {HOME_GALLERY_SECTION.paragraphs.map((paragraph) => (
              <p key={paragraph} className="t-body text-ink/70">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-ink/12 pt-4">
          <p className="t-caption uppercase tracking-[0.14em] text-ink/55">
            Hover any frame to pause · Click to open full archive
          </p>
          <button
            type="button"
            aria-pressed={paused}
            onClick={() => setPaused((prev) => !prev)}
            className="t-caption inline-flex shrink-0 items-center gap-2 whitespace-nowrap border border-ink/20 px-3.5 py-2 uppercase tracking-[0.12em] text-ink/80 transition-colors duration-200 hover:border-gold hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {paused ? (
              <Play className="size-3.5 text-gold" aria-hidden="true" />
            ) : (
              <Pause className="size-3.5 text-gold" aria-hidden="true" />
            )}
            <span>{paused ? "Resume motion" : "Pause motion"}</span>
          </button>
        </div>
      </div>

      {/* Full-bleed dual-row moving editorial gallery */}
      <div
        data-testid="home-gallery-grid"
        className="relative mt-9 space-y-6 overflow-x-clip sm:space-y-7 md:mt-11"
      >
        {/* Subtle edge fades matching paper surface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-ivory to-transparent md:block lg:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-ivory to-transparent md:block lg:w-24"
        />

        {/* Row 1: Celebrations, Decor, Tablescapes & Hospitality (drifts left) */}
        <div className="home-gallery-row overflow-x-clip">
          <div
            data-testid="home-gallery-track-1"
            className={`home-gallery-track home-gallery-track-left flex w-max gap-4 sm:gap-5 ${
              paused ? "home-gallery-paused" : ""
            }`}
          >
            <div className="flex shrink-0 gap-4 sm:gap-5">
              {row1.map((shot) => (
                <GalleryRibbonCard key={shot.index} shot={shot} />
              ))}
            </div>
            <div aria-hidden="true" className="flex shrink-0 gap-4 sm:gap-5">
              {row1.map((shot) => (
                <GalleryRibbonCard key={`dup-${shot.index}`} shot={shot} duplicate />
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Studio Culinary Craft, Twilight Buffets & Sweet Affair (drifts right) */}
        <div className="home-gallery-row overflow-x-clip">
          <div
            data-testid="home-gallery-track-2"
            className={`home-gallery-track home-gallery-track-right flex w-max gap-4 sm:gap-5 ${
              paused ? "home-gallery-paused" : ""
            }`}
          >
            <div className="flex shrink-0 gap-4 sm:gap-5">
              {row2.map((shot) => (
                <GalleryRibbonCard key={shot.index} shot={shot} />
              ))}
            </div>
            <div aria-hidden="true" className="flex shrink-0 gap-4 sm:gap-5">
              {row2.map((shot) => (
                <GalleryRibbonCard key={`dup-${shot.index}`} shot={shot} duplicate />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="editorial-grid">
        <div className="mt-12 flex flex-col gap-5 border-t border-ink/15 pt-7 sm:flex-row sm:items-center sm:justify-between md:mt-14">
          <p className="eyebrow text-ink/60">{HOME_GALLERY_SECTION.ctaPrompt}</p>
          <div className="sm:shrink-0">{cta}</div>
        </div>
      </div>
    </section>
  );
}
