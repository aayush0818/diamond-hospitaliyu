import { HeroLines } from "@/components/internal";
import { menuHeroCopy } from "@/lib/menu-data";
import { menuEventMedia } from "@/lib/menu-media";

export function MenuHero() {
  const hero = menuEventMedia.hero;

  return (
    <section
      data-header-theme="dark"
      aria-label="The Diamond Menu"
      className="relative flex min-h-[560px] h-[72svh] max-h-[820px] items-end overflow-hidden bg-[#181B17] text-[#FAF8F3] md:min-h-[620px] lg:h-[74svh] lg:min-h-[640px]"
    >
      {/* Editorial dining photograph: warm linen, candlelit stemware and evening hospitality */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={hero.src}
          alt={hero.alt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className={`menu-hero-scale h-full w-full object-cover ${hero.objectPosition ?? "object-center"}`}
        />
        {/* Restrained directional scrim ONLY behind lower editorial copy and top nav bar */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141713]/92 via-[#141713]/36 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#141713]/62 to-transparent"
        />
      </div>

      {/* Editorial composition: headline lower-left, narrow supporting column lower-right */}
      <div className="editorial-grid relative z-10 w-full pb-12 pt-32 md:pb-16 lg:pb-20">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p
              className="eyebrow ih-fade text-[#D8B874]"
              style={{ animationDelay: "100ms" }}
            >
              {menuHeroCopy.eyebrow}
            </p>
            <h1 className="menu-hero-title mt-5 text-[#FAF8F3]">
              <HeroLines
                start={180}
                lines={["Come to", <>the <em>table.</em></>]}
                mobile={["Come to", <>the <em>table.</em></>]}
              />
            </h1>
          </div>

          <div
            className="ih-fade border-t border-[#FAF8F3]/22 pt-5 lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:border-l lg:border-[#FAF8F3]/22 lg:pl-8 lg:pt-0"
            style={{ animationDelay: "420ms" }}
          >
            <p className="t-body max-w-[40ch] text-[#F4F0E8]/88">
              {menuHeroCopy.supporting}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
