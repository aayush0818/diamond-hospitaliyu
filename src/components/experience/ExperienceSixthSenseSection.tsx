import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { experienceSixthSense } from "@/lib/experience-data";
import { DIAMOND_APPROVED_MARK_SRC, experienceMedia } from "@/lib/experience-media";

export function ExperienceSixthSenseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const serviceMedia = experienceMedia[experienceSixthSense.imageKey];

  /** Calm, sequential brand-finale reveal (Diamond mark -> 06 -> अंतर्बोध -> headline & copy). */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let revert = () => {};

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapMod, triggerMod]) => {
        if (cancelled || !sectionRef.current) return;
        const { gsap } = gsapMod;
        const { ScrollTrigger } = triggerMod;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
          const el = sectionRef.current;
          if (!el) return;
          const mark = el.querySelector<HTMLElement>("[data-sixth-mark]");
          const numeral = el.querySelector<HTMLElement>("[data-sixth-numeral]");
          const hindi = el.querySelector<HTMLElement>("[data-sixth-hindi]");
          const label = el.querySelector<HTMLElement>("[data-sixth-label]");
          const title = el.querySelector<HTMLElement>("[data-sixth-title]");
          const copy = el.querySelector<HTMLElement>("[data-sixth-copy]");
          const photo = el.querySelector<HTMLElement>("[data-sixth-photo]");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              once: true,
            },
          });

          if (photo) {
            tl.fromTo(
              photo,
              { scale: 1.035 },
              { scale: 1, duration: 0.95, ease: "power3.out" },
              0,
            );
          }
          if (mark) {
            tl.fromTo(
              mark,
              { opacity: 0, scale: 0.96 },
              { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" },
              0.08,
            );
          }
          if (numeral) {
            tl.fromTo(
              numeral,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
              0.18,
            );
          }
          if (hindi) {
            tl.fromTo(
              hindi,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
              0.28,
            );
          }
          if (label) {
            tl.fromTo(
              label,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
              0.4,
            );
          }
          if (title) {
            tl.fromTo(
              title,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
              0.48,
            );
          }
          if (copy) {
            tl.fromTo(
              copy,
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
              0.58,
            );
          }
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
      id="sixth-sense"
      aria-labelledby="sixth-sense-heading"
      data-header-theme="dark"
      className="bg-[#161915] text-[#FAF8F3]"
    >
      {/* Full-Width 40% / 60% Grand Concluding Composition (~510px desktop) */}
      <div className="grid w-full grid-cols-1 lg:min-h-[520px] lg:grid-cols-[40%_60%]">
        {/* LEFT 40%: Prominent Diamond Mark, Large Ochre 06, Rozha One अंतर्बोध & THE DIAMOND INSTINCT */}
        <div className="flex flex-col justify-between bg-[#161915] px-5 py-12 sm:px-8 md:px-12 lg:px-14 lg:py-12 xl:px-16">
          <div className="flex items-start justify-between gap-4 sm:gap-6">
            <img
              data-sixth-mark=""
              src={DIAMOND_APPROVED_MARK_SRC}
              alt="Diamond Hospitality emblem"
              className="h-[108px] w-auto object-contain sm:h-[154px] lg:h-[168px]"
            />

            <span
              data-sixth-numeral=""
              aria-hidden="true"
              className="font-display text-[76px] leading-[0.82] tracking-[-0.04em] text-[#C1984C] tabular-nums sm:text-[112px] lg:text-[124px] xl:text-[142px]"
            >
              {experienceSixthSense.number}
            </span>
          </div>

          <div className="mt-8 lg:mt-8">
            <div
              lang="hi"
              data-sixth-hindi=""
              className="font-rozha overflow-visible pb-1 pt-2 text-left text-[clamp(3.1rem,12.5vw,4.5rem)] leading-[1.3] text-[#FAF8F3] lg:text-[clamp(4.5rem,5.8vw,6rem)]"
            >
              {experienceSixthSense.hindi}
            </div>

            <div data-sixth-label="" className="mt-3 flex items-center gap-3.5">
              <span aria-hidden="true" className="block h-px w-8 bg-[#C1984C]/60" />
              <p className="eyebrow text-[#C1984C]">{experienceSixthSense.englishLabel}</p>
            </div>
          </div>
        </div>

        {/* RIGHT 60%: Full-Bleed Attentive Hospitality Photograph + Lower Dark Overlay Narrative */}
        <div className="relative flex min-h-[440px] flex-col justify-end overflow-hidden bg-[#252A23] lg:min-h-[520px]">
          <img
            data-sixth-photo=""
            src={serviceMedia.src}
            alt={serviceMedia.alt}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover ${serviceMedia.objectPosition ?? "object-center"}`}
          />

          {/* Carefully Graded Lower Dark Scrim Cradling the Final Narrative */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#161915]/96 via-[#161915]/68 via-[48%] to-[#161915]/15"
          />

          <div className="relative z-10 px-5 pb-9 pt-28 sm:px-8 md:px-12 lg:px-14 lg:pb-11 xl:px-16">
            <div
              id="sixth-sense-heading"
              role="heading"
              aria-level={2}
              data-sixth-title=""
              className="font-display text-[30px] font-medium leading-[1.1] tracking-[-0.015em] text-[#FAF8F3] md:text-[36px] lg:text-[40px]"
            >
              {experienceSixthSense.headline}
            </div>

            <div
              data-sixth-copy=""
              className="mt-4 max-w-[540px] space-y-2.5 text-[15px] leading-[1.64] md:text-[15.5px]"
            >
              {experienceSixthSense.paragraphs.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={idx === 2 ? "text-[#FAF8F3]/94" : "text-[#FAF8F3]/80"}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Integrated Enquiry CTA Directly Beneath Subtle Ochre Separator */}
      <div className="border-t border-[#C1984C]/35 bg-[#161915]">
        <div className="editorial-grid flex flex-col items-start justify-between gap-6 py-8 md:flex-row md:items-center md:py-9">
          <p className="font-display text-[24px] font-medium leading-[1.2] tracking-[-0.01em] text-[#FAF8F3] md:text-[30px]">
            {experienceSixthSense.enquiryHeadline}
          </p>

          <Link
            to={experienceSixthSense.ctaTo}
            className="group inline-flex min-h-12 shrink-0 items-center gap-4 bg-[#C1984C] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#161915] transition-colors duration-200 hover:bg-[#FAF8F3]"
          >
            {experienceSixthSense.ctaLabel}
            <ArrowRight className="ih-arrow size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
