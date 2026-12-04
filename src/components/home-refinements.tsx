import { useEffect, useState, type ReactNode } from "react";

/** About Us — replaces the former Philosophy section. Copy is supplied verbatim; the
 *  photograph is a placeholder until the real family photograph is provided. */
export function AboutUsSection({ image }: { image: string }) {
  return (
    <section data-header-theme="light" data-about-us="" className="bg-ivory py-24 text-ink md:py-36">
      <div className="editorial-grid grid gap-12 lg:grid-cols-[54fr_46fr] lg:gap-16">
        <div data-about-frame="" className="relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:min-h-[38rem]">
          <img
            data-about-photo=""
            src={image}
            alt="The Diamond Hospitality family — family photograph pending"
            className="absolute inset-x-0 -top-[5%] h-[110%] w-full object-cover will-change-transform"
          />
        </div>
        <div className="flex flex-col justify-center lg:w-[85%]">
          <p data-about-label="" className="eyebrow text-gold">02 / About us</p>
          <h2 className="display-lg mt-6 text-[clamp(2.8rem,4.5vw,4.5rem)]">
            <span data-about-line="" className="block overflow-hidden"><span className="block will-change-transform">BUILT AROUND</span></span>
            <span data-about-line="" className="block overflow-hidden"><span className="block will-change-transform">THE TABLE.</span></span>
          </h2>
          <p data-about-p="" className="t-lead mt-9 text-ink/80">
            Founded in 1981, Diamond Hospitality began as a family-led catering business with a simple belief: bringing people together starts with bringing the right things to the table.
          </p>
          <p data-about-p="" className="t-body mt-6 text-ink/65">
            Over the years, that belief has grown into a hospitality business spanning weddings, private celebrations, corporate gatherings, community occasions and large-scale events. From the food and the people behind it to the planning, preparation and service that hold everything together, we look after the details that make an occasion feel complete.
          </p>
          <blockquote data-about-p="" className="mt-10 border-l-2 border-gold pl-6">
            <p className="t-h4 text-ink">Because the best occasions are about more than what is served. They are about everyone who comes together.</p>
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

/** Slim horizontal counting strip — replaces the former scroll-driven Legacy sequence. */
export function StatisticsStrip() {
  return (
    <section data-header-theme="light" data-stats-strip="" aria-label="Diamond Hospitality at a glance" className="border-y border-ink/15 bg-ivory py-16 text-ink md:py-24">
      <div className="editorial-grid mb-12 grid gap-6 md:mb-16 md:grid-cols-12"><p className="eyebrow text-gold md:col-span-4">The scale behind the table</p><h2 className="display-lg md:col-span-8">45 years. Countless occasions. One continuing story.</h2></div>
      <div className="editorial-grid grid grid-cols-2 border-t border-ink/15 pt-8 md:grid-cols-3 lg:grid-cols-6">
        {stats.map((stat, index) => (
          <article
            key={stat.label}
            className={`px-5 py-5 md:px-7 md:py-3 ${index % 2 ? "border-l border-ink/15" : ""} ${index >= 2 ? "max-md:border-t max-md:border-ink/15" : ""} ${index > 0 ? "lg:border-l lg:border-ink/15" : ""} ${index % 3 ? "md:border-l md:border-ink/15" : "md:border-l-0"} ${index >= 3 ? "md:max-lg:border-t md:max-lg:border-ink/15" : ""}`}
          >
            <p className="font-display text-[clamp(2.4rem,3.4vw,3.4rem)] leading-none">
              <span data-stat-value={String(stat.value)}>0</span>
              <span className="ml-1 align-[0.18em] text-[0.55em] text-gold">{stat.suffix}</span>
            </p>
            <p data-stat-label="" className="mt-3 text-[11px] uppercase leading-4 tracking-[.12em] text-ink/55">{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Branded first-visit loader: ivory surface, brand mark, one photograph through a
 *  vertical oval mask, then the overlay clears into the ready homepage hero. CSS keyframes
 *  drive the sequence (and guarantee the overlay clears even if scripting stalls); React
 *  only decides whether the sequence plays and unmounts the overlay afterwards. */
export function DiamondLoader({ logo, image }: { logo: string; image: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = window.sessionStorage.getItem("diamond-loader-seen") === "1"; } catch { seen = false; }
    if (seen) { setDone(true); return; }
    try { window.sessionStorage.setItem("diamond-loader-seen", "1"); } catch { /* private mode */ }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setDone(true), reduced ? 800 : 2600);
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;
  return (
    <div data-loader="" aria-hidden="true" className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-ivory text-ink">
      <div className="relative flex flex-col items-center px-6">
        <div className="relative aspect-[3/4] w-[min(56vw,19rem)] overflow-hidden rounded-[50%]">
          <img src={image} alt="" className="loader-frame-img absolute inset-0 h-full w-full object-cover" />
        </div>
        <img src={logo} alt="" className="loader-mark mt-9 h-12 w-auto md:h-14" />
      </div>
    </div>
  );
}

export type PreviewShot = { image?: string; label: string };
/** Curated homepage gallery preview: asymmetric editorial composition on the 12-col grid. */
export function GalleryPreview({ shots, cta }: { shots: PreviewShot[]; cta: ReactNode }) {
  const layout = [
    "md:col-span-7 aspect-[3/2]",
    "md:col-span-5 aspect-[4/5] md:mt-24",
    "md:col-span-4 aspect-[4/5]",
    "md:col-span-4 aspect-square md:mt-16",
    "md:col-span-4 aspect-[3/4]",
    "md:col-span-6 md:col-start-4 aspect-[16/9]",
  ];
  return (
    <section data-header-theme="light" data-gallery-preview="" className="bg-ivory py-24 text-ink md:py-36">
      <div className="editorial-grid grid gap-8 border-t border-ink/20 pt-6 lg:grid-cols-12">
        <p className="eyebrow text-gold lg:col-span-3">04 / A glimpse of Diamond</p>
        <h2 data-mask-heading="" className="display-lg lg:col-span-6">A closer look at what comes together.</h2>
        <p className="t-support self-end text-ink/60 lg:col-span-3">Food, settings, people and the moments that make every occasion its own.</p>
      </div>
      <div className="editorial-grid mt-16 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
        {shots.map((shot, index) => (
          <figure key={shot.label} className={`group ${layout[index % layout.length]?.split(" ").filter((c) => !c.startsWith("aspect")).join(" ")}`}>
            <div data-clip="" className={`relative overflow-hidden ${layout[index % layout.length]?.split(" ").find((c) => c.startsWith("aspect"))}`}>
              {shot.image
                ? <img src={shot.image} alt={`${shot.label} by Diamond Hospitality`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]" />
                : <div className="absolute inset-0 flex items-center justify-center border border-dashed border-ink/25 bg-ink/5"><span className="t-support uppercase text-ink/45">Photograph awaiting supply</span></div>}
            </div>
            <figcaption className="mt-3 flex justify-between text-[11px] uppercase tracking-[.12em] text-ink/55"><span>{shot.label}</span><span className="text-gold">{String(index + 1).padStart(2, "0")}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="editorial-grid mt-16 flex justify-center">{cta}</div>
    </section>
  );
}
