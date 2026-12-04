import { HeroLines } from "@/components/internal";
import { experienceHero } from "@/lib/experience-data";
import { experienceMedia } from "@/lib/experience-media";

export function ExperienceHero() {
  const heroMedia = experienceMedia[experienceHero.imageKey];

  return (
    <section
      id="experience-hero"
      aria-label="The Experience"
      data-header-theme="dark"
      className="relative flex min-h-[64svh] flex-col justify-between overflow-hidden bg-[#161915] pb-10 pt-32 text-[#FAF8F3] md:min-h-[62svh] md:pb-12 md:pt-36 lg:h-[63svh] lg:min-h-[540px] lg:max-h-[620px]"
    >
      <img
        src={heroMedia.src}
        alt={heroMedia.alt}
        decoding="async"
        fetchPriority="high"
        className={`ih-img absolute inset-0 h-full w-full object-cover ${heroMedia.objectPosition ?? "object-center"}`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#161915]/72 via-[#161915]/32 to-[#161915]/90"
      />

      <div className="editorial-grid relative z-10 w-full">
        <p className="eyebrow ih-fade text-[#C1984C]" style={{ animationDelay: "90ms" }}>
          {experienceHero.eyebrow}
        </p>
      </div>

      <div className="editorial-grid relative z-10 mt-auto w-full pt-10 md:pt-14">
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="display-xl text-[#FAF8F3]">
              <HeroLines lines={[...experienceHero.headlineLines]} start={180} />
            </h1>
          </div>

          <div className="ih-fade lg:col-span-4 lg:col-start-9" style={{ animationDelay: "480ms" }}>
            <p className="text-[15.5px] leading-[1.68] text-[#FAF8F3]/88 md:text-[16px]">
              {experienceHero.supportingCopy}
            </p>
          </div>
        </div>

        <div
          className="ih-fade mt-7 flex items-center gap-3.5 border-t border-[#FAF8F3]/16 pt-4 md:mt-9"
          style={{ animationDelay: "700ms" }}
        >
          <span aria-hidden="true" className="block h-5 w-px bg-[#C1984C]/85" />
          <span className="eyebrow text-[#FAF8F3]/74">{experienceHero.scrollLabel}</span>
        </div>
      </div>
    </section>
  );
}
