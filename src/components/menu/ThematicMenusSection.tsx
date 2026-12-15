import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import {
  LUXURY_EASE,
  LuxuryReveal,
  LuxuryStagger,
  LuxuryStaggerItem,
} from "@/components/framer-motion-primitives";
import {
  getAdjacentThemeIds,
  thematicMenuItems,
  thematicSectionCopy,
  type ThematicMenu,
} from "@/lib/menu-data";
import { menuEventMedia, menuFoodMedia, type MenuMediaAsset } from "@/lib/menu-media";
import { buildResponsiveImageProps } from "@/lib/responsive-image";

function getThemeVisualAsset(theme: ThematicMenu): {
  asset: MenuMediaAsset;
  kind: "editorial-illustration" | "event-setting" | "culinary-table";
} {
  if (theme.eventImageKey) {
    const asset = menuEventMedia[theme.eventImageKey];
    return {
      asset,
      kind: asset.src.startsWith("/assets/aistudio/") ? "editorial-illustration" : "event-setting",
    };
  }
  if (theme.culinaryNoteImageKey) {
    return {
      asset: menuFoodMedia[theme.culinaryNoteImageKey],
      kind: "culinary-table",
    };
  }
  return {
    asset: menuEventMedia.hero,
    kind: "event-setting",
  };
}

/**
 * Thematic Experiences — Clean, visual-first gallery grid with minimal text.
 * Tapping any theme card opens an airy monograph popup modal with full theme details,
 * signature elements, atmosphere, ideal occasions, and inquiry CTA.
 */
export function ThematicMenusSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedTheme = selectedId
    ? (thematicMenuItems.find((item) => item.id === selectedId) ?? null)
    : null;
  const adjacent = selectedTheme ? getAdjacentThemeIds(selectedTheme.id) : null;
  const selectedVisual = selectedTheme ? getThemeVisualAsset(selectedTheme) : null;

  const closeModal = useCallback(() => setSelectedId(null), []);

  useEffect(() => {
    if (!selectedId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      } else if (event.key === "ArrowRight" && adjacent) {
        setSelectedId(adjacent.nextId);
      } else if (event.key === "ArrowLeft" && adjacent) {
        setSelectedId(adjacent.prevId);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedId, adjacent, closeModal]);

  return (
    <section
      id="thematic-experiences"
      data-header-theme="light"
      data-active-theme={selectedTheme?.id ?? thematicMenuItems[0]!.id}
      className="bg-ivory py-20 text-ink md:py-28"
    >
      <div className="editorial-grid">
        {/* Clean Minimal Header */}
        <LuxuryReveal className="flex flex-col justify-between gap-6 border-b border-ink/12 pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold" />
              <p className="eyebrow text-antique-gold">{thematicSectionCopy.eyebrow}</p>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-normal not-italic leading-[1.04] tracking-[-0.022em] text-ink">
              {thematicSectionCopy.headline}
            </h2>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink/55">
            Tap any experience for details
          </p>
        </LuxuryReveal>

        {/* Clean 11-Theme Visual Gallery Grid — artwork + number + title only */}
        <LuxuryStagger className="mt-10 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-11">
          {thematicMenuItems.map((theme) => {
            const { asset } = getThemeVisualAsset(theme);
            return (
              <LuxuryStaggerItem key={theme.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(theme.id)}
                  data-theme-card={theme.id}
                  className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink">
                    <img
                      {...buildResponsiveImageProps(asset.src, "card")}
                      alt={asset.alt}
                      loading="lazy"
                      decoding="async"
                      className={`editorial-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] ${asset.objectPosition ?? "object-center"}`}
                    />
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-4 border-t border-ink/12 pt-3">
                    <div className="flex min-w-0 items-baseline gap-3">
                      <span className="t-num shrink-0 text-[11px] font-medium text-antique-gold">
                        {theme.number}
                      </span>
                      <h3 className="truncate font-display text-[1.4rem] font-normal not-italic leading-tight text-ink transition-colors duration-300 group-hover:text-antique-gold">
                        {theme.title}
                      </h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex size-7 shrink-0 items-center justify-center border border-ink/15 text-ink/55 transition-colors duration-300 group-hover:border-antique-gold group-hover:bg-ink group-hover:text-ivory"
                    >
                      <Plus className="size-3.5" />
                    </span>
                  </div>
                </button>
              </LuxuryStaggerItem>
            );
          })}
        </LuxuryStagger>
      </div>

      {/* Thematic Detail Popup Modal */}
      <AnimatePresence>
        {selectedTheme && selectedVisual ? (
          <motion.div
            key="thematic-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="thematic-modal-title"
            data-testid="thematic-detail-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeModal}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm sm:p-6 md:p-10"
          >
            <motion.div
              key={selectedTheme.id}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.36, ease: LUXURY_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto border border-ink/15 bg-ivory text-ink shadow-2xl"
            >
              {/* Top Close Bar */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/10 bg-ivory/95 px-6 py-4 backdrop-blur-sm md:px-8">
                <p className="eyebrow text-antique-gold">
                  Theme {selectedTheme.number} · {selectedTheme.descriptor}
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close theme details"
                  className="inline-flex size-9 cursor-pointer items-center justify-center border border-ink/18 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                >
                  <X className="size-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink">
                  <img
                    {...buildResponsiveImageProps(selectedVisual.asset.src, "feature", {
                      eager: true,
                    })}
                    alt={selectedVisual.asset.alt}
                    className={`editorial-photo h-full w-full object-cover ${selectedVisual.asset.objectPosition ?? "object-center"}`}
                  />
                </div>

                <div className="mt-7 grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <h3
                      id="thematic-modal-title"
                      className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-normal not-italic leading-[1.06] text-ink"
                    >
                      {selectedTheme.title}
                    </h3>
                    <p className="t-body mt-4 text-ink/78">{selectedTheme.description}</p>

                    <div className="mt-6 border-t border-ink/12 pt-5">
                      <p className="eyebrow text-antique-gold">Signature Details</p>
                      <ul className="mt-3 space-y-2.5">
                        {selectedTheme.tableNotes.map((note) => (
                          <li
                            key={note}
                            className="flex items-start gap-3 text-sm leading-relaxed text-ink/84"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-px w-3 shrink-0 bg-antique-gold"
                            />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-6 border-t border-ink/12 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                    <div className="space-y-5">
                      <div>
                        <p className="eyebrow text-ink/55">Atmosphere</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink/82">
                          {selectedTheme.atmosphere}
                        </p>
                      </div>
                      <div className="border-t border-ink/10 pt-4">
                        <p className="eyebrow text-ink/55">Well Suited To</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
                          {selectedTheme.idealFor}
                        </p>
                      </div>
                    </div>

                    <Link
                      to="/contact"
                      search={{ event: undefined, occasion: selectedTheme.title }}
                      onClick={closeModal}
                      className="t-button inline-flex min-h-[46px] w-full items-center justify-between gap-2.5 bg-ink px-5 py-3 uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-antique-gold hover:text-ink"
                    >
                      <span>Inquire about this theme</span>
                      <ArrowUpRight className="size-4 shrink-0" />
                    </Link>
                  </div>
                </div>

                {/* Prev / Next Navigation Footer */}
                {adjacent ? (
                  <div className="mt-8 flex items-center justify-between border-t border-ink/12 pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedId(adjacent.prevId)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink/75 transition-colors hover:text-antique-gold"
                    >
                      <ArrowLeft className="size-3.5" />
                      <span>Previous</span>
                    </button>
                    <span className="t-num text-xs text-ink/50">
                      {selectedTheme.number} / {String(thematicMenuItems.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedId(adjacent.nextId)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink/75 transition-colors hover:text-antique-gold"
                    >
                      <span>Next</span>
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
