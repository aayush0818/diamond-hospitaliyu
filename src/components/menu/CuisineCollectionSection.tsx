import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { Heading } from "@/components/internal";
import { cuisineCollectionItems, cuisineSectionCopy, type CuisineCategory } from "@/lib/menu-data";
import { menuMedia } from "@/lib/menu-media";

const desktopLayoutByIndex: readonly {
  spanClass: string;
  heightClass: string;
  rowGroup: number;
}[] = [
  // Row 1: 7 + 5
  { spanClass: "lg:col-span-7", heightClass: "sm:h-[360px] lg:h-[470px]", rowGroup: 1 },
  { spanClass: "lg:col-span-5", heightClass: "sm:h-[360px] lg:h-[470px]", rowGroup: 1 },
  // Row 2: 4 + 4 + 4
  { spanClass: "lg:col-span-4", heightClass: "sm:h-[340px] lg:h-[360px]", rowGroup: 2 },
  { spanClass: "lg:col-span-4", heightClass: "sm:h-[340px] lg:h-[360px]", rowGroup: 2 },
  { spanClass: "lg:col-span-4", heightClass: "sm:h-[340px] lg:h-[360px]", rowGroup: 2 },
  // Row 3: 5 + 7
  { spanClass: "lg:col-span-5", heightClass: "sm:h-[360px] lg:h-[460px]", rowGroup: 3 },
  { spanClass: "lg:col-span-7", heightClass: "sm:h-[360px] lg:h-[460px]", rowGroup: 3 },
  // Row 4: 4 + 4 + 4
  { spanClass: "lg:col-span-4", heightClass: "sm:h-[320px] lg:h-[330px]", rowGroup: 4 },
  { spanClass: "lg:col-span-4", heightClass: "sm:h-[320px] lg:h-[330px]", rowGroup: 4 },
  { spanClass: "lg:col-span-4", heightClass: "sm:h-[320px] lg:h-[330px]", rowGroup: 4 },
];

function CuisineDesktopTile({
  item,
  spanClass,
  heightClass,
  rowGroup,
}: {
  item: CuisineCategory;
  spanClass: string;
  heightClass: string;
  rowGroup: number;
}) {
  const media = menuMedia[item.imageKey];

  return (
    <article
      data-cuisine-tile=""
      data-row-group={rowGroup}
      className={`group relative overflow-hidden bg-[#161915] ${spanClass} ${heightClass}`}
    >
      {/* Full-bleed food photograph with restrained 600ms scale on hover */}
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.035] ${media.objectPosition ?? "object-center"}`}
      />

      {/* Measured top + bottom scrims keeping food luminous and corner metadata legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-[#161915]/60 via-[#161915]/22 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161915]/94 via-[#161915]/48 to-[#161915]/10 transition-opacity duration-500"
      />

      {/* Attached image-led editorial content */}
      <div className="relative z-10 flex h-full flex-col justify-between p-6 lg:p-7">
        <div className="flex items-center justify-between">
          <span className="t-num text-[#C1984C] drop-shadow-[0_1px_4px_rgba(22,25,21,0.7)]">
            {item.number}
          </span>
          <ArrowRight
            aria-hidden="true"
            className="size-4 text-[#D9C8AC]/70 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#C1984C]"
          />
        </div>

        <div className="transition-transform duration-[500ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1.5">
          <h3 className="t-h3 text-[#FAF8F3]">{item.title}</h3>
          <span
            aria-hidden="true"
            className="mt-2.5 block h-px w-full origin-left scale-x-[0.18] bg-[#C1984C]/85 transition-transform duration-[500ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100"
          />
          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#F4F0E8]/86">
            {item.description}
          </p>
        </div>
      </div>
    </article>
  );
}

export function CuisineCollectionSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapMod, stMod]) => {
      if (cancelled) return;
      const gsap = gsapMod.gsap;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        [1, 2, 3, 4].forEach((row) => {
          const tiles = el.querySelectorAll<HTMLElement>(
            `[data-cuisine-tile][data-row-group="${row}"]`,
          );
          if (!tiles.length) return;
          gsap.fromTo(
            tiles,
            {
              clipPath: "inset(12% 0% 0% 0%)",
              opacity: 0,
              y: 22,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.075,
              ease: "power3.out",
              clearProps: "clipPath,transform",
              scrollTrigger: {
                trigger: tiles[0],
                start: "top 86%",
                once: true,
              },
            },
          );
        });
      }, el);

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cuisine-collection"
      data-header-theme="dark"
      className="bg-[#252A23] py-20 text-[#F4F0E8] md:py-28 lg:py-32"
    >
      <div className="editorial-grid">
        {/* Composed first row: heading left, supporting copy aligned right */}
        <div className="grid items-end gap-8 border-b border-[#F4F0E8]/15 pb-10 md:pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#C1984C]">{cuisineSectionCopy.eyebrow}</p>
            <Heading
              className="mt-4 text-[#FAF8F3]"
              lines={["Ten ways into", <>the <em>Diamond kitchen.</em></>]}
              mobile={["Ten ways into", <>the <em>Diamond</em></>, <><em>kitchen.</em></>]}
            />
          </div>

          <div data-reveal="" className="lg:col-span-4 lg:col-start-9">
            <p className="t-body text-[#F4F0E8]/82">{cuisineSectionCopy.supporting}</p>
            <p className="mt-4 border-t border-[#C1984C]/40 pt-3.5 text-sm font-medium text-[#C1984C]">
              {cuisineSectionCopy.subline}
            </p>
          </div>
        </div>

        {/* DESKTOP (12-col 4-row asymmetric) & TABLET (2-col) */}
        <div className="mt-10 hidden gap-5 sm:grid sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          {cuisineCollectionItems.map((item, idx) => {
            const layout = desktopLayoutByIndex[idx] ?? {
              spanClass: "lg:col-span-4",
              heightClass: "sm:h-[340px] lg:h-[340px]",
              rowGroup: 4,
            };
            return (
              <CuisineDesktopTile
                key={item.id}
                item={item}
                spanClass={layout.spanClass}
                heightClass={layout.heightClass}
                rowGroup={layout.rowGroup}
              />
            );
          })}
        </div>

        {/* MOBILE (< 640px): Single-column horizontal editorial list (38% photo / 62% text) */}
        <div className="mt-8 divide-y divide-[#F4F0E8]/15 border-y border-[#F4F0E8]/15 sm:hidden">
          {cuisineCollectionItems.map((item) => {
            const media = menuMedia[item.imageKey];
            return (
              <article key={item.id} className="flex items-start gap-4 py-5">
                <div className="relative aspect-[4/4.6] w-[38%] shrink-0 overflow-hidden bg-[#161915]">
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className="t-num shrink-0 text-[#C1984C]">{item.number}</span>
                    <h3 className="font-display text-[22px] leading-tight text-[#FAF8F3]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4F0E8]/80">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing statement beneath the grid */}
        <div
          data-reveal=""
          className="mt-14 grid gap-6 border-t border-[#F4F0E8]/15 pt-10 lg:mt-16 lg:grid-cols-12 lg:items-baseline"
        >
          <p className="eyebrow text-[#C1984C] lg:col-span-4">{cuisineSectionCopy.closingLabel}</p>
          <p className="t-body text-[#D9C8AC] lg:col-span-7 lg:col-start-6">
            {cuisineSectionCopy.closingBody}
          </p>
        </div>
      </div>
    </section>
  );
}
