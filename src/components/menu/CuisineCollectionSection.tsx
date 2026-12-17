import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import {
  CurtainImage,
  LUXURY_EASE,
  LuxuryReveal,
  LuxuryStagger,
  LuxuryStaggerItem,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { MobileParallaxMasonry } from "@/components/mobile-scroll-choreography";
import { cuisineCollectionItems, cuisineSectionCopy } from "@/lib/menu-data";
import { menuFoodMedia } from "@/lib/menu-media";
import { buildResponsiveImageProps } from "@/lib/responsive-image";

const CUISINE_REGIONAL_NOTES: Record<string, string> = {
  "indian-classics": "Slow-simmered gravies, hand-ground spice blends & clay-oven breads",
  european: "Wood-fired flatbreads, artisanal pastas & seasonal herb emulsions",
  oriental: "High-flame wok choreography, hand-pleated dim sum & fragrant broths",
  american: "Char-grilled wraps, golden starters & lively evening comfort plates",
  mediterranean: "Warm pita, crisp herb falafel, tahini & generous mezze tables",
  "molecular-gastronomy": "Layered textures, sculptural vessels & contemporary plating craft",
  "modern-indian": "Regional Indian flavours reimagined with refined modern balance",
  "chaat-bazaar": "Crisp pani puri, hand-assembled street chaats & house chutneys",
  "jain-satvik": "Dedicated pure kitchens observing strict Jain & Satvik traditions",
  "desserts-and-more": "Handcrafted mithai, saffron classics & sculptural plated patisserie",
};

/**
 * 02 / THE CUISINE COLLECTION — Clean Light-Ivory Editorial Culinary Grid.
 * Desktop: 10 culinary directions in a 3-column museum grid.
 * Mobile (< lg): fluid touch-first swipe deck with tap-to-open tasting modal.
 */
export function CuisineCollectionSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedIndex = selectedId
    ? cuisineCollectionItems.findIndex((item) => item.id === selectedId)
    : -1;
  const selectedCuisine = selectedIndex >= 0 ? cuisineCollectionItems[selectedIndex]! : null;
  const selectedAsset = selectedCuisine ? menuFoodMedia[selectedCuisine.imageKey] : null;

  const closeModal = useCallback(() => setSelectedId(null), []);

  const stepModal = useCallback(
    (delta: number) => {
      if (selectedIndex < 0) return;
      const next =
        (selectedIndex + delta + cuisineCollectionItems.length) % cuisineCollectionItems.length;
      setSelectedId(cuisineCollectionItems[next]!.id);
    },
    [selectedIndex],
  );

  useEffect(() => {
    if (!selectedId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
      else if (event.key === "ArrowRight") stepModal(1);
      else if (event.key === "ArrowLeft") stepModal(-1);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedId, closeModal, stepModal]);

  return (
    <section
      id="cuisine-collection"
      data-header-theme="light"
      data-testid="cuisine-tasting-folio"
      data-active-cuisine={selectedCuisine?.id ?? cuisineCollectionItems[0]!.id}
      className="border-t border-ink/10 bg-ivory py-14 text-ink md:py-28 lg:py-32"
    >
      <div className="editorial-grid">
        {/* Section Header */}
        <LuxuryReveal className="grid items-end gap-4 border-b border-ink/10 pb-7 lg:grid-cols-12 lg:gap-10 lg:pb-14">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold" />
              <p className="eyebrow text-antique-gold">{cuisineSectionCopy.eyebrow}</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              text={cuisineSectionCopy.headline}
              maxCharsPerLine={28}
              className="t-h2 mt-3.5 text-ink"
            />
          </div>
          <div className="hidden md:block lg:col-span-5 lg:col-start-8">
            <p className="t-body text-ink/72">{cuisineSectionCopy.supporting}</p>
          </div>
        </LuxuryReveal>

        {/* Mobile & Tablet (< lg): 2-Column Editorial Masonry with Opposing-Column Scroll Parallax */}
        <div className="mt-7 overflow-x-clip pb-4 lg:hidden">
          <MobileParallaxMasonry
            items={cuisineCollectionItems}
            getKey={(cuisine) => cuisine.id}
            renderCard={(cuisine) => {
              const asset = menuFoodMedia[cuisine.imageKey];
              return (
                <button
                  type="button"
                  onClick={() => setSelectedId(cuisine.id)}
                  data-cuisine-id={cuisine.id}
                  className="group block w-full cursor-pointer border border-ink/10 bg-linen/50 text-left transition-transform active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                    <img
                      {...buildResponsiveImageProps(asset.src, "card")}
                      alt={asset.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`editorial-photo h-full w-full object-cover ${asset.objectPosition ?? "object-center"}`}
                    />
                    <span className="t-num absolute left-2 top-2 bg-ink/80 px-1.5 py-0.5 text-[9.5px] text-gold">
                      {cuisine.number}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-2.5 py-2.5">
                    <h3 className="font-display truncate text-[1.08rem] leading-tight text-ink">
                      {cuisine.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="flex size-6 shrink-0 items-center justify-center border border-ink/15 text-ink/65"
                    >
                      <Plus className="size-3" />
                    </span>
                  </div>
                </button>
              );
            }}
          />
        </div>

        {/* Desktop (>= lg): 10 Culinary Direction Editorial Plates */}
        <LuxuryStagger className="mt-12 hidden grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
          {cuisineCollectionItems.map((cuisine, idx) => {
            const asset = menuFoodMedia[cuisine.imageKey];
            const regionalNote = CUISINE_REGIONAL_NOTES[cuisine.id];
            return (
              <LuxuryStaggerItem key={cuisine.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(cuisine.id)}
                  data-cuisine-id={cuisine.id}
                  className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold"
                >
                  <div className="mb-3 flex items-baseline justify-between gap-3 border-b border-ink/10 pb-2 text-[10.5px] uppercase tracking-[0.16em]">
                    <span className="t-num font-medium text-antique-gold">
                      DIRECTION {cuisine.number}
                    </span>
                    <span className="truncate text-ink/50">PURE VEGETARIAN</span>
                  </div>

                  <CurtainImage
                    src={asset.src}
                    alt={asset.alt}
                    delay={(idx % 3) * 0.05}
                    className="aspect-[16/10] w-full"
                    imgClassName={`transition-transform duration-700 ease-out group-hover:scale-[1.045] ${asset.objectPosition ?? "object-center"}`}
                  />

                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-ink/10 pt-3.5">
                    <div className="min-w-0">
                      <h3 className="t-h3 truncate text-ink transition-colors duration-300 group-hover:text-antique-gold">
                        {cuisine.title}
                      </h3>
                      {regionalNote ? (
                        <p className="mt-1 truncate text-[13px] text-ink/60">{regionalNote}</p>
                      ) : null}
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex size-8 shrink-0 items-center justify-center border border-ink/15 text-ink/60 transition-colors duration-300 group-hover:border-antique-gold group-hover:bg-ink group-hover:text-ivory"
                    >
                      <Plus className="size-3.5" />
                    </span>
                  </div>
                </button>
              </LuxuryStaggerItem>
            );
          })}
        </LuxuryStagger>

        {/* Closing Culinary Standard Band */}
        <LuxuryReveal
          delay={0.08}
          className="mt-10 grid items-center gap-3 border-t border-ink/10 pt-7 lg:mt-20 lg:grid-cols-12 lg:gap-10 lg:pt-10"
        >
          <div className="lg:col-span-5">
            <p className="eyebrow text-antique-gold">{cuisineSectionCopy.closingLabel}</p>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[14.5px] leading-[1.64] text-ink/74 md:text-[15.5px]">
              {cuisineSectionCopy.closingBody}
            </p>
          </div>
        </LuxuryReveal>
      </div>

      {/* Cuisine Detail Popup Modal */}
      <AnimatePresence>
        {selectedCuisine && selectedAsset ? (
          <motion.div
            key="cuisine-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cuisine-modal-title"
            data-testid="cuisine-detail-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={closeModal}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/82 p-4 backdrop-blur-sm sm:p-6 md:p-10"
          >
            <motion.div
              key={selectedCuisine.id}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.34, ease: LUXURY_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto border border-ink/15 bg-ivory text-ink shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/10 bg-ivory/95 px-6 py-4 backdrop-blur-sm md:px-8">
                <p className="eyebrow text-antique-gold">
                  DIRECTION {selectedCuisine.number} · THE CUISINE COLLECTION
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close cuisine details"
                  className="inline-flex size-9 cursor-pointer items-center justify-center border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="p-6 md:p-8">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                  <img
                    {...buildResponsiveImageProps(selectedAsset.src, "feature", { eager: true })}
                    alt={selectedAsset.alt}
                    referrerPolicy="no-referrer"
                    className={`editorial-photo h-full w-full object-cover ${selectedAsset.objectPosition ?? "object-center"}`}
                  />
                </div>

                <div className="mt-7 grid gap-6 md:grid-cols-12 md:items-end">
                  <div className="md:col-span-8">
                    <h3 id="cuisine-modal-title" className="t-h2 text-ink">
                      {selectedCuisine.title}
                    </h3>
                    {CUISINE_REGIONAL_NOTES[selectedCuisine.id] ? (
                      <p className="font-display !italic mt-2 text-lg text-antique-gold">
                        {CUISINE_REGIONAL_NOTES[selectedCuisine.id]}
                      </p>
                    ) : null}
                    <p className="t-body mt-4 text-ink/76">{selectedCuisine.description}</p>
                  </div>

                  <div className="md:col-span-4">
                    <Link
                      to="/contact"
                      search={{ event: undefined, occasion: selectedCuisine.title }}
                      onClick={closeModal}
                      className="t-button inline-flex min-h-[46px] w-full items-center justify-between gap-2.5 bg-ink px-5 py-3 uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-antique-gold hover:text-ink"
                    >
                      <span>Plan this menu</span>
                      <ArrowUpRight className="size-4 shrink-0" />
                    </Link>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-5">
                  <button
                    type="button"
                    onClick={() => stepModal(-1)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink/75 transition-colors hover:text-antique-gold"
                  >
                    <ArrowLeft className="size-3.5" />
                    <span>Previous</span>
                  </button>
                  <span className="t-num text-xs text-ink/50">
                    {selectedCuisine.number} / {String(cuisineCollectionItems.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepModal(1)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink/75 transition-colors hover:text-antique-gold"
                  >
                    <span>Next</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
