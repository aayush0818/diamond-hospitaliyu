import { HeroLines } from "@/components/internal";
import { menuHeroCopy } from "@/lib/menu-data";
import { menuMedia } from "@/lib/menu-media";

export function MenuHero() {
  const heroAsset = menuMedia.hero;

  return (
    <section
      data-header-theme="dark"
      className="relative flex min-h-[75svh] items-end overflow-hidden bg-[#161915] pb-10 pt-32 text-[#F4F0E8] md:min-h-[84svh] md:pb-12 md:pt-40"
    >
      {/* Full-bleed culinary photograph rendered immediately with restrained 1.04 -> 1 scale settle */}
      <img
        src={heroAsset.src}
        alt={heroAsset.alt}
        referrerPolicy="no-referrer"
        fetchPriority="high"
        className={`menu-hero-scale absolute inset-0 h-full w-full object-cover ${heroAsset.objectPosition ?? "object-center"}`}
      />

      {/* Subtle directional gradient from bottom and sides, keeping central dishes luminous */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161915]/90 via-[#161915]/22 to-[#161915]/52"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#161915]/55 via-transparent to-[#161915]/48"
      />

      <div className="editorial-grid relative z-10 w-full">
        {/* Desktop: 7 cols lower-left headline, 3 cols lower-right supporting copy; Mobile: single stacked column */}
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <p className="eyebrow ih-fade text-[#C1984C]" style={{ animationDelay: "90ms" }}>
              {menuHeroCopy.eyebrow}
            </p>
            <h1 className="display-xl mt-4 max-w-[13ch] text-[#FAF8F3]">
              <HeroLines
                lines={[<>Come to <em>the table.</em></>]}
                mobile={["Come to", <><em>the table.</em></>]}
                start={200}
              />
            </h1>
          </div>

          <div
            className="ih-fade lg:col-span-3 lg:col-start-10 lg:pb-1"
            style={{ animationDelay: "460ms" }}
          >
            <p className="t-body border-t border-[#C1984C]/45 pt-4 text-[#F4F0E8]/90">
              {menuHeroCopy.supporting}
            </p>
          </div>
        </div>

        {/* Bottom scroll indicator: thin vertical line + EXPLORE THE MENU */}
        <div
          className="ih-fade mt-10 flex justify-start md:mt-12 lg:justify-center"
          style={{ animationDelay: "660ms" }}
        >
          <a
            href="#thematic-menus"
            className="group inline-flex flex-col items-start gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D9C8AC] transition-colors duration-200 hover:text-[#FAF8F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1984C] lg:items-center"
          >
            <span
              aria-hidden="true"
              className="block h-6 w-px bg-[#C1984C]/80 transition-transform duration-300 origin-top group-hover:scale-y-125"
            />
            <span>{menuHeroCopy.scrollLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
