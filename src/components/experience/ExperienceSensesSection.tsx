import { useEffect, useRef } from "react";
import { MaskedEditorialLines } from "@/components/framer-motion-primitives";
import { MobileStickyStack } from "@/components/mobile-scroll-choreography";
import {
  experienceSenseBands,
  experienceSensesIntro,
  type SensePanelTone,
} from "@/lib/experience-data";
import { experienceMedia } from "@/lib/experience-media";

function getBandPalette(tone: SensePanelTone) {
  switch (tone) {
    case "ochre":
      return {
        surface: "bg-gold text-ink",
        eyebrow: "text-ink/80",
        hindi: "text-ink",
        headline: "text-ink",
        copy: "text-ink/85 font-medium",
        rule: "bg-ink/25",
      };
    case "olive":
      return {
        surface: "bg-linen text-ink",
        eyebrow: "text-antique-gold",
        hindi: "text-ink",
        headline: "text-ink",
        copy: "text-ink/78",
        rule: "bg-antique-gold/45",
      };
    case "charcoal":
      return {
        surface: "bg-ink text-ivory border-t border-ivory/15 md:border-l md:border-t-0",
        eyebrow: "text-gold",
        hindi: "text-ivory",
        headline: "text-ivory",
        copy: "text-ivory/80",
        rule: "bg-gold/50",
      };
    case "deep-charcoal":
    default:
      return {
        surface: "bg-ink text-ivory border-t border-ivory/15 md:border-r md:border-t-0",
        eyebrow: "text-gold",
        hindi: "text-ivory",
        headline: "text-ivory",
        copy: "text-ivory/80",
        rule: "bg-gold/50",
      };
  }
}

export function ExperienceSensesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  /** Calibrated GSAP clip-path curtain unmasking & typography choreography per sensory band (md+). */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    let cancelled = false;
    let revert = () => {};

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapMod, triggerMod]) => {
        if (cancelled || !sectionRef.current) return;
        const { gsap } = gsapMod;
        const { ScrollTrigger } = triggerMod;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
          const bands = sectionRef.current?.querySelectorAll<HTMLElement>("[data-sense-band]");
          bands?.forEach((band) => {
            const frame = band.querySelector<HTMLElement>("[data-sense-frame]");
            const photo = band.querySelector<HTMLElement>("[data-sense-photo]");
            const hindi = band.querySelector<HTMLElement>("[data-sense-hindi]");
            const headline = band.querySelector<HTMLElement>("[data-sense-headline]");
            const copy = band.querySelector<HTMLElement>("[data-sense-copy]");

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: band,
                start: "top 86%",
                once: true,
              },
            });

            if (frame) {
              tl.fromTo(
                frame,
                { clipPath: "inset(100% 0% 0% 0%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "power3.out" },
                0,
              );
            }
            if (photo) {
              tl.fromTo(
                photo,
                { scale: 1.08 },
                { scale: 1, duration: 1.2, ease: "power3.out" },
                0,
              );
            }
            if (hindi) {
              tl.fromTo(
                hindi,
                { opacity: 0, y: 18 },
                { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
                0.15,
              );
            }
            if (headline) {
              tl.fromTo(
                headline,
                { opacity: 0, y: 12 },
                { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
                0.28,
              );
            }
            if (copy) {
              tl.fromTo(
                copy,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
                0.38,
              );
            }
          });
        }, sectionRef);

        revert = () => ctx.revert();
      },
    );

    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="five-senses"
      aria-labelledby="senses-heading"
      data-header-theme="dark"
      className="overflow-x-clip bg-ink text-ivory"
    >
      {/* Strong Opening Composition on Deep Obsidian with Thin Champagne Gold Divider */}
      <div className="editorial-grid pb-6 pt-14 md:pb-16 md:pt-24">
        <div className="grid items-end gap-4 border-b border-ivory/15 pb-7 md:pb-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow inline-flex items-center gap-3 text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <span>{experienceSensesIntro.eyebrow}</span>
            </p>
            <div id="senses-heading" className="mt-3.5">
              <MaskedEditorialLines
                as="h2"
                lines={experienceSensesIntro.headlineLines}
                className="t-h2 text-balance text-ivory"
              />
            </div>
          </div>

          <div className="space-y-2.5 lg:col-span-4 lg:col-start-9">
            {experienceSensesIntro.paragraphs.map((paragraph, idx) => (
              <p
                key={paragraph}
                className={`text-[14.5px] leading-[1.6] md:text-[15.5px] md:leading-[1.64] ${
                  idx === 2 ? "text-ivory/95" : "text-ivory/76"
                } ${idx > 0 ? "hidden md:block" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile (< md): Sticky Overlapping 5-Sense Exhibition Colour Plates */}
      <div className="editorial-grid pb-16 md:hidden">
        <MobileStickyStack
          items={experienceSenseBands}
          getKey={(band) => band.id}
          baseTop={82}
          offsetStep={10}
          cardGapClassName="mb-6"
          tone="dark"
          showProgressBar
          renderCard={(band) => {
            const media = experienceMedia[band.imageKey];
            const palette = getBandPalette(band.panelTone);
            return (
              <article
                data-sense-mobile-card={band.id}
                className="overflow-hidden border border-ivory/18 shadow-[0_18px_42px_-16px_rgba(0,0,0,0.72)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`editorial-photo h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
                  />
                  <div className="pointer-events-none absolute bottom-3 left-3.5 bg-ink/84 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-gold backdrop-blur-sm">
                    {band.label}
                  </div>
                </div>

                <div className={`px-5 py-5 ${palette.surface}`}>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className={`eyebrow ${palette.eyebrow}`}>{band.label}</p>
                    <span
                      lang="hi"
                      className={`font-rozha overflow-visible text-[2.4rem] leading-[1.18] ${palette.hindi}`}
                    >
                      {band.hindi}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`my-2.5 block h-px w-10 ${palette.rule}`}
                  />
                  <h3
                    className={`font-display text-[19px] font-medium leading-[1.2] ${palette.headline}`}
                  >
                    {band.headline}
                  </h3>
                  <p className={`mt-1.5 text-[13.5px] leading-[1.55] ${palette.copy}`}>
                    {band.copy}
                  </p>
                </div>
              </article>
            );
          }}
        />
      </div>

      {/* Desktop & Tablet (md+): Five Full-Viewport-Width Alternating Horizontal Sensory Bands (65% Photo / 35% Type Panel) */}
      <div className="hidden flex-col divide-y divide-ivory/15 border-t border-ivory/15 bg-ink md:flex">
        {experienceSenseBands.map((band, idx) => {
          const media = experienceMedia[band.imageKey];
          const palette = getBandPalette(band.panelTone);
          const imageLeftOnDesktop = band.imageSide === "left";

          return (
            <article
              key={band.id}
              id={`sense-${band.id}`}
              data-sense-band={band.id}
              className={`grid w-full grid-cols-1 md:min-h-[400px] lg:h-[430px] lg:min-h-[430px] ${
                imageLeftOnDesktop ? "md:grid-cols-[65%_35%]" : "md:grid-cols-[35%_65%]"
              }`}
            >
              {/* Mobile ALWAYS shows photo first (order-1); desktop alternates 65/35 left & right */}
              <div
                data-sense-frame=""
                className={`relative order-1 aspect-[16/10] w-full overflow-hidden bg-ink md:aspect-auto md:h-full ${
                  imageLeftOnDesktop ? "md:order-1 md:col-start-1" : "md:order-2 md:col-start-2"
                }`}
              >
                <img
                  data-sense-photo=""
                  src={media.src}
                  alt={media.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`editorial-photo h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
                />
                <div className="pointer-events-none absolute bottom-4 left-5 bg-ink/75 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-ivory/85 backdrop-blur-sm">
                  <span className="t-num text-gold">FIG. {String(idx + 1).padStart(2, "0")}</span>
                  <span className="ml-2">{band.label}</span>
                </div>
              </div>

              {/* Contrasting Rectangular Typographic Panel with Dominant Rozha One Hindi Display Word */}
              <div
                className={`order-2 flex flex-col justify-center px-5 py-8 sm:px-8 md:px-9 md:py-8 lg:px-11 xl:px-14 ${palette.surface} ${
                  imageLeftOnDesktop ? "md:order-2 md:col-start-2" : "md:order-1 md:col-start-1"
                }`}
              >
                <p className={`eyebrow ${palette.eyebrow}`}>{band.label}</p>

                <div
                  lang="hi"
                  data-sense-hindi=""
                  className={`font-rozha mt-2.5 overflow-visible pb-1 pt-2 text-left text-[clamp(3.25rem,13vw,4.6rem)] leading-[1.32] md:text-[clamp(5.4rem,7.2vw,7.4rem)] xl:text-[7.5rem] ${palette.hindi}`}
                >
                  {band.hindi}
                </div>

                <span aria-hidden="true" className={`mb-3.5 mt-1 block h-px w-10 ${palette.rule}`} />

                <div
                  data-sense-headline=""
                  className={`font-display text-[22px] font-medium leading-[1.2] tracking-[-0.01em] lg:text-[24px] xl:text-[26px] ${palette.headline}`}
                >
                  {band.headline}
                </div>

                <p
                  data-sense-copy=""
                  className={`mt-2.5 max-w-[420px] text-[14.5px] leading-[1.58] lg:text-[15px] ${palette.copy}`}
                >
                  {band.copy}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
