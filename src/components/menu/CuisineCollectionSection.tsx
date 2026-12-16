import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CurtainImage,
  LUXURY_EASE,
  LuxuryReveal,
  LuxuryStagger,
  LuxuryStaggerItem,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { cuisineCollectionItems, cuisineSectionCopy } from "@/lib/menu-data";
import { getMenuAssetLabel, resolveMenuAssetKind } from "@/lib/menu-discovery";
import { menuFoodMedia } from "@/lib/menu-media";
import { buildResponsiveImageProps } from "@/lib/responsive-image";
import { useClientReducedMotion } from "@/lib/use-hydrated";

const CUISINE_REGIONAL_NOTES: Record<string, string> = {
  "indian-classics": "Slow-simmered gravies, hand-ground spice blends & clay-oven breads",
  european: "Wood-fired flatbreads, artisanal pastas & seasonal herb emulsions",
  oriental: "High-flame wok choreography, hand-pleated dim sum & fragrant broths",
  american: "Char-grilled wraps, golden starters & lively evening comfort plates",
  mediterranean: "Warm pita, crisp herb falafel, tahini & generous mezze tables",
  "molecular-gastronomy": "Layered textures, sculptural vessels & contemporary plating craft",
  "modern-indian": "Regional Indian flavours reimagined with refined modern balance",
  "chaat-bazaar": "Crisp pani puri, hand-assembled street chaats & house chutneys",
  "jain-satvik": "Dedicated pure kitchens arranged cleanly for Jain & Satvik traditions",
  "desserts-and-more": "Handcrafted mithai, saffron classics & sculptural plated patisserie",
};

const MODAL_FOCUSABLE = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

/**
 * THE CUISINE COLLECTION — Light-Ivory Editorial Culinary Grid.
 * Honest pure-vegetarian positioning & accessible focus-trapped tasting modal.
 */
export function CuisineCollectionSection({
  onSwitchToThemes,
}: {
  onSwitchToThemes?: (() => void) | undefined;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const reducedMotion = useClientReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const selectedIndex = selectedId
    ? cuisineCollectionItems.findIndex((item) => item.id === selectedId)
    : -1;
  const selectedCuisine = selectedIndex >= 0 ? cuisineCollectionItems[selectedIndex]! : null;
  const selectedAsset = selectedCuisine ? menuFoodMedia[selectedCuisine.imageKey] : null;
  const selectedKind = selectedAsset
    ? resolveMenuAssetKind(selectedAsset.src, "cuisine")
    : "culinary-photograph";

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

    returnFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const inertTargets: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("header, footer").forEach((el) => {
      if (!el.inert) {
        el.inert = true;
        inertTargets.push(el);
      }
    });

    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepModal(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepModal(-1);
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(MODAL_FOCUSABLE),
        ).filter((el) => el.offsetParent !== null);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      inertTargets.forEach((el) => {
        el.inert = false;
      });
      window.removeEventListener("keydown", onKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [selectedId, closeModal, stepModal]);

  return (
    <section
      id="cuisine-collection"
      data-header-theme="light"
      data-testid="cuisine-tasting-folio"
      data-active-cuisine={selectedCuisine?.id ?? cuisineCollectionItems[0]!.id}
      className="bg-ivory py-12 text-ink md:py-24 lg:py-28"
    >
      <div className="editorial-grid">
        {/* Section Header */}
        <LuxuryReveal className="grid items-end gap-4 border-b border-ink/10 pb-6 lg:grid-cols-12 lg:gap-10 lg:pb-12">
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
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="t-body text-ink/72">{cuisineSectionCopy.supporting}</p>
          </div>
        </LuxuryReveal>

        {/* Mobile & Tablet (< lg): Calm 2-Column Editorial Cuisine Folio Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3.5 lg:hidden">
          {cuisineCollectionItems.map((cuisine) => {
            const asset = menuFoodMedia[cuisine.imageKey];
            const assetKind = resolveMenuAssetKind(asset.src, "cuisine");
            const assetBadge = getMenuAssetLabel(assetKind);
            return (
              <button
                key={cuisine.id}
                type="button"
                onClick={() => setSelectedId(cuisine.id)}
                data-cuisine-id={cuisine.id}
                className="group block w-full cursor-pointer border border-ink/12 bg-linen/45 text-left transition-colors active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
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
                  <span className="t-num absolute left-2 top-2 bg-ink/85 px-1.5 py-0.5 text-[9.5px] text-gold">
                    {cuisine.number}
                  </span>
                </div>

                <div className="p-2.5">
                  <p className="text-[9.5px] uppercase tracking-[0.12em] text-ink/50">
                    {assetBadge}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <h3 className="font-display truncate text-[1.02rem] leading-tight text-ink">
                      {cuisine.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="flex size-6 shrink-0 items-center justify-center border border-ink/15 text-ink/65"
                    >
                      <Plus className="size-3" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Desktop (>= lg): 10 Culinary Direction Editorial Plates */}
        <LuxuryStagger className="mt-12 hidden grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
          {cuisineCollectionItems.map((cuisine, idx) => {
            const asset = menuFoodMedia[cuisine.imageKey];
            const assetKind = resolveMenuAssetKind(asset.src, "cuisine");
            const assetLabel = getMenuAssetLabel(assetKind);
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
                    <span className="truncate text-ink/55">{assetLabel}</span>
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

        {/* Closing Culinary Standard Band + Cross-Collection Switch */}
        <LuxuryReveal
          delay={0.08}
          className="mt-10 grid items-center gap-4 border-t border-ink/10 pt-7 lg:mt-16 lg:grid-cols-12 lg:gap-10 lg:pt-10"
        >
          <div className="lg:col-span-4">
            <p className="eyebrow text-antique-gold">{cuisineSectionCopy.closingLabel}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.64] text-ink/74 md:text-[15.5px]">
              {cuisineSectionCopy.closingBody}
            </p>
          </div>
          {onSwitchToThemes ? (
            <div className="lg:col-span-3 lg:text-right">
              <button
                type="button"
                onClick={onSwitchToThemes}
                className="t-button inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ink/22 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-antique-gold hover:bg-ink hover:text-ivory"
              >
                <span>Explore 11 thematic worlds</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </LuxuryReveal>
      </div>

      {/* Cuisine Detail Popup Modal */}
      <AnimatePresence>
        {selectedCuisine && selectedAsset ? (
          <motion.div
            key="cuisine-modal-backdrop"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cuisine-modal-title"
            data-testid="cuisine-detail-modal"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.24 }}
            onClick={closeModal}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-ink/86 p-4 backdrop-blur-sm sm:p-6 md:p-10"
          >
            <motion.div
              key={selectedCuisine.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.34, ease: LUXURY_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto border border-ink/15 bg-ivory text-ink shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-ink/10 bg-ivory/95 px-5 py-3.5 backdrop-blur-sm md:px-8">
                <p className="eyebrow truncate text-antique-gold">
                  DIRECTION {selectedCuisine.number} · {getMenuAssetLabel(selectedKind)}
                </p>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Close cuisine details"
                  className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 md:p-8">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                  <img
                    {...buildResponsiveImageProps(selectedAsset.src, "feature", { eager: true })}
                    alt={selectedAsset.alt}
                    referrerPolicy="no-referrer"
                    className={`editorial-photo h-full w-full object-cover ${selectedAsset.objectPosition ?? "object-center"}`}
                  />
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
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
                      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-ink/10 pt-4">
                  <button
                    type="button"
                    onClick={() => stepModal(-1)}
                    className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 px-1 text-xs font-medium uppercase tracking-[0.14em] text-ink/75 transition-colors hover:text-antique-gold"
                  >
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <span className="t-num text-xs text-ink/50">
                    {selectedCuisine.number} /{" "}
                    {String(cuisineCollectionItems.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepModal(1)}
                    className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 px-1 text-xs font-medium uppercase tracking-[0.14em] text-ink/75 transition-colors hover:text-antique-gold"
                  >
                    <span>Next</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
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
