import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import {
  LUXURY_EASE,
  LuxuryReveal,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { getEditorialIndexState } from "@/lib/editorial-layouts";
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
 * 01 / THEMATIC EXPERIENCES — Interactive Dark Obsidian Split Showcase.
 * Switched layout: Left vertical numbered list of all 11 thematic worlds paired
 * with a sticky museum-scale right visual plate & 11-world filmstrip.
 * Tapping "View theme notes" or the visual plate opens the full detail modal.
 */
export function ThematicMenusSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalThemeId, setModalThemeId] = useState<string | null>(null);
  const [loadedIds, setLoadedIds] = useState<Record<string, boolean>>({});

  const indexState = getEditorialIndexState(activeIndex, thematicMenuItems.length);
  const activeTheme = thematicMenuItems[indexState.index] ?? thematicMenuItems[0]!;

  // Background-warm every thematic artwork asset immediately on mount so switching worlds is instant
  useEffect(() => {
    const preloaded: HTMLImageElement[] = [];
    thematicMenuItems.forEach((theme) => {
      const { asset } = getThemeVisualAsset(theme);
      const img = new Image();
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      img.onload = () => {
        setLoadedIds((prev) => (prev[theme.id] ? prev : { ...prev, [theme.id]: true }));
      };
      img.src = asset.src;
      if (img.complete && img.naturalWidth > 0) {
        setLoadedIds((prev) => (prev[theme.id] ? prev : { ...prev, [theme.id]: true }));
      }
      preloaded.push(img);
    });
    return () => {
      preloaded.forEach((img) => {
        img.onload = null;
      });
    };
  }, []);

  const selectedModalTheme = modalThemeId
    ? (thematicMenuItems.find((item) => item.id === modalThemeId) ?? null)
    : null;
  const adjacent = selectedModalTheme ? getAdjacentThemeIds(selectedModalTheme.id) : null;
  const selectedModalVisual = selectedModalTheme ? getThemeVisualAsset(selectedModalTheme) : null;

  const closeModal = useCallback(() => setModalThemeId(null), []);

  useEffect(() => {
    if (!modalThemeId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      } else if (event.key === "ArrowRight" && adjacent) {
        setModalThemeId(adjacent.nextId);
      } else if (event.key === "ArrowLeft" && adjacent) {
        setModalThemeId(adjacent.prevId);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalThemeId, adjacent, closeModal]);

  const handleRowKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((idx + 1) % thematicMenuItems.length);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((idx - 1 + thematicMenuItems.length) % thematicMenuItems.length);
    }
  };

  return (
    <section
      id="thematic-experiences"
      data-header-theme="dark"
      data-active-theme={activeTheme.id}
      className="overflow-x-clip border-t border-ivory/15 bg-ink py-14 text-ivory md:py-28 lg:py-32"
    >
      <div className="editorial-grid">
        {/* Section Header */}
        <LuxuryReveal className="grid items-end gap-4 border-b border-ivory/15 pb-7 lg:grid-cols-12 lg:gap-10 lg:pb-14">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <p className="eyebrow text-gold">{thematicSectionCopy.eyebrow}</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              text={thematicSectionCopy.headline}
              maxCharsPerLine={28}
              className="t-h2 mt-3.5 text-ivory"
            />
          </div>
          <div className="hidden md:block lg:col-span-5 lg:col-start-8">
            <p className="t-body text-ivory/78">{thematicSectionCopy.supporting}</p>
          </div>
        </LuxuryReveal>

        {/* DESKTOP (>= 1024px): Interactive Sticky Split Thematic Showcase */}
        <div className="mt-14 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT 6 COLS: Vertical Index of 11 Thematic Worlds */}
          <div
            role="tablist"
            aria-label="Thematic experiences"
            aria-orientation="vertical"
            className="border-t border-ivory/15 lg:col-span-6"
          >
            {thematicMenuItems.map((theme, idx) => {
              const isSelected = idx === indexState.index;
              return (
                <div
                  key={theme.id}
                  data-theme-card={theme.id}
                  className="relative border-b border-ivory/15"
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="thematic-active-hairline"
                      transition={{ duration: 0.38, ease: LUXURY_EASE }}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-[-1px] h-[1.5px] bg-gold"
                    />
                  ) : null}

                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleRowKeyDown(e, idx)}
                    className="group block w-full cursor-pointer py-4 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <div className="flex items-baseline justify-between gap-6">
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`t-num text-xs transition-colors duration-300 ${
                            isSelected ? "text-gold" : "text-ivory/35 group-hover:text-gold/75"
                          }`}
                        >
                          {theme.number}
                        </span>
                        <span
                          className={`font-display text-[clamp(1.6rem,2.3vw,2.3rem)] font-normal not-italic leading-[1.08] tracking-[-0.02em] transition-all duration-300 ${
                            isSelected
                              ? "translate-x-1.5 text-ivory"
                              : "text-ivory/52 group-hover:translate-x-1 group-hover:text-ivory/88"
                          }`}
                        >
                          {theme.title}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`h-px shrink-0 transition-all duration-300 ${
                          isSelected
                            ? "w-10 bg-gold"
                            : "w-3 bg-ivory/18 group-hover:w-6 group-hover:bg-gold/60"
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isSelected ? (
                      <motion.div
                        key={`theme-desc-${theme.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.34, ease: LUXURY_EASE }}
                        className="overflow-hidden pb-5 pl-10 pr-6"
                      >
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold/85">
                          {theme.descriptor}
                        </p>
                        <p className="mt-2 text-[14.5px] leading-[1.66] text-ivory/74">
                          {theme.description}
                        </p>
                        <button
                          type="button"
                          onClick={() => setModalThemeId(theme.id)}
                          className="group/btn mt-3.5 inline-flex cursor-pointer items-center gap-2 border-b border-gold/55 pb-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-gold transition-colors hover:border-ivory hover:text-ivory"
                        >
                          <span>View theme notes</span>
                          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                        </button>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* RIGHT 6 COLS: Sticky Framed Thematic Showcase Plate + 11-World Contact Strip */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="flex items-baseline justify-between border-b border-ivory/15 pb-3 text-[11px] uppercase tracking-[0.16em]">
              <span className="t-num text-gold">
                WORLD {activeTheme.number} · {activeTheme.title}
              </span>
              <span className="text-ivory/48">{indexState.counterLabel}</span>
            </div>

            <button
              type="button"
              onClick={() => setModalThemeId(activeTheme.id)}
              aria-label={`Open full tasting dossier for ${activeTheme.title}`}
              className="group relative mt-4 block aspect-[16/11] max-h-[60vh] w-full cursor-pointer overflow-hidden bg-[#1a1d19] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {/* All 11 thematic visual layers stay mounted for zero-flash, instant GPU crossfading */}
              {thematicMenuItems.map((theme, idx) => {
                const { asset } = getThemeVisualAsset(theme);
                const isSelected = idx === indexState.index;
                const isReady = Boolean(loadedIds[theme.id]);

                return (
                  <motion.div
                    key={theme.id}
                    aria-hidden={!isSelected}
                    initial={false}
                    animate={{
                      opacity: isSelected ? 1 : 0,
                      scale: isSelected ? 1 : 1.035,
                    }}
                    transition={{
                      opacity: { duration: 0.48, ease: LUXURY_EASE },
                      scale: { duration: 0.72, ease: LUXURY_EASE },
                    }}
                    style={{ zIndex: isSelected ? 2 : 1 }}
                    className="pointer-events-none absolute inset-0 will-change-[opacity,transform]"
                  >
                    <img
                      {...buildResponsiveImageProps(asset.src, "card", {
                        eager: true,
                        fetchPriority: idx === 0 ? "high" : "auto",
                      })}
                      alt={isSelected ? asset.alt : ""}
                      referrerPolicy="no-referrer"
                      onLoad={() =>
                        setLoadedIds((prev) =>
                          prev[theme.id] ? prev : { ...prev, [theme.id]: true },
                        )
                      }
                      className={`editorial-photo h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.03] ${
                        isReady ? "opacity-100" : "opacity-0"
                      } ${asset.objectPosition ?? "object-center"}`}
                    />
                  </motion.div>
                );
              })}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-40 bg-gradient-to-t from-ink/90 via-ink/38 to-transparent"
              />

              <div className="pointer-events-none absolute inset-x-6 bottom-5 z-10 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-gold">
                    WORLD {activeTheme.number} · {activeTheme.descriptor}
                  </p>
                  <p className="mt-1 font-display text-2xl not-italic text-ivory">
                    {activeTheme.title}
                  </p>
                  <p className="font-display !italic mt-0.5 text-base text-ivory/78">
                    {activeTheme.atmosphere}
                  </p>
                </div>
                <span className="flex size-10 shrink-0 items-center justify-center border border-gold/60 bg-ink/70 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                  <Plus className="size-4" />
                </span>
              </div>
            </button>

            {/* 11-World Archival Contact Strip */}
            <div className="mt-3 grid grid-cols-11 gap-1.5">
              {thematicMenuItems.map((theme, idx) => {
                const { asset } = getThemeVisualAsset(theme);
                const isSelected = idx === indexState.index;
                return (
                  <button
                    key={`theme-thumb-${theme.id}`}
                    type="button"
                    aria-label={`Preview ${theme.title}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative aspect-square cursor-pointer overflow-hidden bg-[#1a1d19] transition-all duration-300 ${
                      isSelected
                        ? "opacity-100 ring-1 ring-gold ring-offset-2 ring-offset-ink"
                        : "opacity-45 hover:opacity-85"
                    }`}
                  >
                    <img
                      {...buildResponsiveImageProps(asset.src, "thumb", { eager: true })}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="editorial-photo h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET (< 1024px): Sticky Top Cinema Stage + Interactive Hairline World Index */}
        <div className="mt-6 lg:hidden">
          <div className="sticky top-[68px] z-20 -mx-4 bg-ink/96 px-4 pb-3 pt-2 backdrop-blur-sm sm:-mx-6 sm:px-6">
            <div className="mb-2 flex items-baseline justify-between text-[10px] uppercase tracking-[0.16em]">
              <span className="t-num text-gold">
                WORLD {activeTheme.number} · {activeTheme.title}
              </span>
              <span className="text-ivory/50">{indexState.counterLabel}</span>
            </div>

            <button
              type="button"
              onClick={() => setModalThemeId(activeTheme.id)}
              aria-label={`Open full tasting dossier for ${activeTheme.title}`}
              className="group relative block aspect-[16/9] w-full cursor-pointer overflow-hidden border border-gold/25 bg-[#1a1d19] text-left"
            >
              {thematicMenuItems.map((theme, idx) => {
                const { asset } = getThemeVisualAsset(theme);
                const isSelected = idx === indexState.index;
                const isReady = Boolean(loadedIds[theme.id]);
                return (
                  <motion.div
                    key={`mobile-stage-${theme.id}`}
                    aria-hidden={!isSelected}
                    initial={false}
                    animate={{
                      opacity: isSelected ? 1 : 0,
                      scale: isSelected ? 1 : 1.04,
                    }}
                    transition={{
                      opacity: { duration: 0.42, ease: LUXURY_EASE },
                      scale: { duration: 0.65, ease: LUXURY_EASE },
                    }}
                    style={{ zIndex: isSelected ? 2 : 1 }}
                    className="pointer-events-none absolute inset-0"
                  >
                    <img
                      {...buildResponsiveImageProps(asset.src, "card", { eager: true })}
                      alt={isSelected ? asset.alt : ""}
                      referrerPolicy="no-referrer"
                      className={`editorial-photo h-full w-full object-cover ${
                        isReady ? "opacity-100" : "opacity-0"
                      } ${asset.objectPosition ?? "object-center"}`}
                    />
                  </motion.div>
                );
              })}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 bg-gradient-to-t from-ink/95 via-ink/65 to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-3.5 bottom-3 z-10 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-display text-lg leading-tight text-ivory">
                    {activeTheme.title}
                  </p>
                  <p className="truncate text-[11.5px] text-ivory/82">
                    {activeTheme.atmosphere}
                  </p>
                </div>
                <span className="flex size-8 shrink-0 items-center justify-center border border-gold/60 bg-ink/80 text-gold">
                  <Plus className="size-3.5" />
                </span>
              </div>
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Thematic experiences"
            className="mt-2 border-t border-ivory/15"
          >
            {thematicMenuItems.map((theme, idx) => {
              const isSelected = idx === indexState.index;
              return (
                <div
                  key={`mobile-row-${theme.id}`}
                  data-theme-card={theme.id}
                  className="relative border-b border-ivory/12"
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="thematic-mobile-active-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[2.5px] bg-gold"
                    />
                  ) : null}

                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 py-3 pl-3 pr-1 text-left transition-colors ${
                      isSelected ? "bg-ivory/[0.04] text-ivory" : "text-ivory/65"
                    }`}
                  >
                    <span className="flex min-w-0 items-baseline gap-3">
                      <span
                        className={`t-num shrink-0 text-[11px] ${
                          isSelected ? "text-gold" : "text-ivory/35"
                        }`}
                      >
                        {theme.number}
                      </span>
                      <span className="font-display text-[1.25rem] leading-tight">
                        {theme.title}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-px shrink-0 transition-all duration-300 ${
                        isSelected ? "w-6 bg-gold" : "w-2.5 bg-ivory/25"
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isSelected ? (
                      <motion.div
                        key={`mobile-theme-notes-${theme.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: LUXURY_EASE }}
                        className="overflow-hidden pl-9 pr-2"
                      >
                        <div className="pb-3.5 pt-0.5">
                          <p className="text-[13.5px] leading-[1.55] text-ivory/74">
                            {theme.description}
                          </p>
                          <button
                            type="button"
                            onClick={() => setModalThemeId(theme.id)}
                            className="mt-2.5 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border-b border-gold/60 pb-0.5 text-[10.5px] font-medium uppercase tracking-[0.15em] text-gold"
                          >
                            <span>View full notes</span>
                            <ArrowUpRight className="size-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Thematic Detail Popup Modal */}
      <AnimatePresence>
        {selectedModalTheme && selectedModalVisual ? (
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
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/84 p-4 backdrop-blur-sm sm:p-6 md:p-10"
          >
            <motion.div
              key={selectedModalTheme.id}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.36, ease: LUXURY_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto border border-ink/15 bg-ivory text-ink shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/10 bg-ivory/95 px-6 py-4 backdrop-blur-sm md:px-8">
                <p className="eyebrow text-antique-gold">
                  WORLD {selectedModalTheme.number} · {selectedModalTheme.descriptor}
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close theme details"
                  className="inline-flex size-9 cursor-pointer items-center justify-center border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="p-6 md:p-8">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                  <img
                    {...buildResponsiveImageProps(selectedModalVisual.asset.src, "feature", {
                      eager: true,
                    })}
                    alt={selectedModalVisual.asset.alt}
                    referrerPolicy="no-referrer"
                    className={`editorial-photo h-full w-full object-cover ${selectedModalVisual.asset.objectPosition ?? "object-center"}`}
                  />
                </div>

                <div className="mt-7 grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <h3 id="thematic-modal-title" className="t-h2 text-ink">
                      {selectedModalTheme.title}
                    </h3>
                    <p className="t-body mt-4 text-ink/78">{selectedModalTheme.description}</p>

                    <div className="mt-6 border-t border-ink/10 pt-5">
                      <p className="eyebrow text-antique-gold">Signature Details</p>
                      <ul className="mt-3 space-y-2.5">
                        {selectedModalTheme.tableNotes.map((note) => (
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

                  <div className="flex flex-col justify-between gap-6 border-t border-ink/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                    <div className="space-y-5">
                      <div>
                        <p className="eyebrow text-ink/55">Atmosphere</p>
                        <p className="font-display !italic mt-1.5 text-lg leading-relaxed text-ink/85">
                          {selectedModalTheme.atmosphere}
                        </p>
                      </div>
                      <div className="border-t border-ink/10 pt-4">
                        <p className="eyebrow text-ink/55">Well Suited To</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
                          {selectedModalTheme.idealFor}
                        </p>
                      </div>
                    </div>

                    <Link
                      to="/contact"
                      search={{ event: undefined, occasion: selectedModalTheme.title }}
                      onClick={closeModal}
                      className="t-button inline-flex min-h-[46px] w-full items-center justify-between gap-2.5 bg-ink px-5 py-3 uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-antique-gold hover:text-ink"
                    >
                      <span>Inquire about this theme</span>
                      <ArrowUpRight className="size-4 shrink-0" />
                    </Link>
                  </div>
                </div>

                {adjacent ? (
                  <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-5">
                    <button
                      type="button"
                      onClick={() => setModalThemeId(adjacent.prevId)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink/75 transition-colors hover:text-antique-gold"
                    >
                      <ArrowLeft className="size-3.5" />
                      <span>Previous</span>
                    </button>
                    <span className="t-num text-xs text-ink/50">
                      {selectedModalTheme.number} / {String(thematicMenuItems.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalThemeId(adjacent.nextId)}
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
