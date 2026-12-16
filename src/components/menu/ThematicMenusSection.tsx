import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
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
import { getMenuAssetLabel, resolveMenuAssetKind, type MenuAssetKind } from "@/lib/menu-discovery";
import { menuEventMedia, menuFoodMedia, type MenuMediaAsset } from "@/lib/menu-media";
import { buildResponsiveImageProps } from "@/lib/responsive-image";
import { useClientReducedMotion } from "@/lib/use-hydrated";

const MODAL_FOCUSABLE = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

function getThemeVisualAsset(theme: ThematicMenu): {
  asset: MenuMediaAsset;
  kind: MenuAssetKind;
} {
  if (theme.eventImageKey) {
    const asset = menuEventMedia[theme.eventImageKey];
    return {
      asset,
      kind: resolveMenuAssetKind(asset.src, "theme"),
    };
  }
  if (theme.culinaryNoteImageKey) {
    const asset = menuFoodMedia[theme.culinaryNoteImageKey];
    return {
      asset,
      kind: resolveMenuAssetKind(asset.src, "cuisine"),
    };
  }
  return {
    asset: menuEventMedia.hero,
    kind: "event-photograph",
  };
}

/**
 * THEMATIC EXPERIENCES — Dark Obsidian Showcase.
 * Desktop: Left 11-world list + sticky right visual frame.
 * Mobile (< lg): Calm preview card + Prev/Next stepper + compact 2-col index (no sticky tall accordion).
 */
export function ThematicMenusSection({
  onSwitchToCuisines,
}: {
  onSwitchToCuisines?: (() => void) | undefined;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalThemeId, setModalThemeId] = useState<string | null>(null);
  const [loadedIds, setLoadedIds] = useState<Record<string, boolean>>({});
  const reducedMotion = useClientReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const indexState = getEditorialIndexState(activeIndex, thematicMenuItems.length);
  const activeTheme = thematicMenuItems[indexState.index] ?? thematicMenuItems[0]!;
  const activeVisual = getThemeVisualAsset(activeTheme);
  const activeAssetLabel = getMenuAssetLabel(activeVisual.kind);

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

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "ArrowRight" && adjacent) {
        event.preventDefault();
        setModalThemeId(adjacent.nextId);
      } else if (event.key === "ArrowLeft" && adjacent) {
        event.preventDefault();
        setModalThemeId(adjacent.prevId);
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
  }, [modalThemeId, adjacent, closeModal]);

  const handleRowKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((idx + 1) % thematicMenuItems.length);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((idx - 1 + thematicMenuItems.length) % thematicMenuItems.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(thematicMenuItems.length - 1);
    }
  };

  return (
    <section
      id="thematic-experiences"
      data-header-theme="dark"
      data-active-theme={activeTheme.id}
      className="overflow-x-clip border-t border-ivory/15 bg-ink py-12 text-ivory md:py-24 lg:py-28"
    >
      <div className="editorial-grid">
        {/* Section Header */}
        <LuxuryReveal className="grid items-end gap-4 border-b border-ivory/15 pb-6 lg:grid-cols-12 lg:gap-10 lg:pb-12">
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
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="t-body text-ivory/78">{thematicSectionCopy.supporting}</p>
          </div>
        </LuxuryReveal>

        {/* DESKTOP (>= 1024px): Interactive Sticky Split Thematic Showcase */}
        <div className="mt-12 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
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
                      transition={{ duration: reducedMotion ? 0.01 : 0.38, ease: LUXURY_EASE }}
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
                          className={`font-display text-[clamp(1.55rem,2.2vw,2.2rem)] font-normal not-italic leading-[1.08] tracking-[-0.02em] transition-all duration-300 ${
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
                        initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: reducedMotion ? 0.01 : 0.34, ease: LUXURY_EASE }}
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
                          className="group/btn mt-3.5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-b border-gold/55 pb-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-gold transition-colors hover:border-ivory hover:text-ivory"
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

          {/* RIGHT 6 COLS: Sticky Framed Thematic Showcase Plate */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="flex items-baseline justify-between border-b border-ivory/15 pb-3 text-[11px] uppercase tracking-[0.16em]">
              <span className="t-num text-gold">
                WORLD {activeTheme.number} · {activeAssetLabel}
              </span>
              <span className="text-ivory/48">{indexState.counterLabel}</span>
            </div>

            <button
              type="button"
              onClick={() => setModalThemeId(activeTheme.id)}
              aria-label={`Open full tasting dossier for ${activeTheme.title}`}
              className="group relative mt-4 block aspect-[16/11] max-h-[60vh] w-full cursor-pointer overflow-hidden bg-[#1a1d19] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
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
                      scale: isSelected || reducedMotion ? 1 : 1.035,
                    }}
                    transition={{
                      opacity: { duration: reducedMotion ? 0.01 : 0.44, ease: LUXURY_EASE },
                      scale: { duration: reducedMotion ? 0.01 : 0.65, ease: LUXURY_EASE },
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
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </div>
            </button>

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

        {/* MOBILE & TABLET (< 1024px): Calm Active Plate + Compact 2-Column Index */}
        <div className="mt-6 lg:hidden">
          <div className="border border-ivory/15 bg-[#171A15]">
            <div className="flex items-center justify-between border-b border-ivory/12 px-4 py-2.5 text-[10px] uppercase tracking-[0.16em]">
              <span className="t-num text-gold">
                WORLD {activeTheme.number} · {activeAssetLabel}
              </span>
              <span className="t-num text-ivory/55">{indexState.counterLabel}</span>
            </div>

            <button
              type="button"
              onClick={() => setModalThemeId(activeTheme.id)}
              aria-label={`Open full tasting dossier for ${activeTheme.title}`}
              className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#1a1d19] text-left"
            >
              <img
                {...buildResponsiveImageProps(activeVisual.asset.src, "card", { eager: true })}
                alt={activeVisual.asset.alt}
                referrerPolicy="no-referrer"
                className={`editorial-photo h-full w-full object-cover ${
                  activeVisual.asset.objectPosition ?? "object-center"
                }`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 inline-flex size-9 items-center justify-center border border-gold/60 bg-ink/85 text-gold"
              >
                <Plus className="size-4" />
              </span>
            </button>

            <div className="p-4">
              <p className="text-[10.5px] uppercase tracking-[0.15em] text-gold/85">
                {activeTheme.descriptor}
              </p>
              <h3 className="mt-1 font-display text-[1.45rem] not-italic leading-tight text-ivory">
                {activeTheme.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-ivory/76">
                {activeTheme.description}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-ivory/12 pt-3">
                <button
                  type="button"
                  onClick={() => setModalThemeId(activeTheme.id)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-b border-gold/60 pb-0.5 text-[11px] font-medium uppercase tracking-[0.15em] text-gold"
                >
                  <span>View full notes</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous thematic world"
                    onClick={() =>
                      setActiveIndex(
                        (indexState.index - 1 + thematicMenuItems.length) %
                          thematicMenuItems.length,
                      )
                    }
                    className="inline-flex size-11 cursor-pointer items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next thematic world"
                    onClick={() =>
                      setActiveIndex((indexState.index + 1) % thematicMenuItems.length)
                    }
                    className="inline-flex size-11 cursor-pointer items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Thematic experiences"
            className="mt-4 grid grid-cols-2 gap-1.5"
          >
            {thematicMenuItems.map((theme, idx) => {
              const isSelected = idx === indexState.index;
              return (
                <button
                  key={`mobile-world-${theme.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-theme-card={theme.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex min-h-[44px] cursor-pointer items-center gap-2 border px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? "border-gold bg-ivory/[0.08] text-ivory"
                      : "border-ivory/12 bg-transparent text-ivory/65 hover:border-ivory/30"
                  }`}
                >
                  <span
                    className={`t-num shrink-0 text-[10px] ${
                      isSelected ? "text-gold" : "text-ivory/40"
                    }`}
                  >
                    {theme.number}
                  </span>
                  <span className="truncate font-display text-[0.96rem] leading-tight">
                    {theme.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {onSwitchToCuisines ? (
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-ivory/15 pt-7">
            <p className="text-[13.5px] text-ivory/68">
              Prefer browsing by culinary region instead?
            </p>
            <button
              type="button"
              onClick={onSwitchToCuisines}
              className="t-button inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 border border-gold/55 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-gold hover:text-ink"
            >
              <span>View 10 cuisines</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      {/* Thematic Detail Popup Modal */}
      <AnimatePresence>
        {selectedModalTheme && selectedModalVisual ? (
          <motion.div
            key="thematic-modal-backdrop"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="thematic-modal-title"
            data-testid="thematic-detail-modal"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.25 }}
            onClick={closeModal}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-ink/86 p-4 backdrop-blur-sm sm:p-6 md:p-10"
          >
            <motion.div
              key={selectedModalTheme.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.36, ease: LUXURY_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto border border-ink/15 bg-ivory text-ink shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-ink/10 bg-ivory/95 px-5 py-3.5 backdrop-blur-sm md:px-8">
                <p className="eyebrow truncate text-antique-gold">
                  WORLD {selectedModalTheme.number} · {getMenuAssetLabel(selectedModalVisual.kind)}
                </p>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Close theme details"
                  className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 md:p-8">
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

                <div className="mt-6 grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="eyebrow text-ink/55">{selectedModalTheme.descriptor}</p>
                    <h3 id="thematic-modal-title" className="t-h2 mt-1 text-ink">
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
                      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {adjacent ? (
                  <div className="mt-7 flex items-center justify-between border-t border-ink/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setModalThemeId(adjacent.prevId)}
                      className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 px-1 text-xs font-medium uppercase tracking-[0.14em] text-ink/75 transition-colors hover:text-antique-gold"
                    >
                      <ArrowLeft className="size-3.5" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <span className="t-num text-xs text-ink/50">
                      {selectedModalTheme.number} /{" "}
                      {String(thematicMenuItems.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalThemeId(adjacent.nextId)}
                      className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 px-1 text-xs font-medium uppercase tracking-[0.14em] text-ink/75 transition-colors hover:text-antique-gold"
                    >
                      <span>Next</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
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
