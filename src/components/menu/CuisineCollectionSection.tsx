import { cuisineCollectionItems, cuisineSectionCopy } from "@/lib/menu-data";
import { menuFoodMedia } from "@/lib/menu-media";

export function CuisineCollectionSection() {
  const primaryGridItems = cuisineCollectionItems.slice(0, 9);
  const finaleItem = cuisineCollectionItems[9]!;
  const finaleAsset = menuFoodMedia[finaleItem.imageKey];

  return (
    <section
      id="cuisine-collection"
      data-header-theme="dark"
      className="bg-[#1E221D] py-24 text-[#F4F0E8] md:py-32"
    >
      <div className="editorial-grid">
        {/* Section header */}
        <div className="grid items-end gap-8 border-b border-[#F4F0E8]/14 pb-12 lg:grid-cols-12 lg:gap-10 lg:pb-16">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#C1984C]">{cuisineSectionCopy.eyebrow}</p>
            <h2 className="menu-section-title mt-4 text-[#FAF8F3]">
              {cuisineSectionCopy.headline}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="t-body text-[#F4F0E8]/78">{cuisineSectionCopy.supporting}</p>
          </div>
        </div>

        {/* 3-column editorial grid for categories 01–09 (strictly food photography) */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
          {primaryGridItems.map((cuisine) => {
            const asset = menuFoodMedia[cuisine.imageKey];
            return (
              <article
                key={cuisine.id}
                data-cuisine-id={cuisine.id}
                className="group flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border border-[#F4F0E8]/10 bg-[#151814]">
                  <img
                    src={asset.src}
                    alt={asset.alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${asset.objectPosition ?? "object-center"}`}
                  />
                </div>

                <div className="mt-5 flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="eyebrow text-[#C1984C]">{cuisine.number}</span>
                    <span aria-hidden="true" className="h-px flex-1 bg-[#F4F0E8]/14" />
                  </div>
                  <h3 className="menu-cuisine-title mt-3 text-[#FAF8F3]">
                    {cuisine.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#F4F0E8]/72">
                    {cuisine.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Category 10: Desserts and more — balanced full-width editorial finale row */}
        <article
          data-cuisine-id={finaleItem.id}
          className="group mt-14 grid items-center gap-8 border-t border-[#F4F0E8]/16 pt-12 lg:mt-16 lg:grid-cols-12 lg:gap-10 lg:pt-14"
        >
          <div className="aspect-[16/10] w-full overflow-hidden border border-[#F4F0E8]/10 bg-[#151814] lg:col-span-5">
            <img
              src={finaleAsset.src}
              alt={finaleAsset.alt}
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${finaleAsset.objectPosition ?? "object-center"}`}
            />
          </div>

          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="eyebrow text-[#C1984C]">{finaleItem.number}</span>
              <span aria-hidden="true" className="h-px w-14 bg-[#F4F0E8]/20" />
            </div>
            <h3 className="menu-cuisine-title mt-3.5 text-[#FAF8F3]">
              {finaleItem.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#F4F0E8]/75">
              {finaleItem.description}
            </p>
          </div>

          <div className="border-t border-[#F4F0E8]/14 pt-6 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="eyebrow text-[#C1984C]">{cuisineSectionCopy.closingLabel}</p>
            <p className="mt-3 text-[14px] leading-[1.68] text-[#F4F0E8]/68">
              {cuisineSectionCopy.closingBody}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
