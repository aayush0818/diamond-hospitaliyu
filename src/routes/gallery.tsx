import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";
import { SiteHeader } from "@/components/site";
import {
  buildColumnLayout,
  distributePhotosIntoColumns,
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  getVisibleColumnSlots,
  wrapColumnOffset,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/lib/gallery-data";
import { getGalleryTileWidthForColumns, resizeDriveImageUrl } from "@/lib/responsive-image";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Diamond Hospitality" },
      {
        name: "description",
        content:
          "An immersive visual archive of authentic Diamond Hospitality food, tablescapes, themed events, buffets and festive gifting.",
      },
      { property: "og:title", content: "Gallery | Diamond Hospitality" },
      {
        property: "og:description",
        content:
          "Official Diamond Hospitality photography across food, tablescapes, themed events and decor.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

interface ColumnMotionConfig {
  direction: 1 | -1;
  speed: number;
  initialOffsetPx: number;
}

const COLUMN_MOTION: readonly ColumnMotionConfig[] = [
  { direction: -1, speed: 0.92, initialOffsetPx: 24 },
  { direction: 1, speed: 1.06, initialOffsetPx: 148 },
  { direction: -1, speed: 1.18, initialOffsetPx: 72 },
  { direction: 1, speed: 0.96, initialOffsetPx: 210 },
  { direction: -1, speed: 1.08, initialOffsetPx: 112 },
];

const BASE_DRIFT_PX_PER_SEC = 18;
const OVERSCAN_PX = 420;
const REANCHOR_THRESHOLD_PX = 240;

function getColumnCount(viewportWidth: number): number {
  if (viewportWidth >= 1100) return 5;
  if (viewportWidth >= 720) return 3;
  return 2;
}

function getGapPx(viewportWidth: number): number {
  return viewportWidth >= 768 ? Math.round(viewportWidth * 0.0045) : 6;
}

function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [viewport, setViewport] = useState<{ width: number; height: number }>({
    width: 1440,
    height: 900,
  });
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [openPhotoId, setOpenPhotoId] = useState<string | null>(null);
  const [anchorOffsets, setAnchorOffsets] = useState<number[]>([0, 0, 0, 0, 0]);

  const stageRef = useRef<HTMLDivElement>(null);
  const trackRefs = useRef<Array<HTMLDivElement | null>>([]);
  const liveOffsetsRef = useRef<number[]>([0, 0, 0, 0, 0]);
  const anchorOffsetsRef = useRef<number[]>([0, 0, 0, 0, 0]);
  const velocityRef = useRef<number>(0);
  const hoveredRef = useRef<boolean>(false);
  const lightboxOpenRef = useRef<boolean>(false);
  const touchStartYRef = useRef<number | null>(null);
  const lightboxTouchXRef = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const columnCount = getColumnCount(viewport.width);
  const tileDriveWidth = getGalleryTileWidthForColumns(columnCount);
  const gapPx = getGapPx(viewport.width);
  const columnWidth = Math.max(120, (viewport.width - gapPx * (columnCount + 1)) / columnCount);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const photoIndexById = useMemo(() => {
    const map = new Map<string, number>();
    filteredPhotos.forEach((photo, index) => map.set(photo.id, index));
    return map;
  }, [filteredPhotos]);

  const columnLayouts = useMemo(() => {
    const distributed = distributePhotosIntoColumns(filteredPhotos, columnCount);
    const minLoop = Math.max(viewport.height * 2.5, 2400);
    return distributed.map((colPhotos) =>
      buildColumnLayout(colPhotos, columnWidth, gapPx, minLoop),
    );
  }, [filteredPhotos, columnCount, columnWidth, gapPx, viewport.height]);

  // Measure viewport & reduced-motion preference on mount and resize
  useEffect(() => {
    const syncViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    syncViewport();
    window.addEventListener("resize", syncViewport);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener("change", onMq);

    return () => {
      window.removeEventListener("resize", syncViewport);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  // Lock body scroll inside full-bleed gallery view
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    lightboxOpenRef.current = openPhotoId !== null;
  }, [openPhotoId]);

  // Initialize staggered starting offsets near the curated opening frames whenever category or layout changes
  useEffect(() => {
    const initial = columnLayouts.map((layout, idx) => {
      const cfg = COLUMN_MOTION[idx % COLUMN_MOTION.length];
      return wrapColumnOffset(-cfg.initialOffsetPx, layout.loopHeight);
    });
    liveOffsetsRef.current = [...initial];
    anchorOffsetsRef.current = [...initial];
    velocityRef.current = 0;
    setAnchorOffsets(initial);
  }, [columnLayouts]);

  // Synchronously align track transform right after a windowed re-anchor commit (zero jump!)
  useLayoutEffect(() => {
    for (let i = 0; i < columnLayouts.length; i++) {
      const track = trackRefs.current[i];
      if (!track) continue;
      const delta = liveOffsetsRef.current[i] - (anchorOffsets[i] ?? 0);
      track.style.transform = `translate3d(0, ${delta.toFixed(2)}px, 0)`;
    }
  }, [anchorOffsets, columnLayouts.length]);

  // Opposite-direction kinetic motion loop (pure GPU transform, re-anchors only every 380px)
  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const isPaused = hoveredRef.current || lightboxOpenRef.current;

      const impulse = velocityRef.current;
      velocityRef.current *= Math.pow(0.05, dt);
      if (Math.abs(velocityRef.current) < 0.05) {
        velocityRef.current = 0;
      }

      let needsReanchor = false;

      for (let i = 0; i < columnLayouts.length; i++) {
        const layout = columnLayouts[i];
        if (!layout || layout.loopHeight <= 0) continue;

        const cfg = COLUMN_MOTION[i % COLUMN_MOTION.length];
        const drift = isPaused ? 0 : BASE_DRIFT_PX_PER_SEC * dt * cfg.speed * cfg.direction;
        const wheelDelta = impulse * cfg.speed * cfg.direction;

        liveOffsetsRef.current[i] += drift + wheelDelta;
        const deltaFromAnchor = liveOffsetsRef.current[i] - anchorOffsetsRef.current[i];

        const track = trackRefs.current[i];
        if (track) {
          track.style.transform = `translate3d(0, ${deltaFromAnchor.toFixed(2)}px, 0)`;
        }

        if (Math.abs(deltaFromAnchor) >= REANCHOR_THRESHOLD_PX) {
          needsReanchor = true;
        }
      }

      if (needsReanchor) {
        const nextAnchors = columnLayouts.map((layout, idx) => {
          const wrapped = wrapColumnOffset(liveOffsetsRef.current[idx], layout.loopHeight);
          liveOffsetsRef.current[idx] = wrapped;
          return wrapped;
        });
        anchorOffsetsRef.current = nextAnchors;
        setAnchorOffsets(nextAnchors);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [columnLayouts, reducedMotion]);

  // Wheel, touch drag, and keyboard vertical navigation
  useEffect(() => {
    if (reducedMotion) return;
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (event: WheelEvent) => {
      if (lightboxOpenRef.current) return;
      event.preventDefault();
      const raw = event.deltaMode === 1 ? event.deltaY * 28 : event.deltaY;
      const clamped = Math.max(-180, Math.min(180, raw));
      velocityRef.current += clamped * 0.24;
    };

    const onTouchStart = (event: TouchEvent) => {
      if (lightboxOpenRef.current) return;
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (lightboxOpenRef.current || touchStartYRef.current === null) return;
      const currentY = event.touches[0]?.clientY;
      if (currentY === undefined) return;
      const deltaY = touchStartYRef.current - currentY;
      touchStartYRef.current = currentY;
      velocityRef.current += deltaY * 0.45;
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
    };

    const onKeyScroll = (event: KeyboardEvent) => {
      if (lightboxOpenRef.current) return;
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        velocityRef.current += event.key === "PageDown" ? 60 : 24;
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        velocityRef.current -= event.key === "PageUp" ? 60 : 24;
      }
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: true });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyScroll);

    return () => {
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      stage.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyScroll);
    };
  }, [reducedMotion]);

  const handleSelectCategory = useCallback(
    (category: GalleryCategory) => {
      if (category === activeCategory) return;
      setIsTransitioning(true);
      window.setTimeout(() => {
        setActiveCategory(category);
        setOpenPhotoId(null);
        setIsTransitioning(false);
      }, 150);
    },
    [activeCategory],
  );

  const activeLightboxIndex =
    openPhotoId !== null ? (photoIndexById.get(openPhotoId) ?? null) : null;
  const currentLightboxPhoto =
    activeLightboxIndex !== null ? filteredPhotos[activeLightboxIndex] : null;

  const stepLightbox = useCallback(
    (delta: number) => {
      setOpenPhotoId((prevId) => {
        if (prevId === null || filteredPhotos.length === 0) return null;
        const idx = photoIndexById.get(prevId) ?? 0;
        const nextIdx = (idx + delta + filteredPhotos.length) % filteredPhotos.length;
        return filteredPhotos[nextIdx]?.id ?? null;
      });
    },
    [filteredPhotos, photoIndexById],
  );

  useEffect(() => {
    if (openPhotoId === null) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPhotoId(null);
      if (event.key === "ArrowRight") stepLightbox(1);
      if (event.key === "ArrowLeft") stepLightbox(-1);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      prevFocus?.focus();
    };
  }, [openPhotoId, stepLightbox]);

  return (
    <>
      {/* Translucent warm ivory backdrop aligned flush with Navigation13 */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-16 border-b border-ink/10 bg-ivory/94 backdrop-blur-md lg:h-[82px]"
      />
      <SiteHeader light />

      <main
        ref={stageRef}
        aria-label="Diamond Hospitality Photography Gallery"
        className="fixed inset-0 z-10 h-dvh w-screen overflow-hidden bg-ivory text-ink select-none"
      >
        {/* Multi-Column Full-Bleed Uncropped Virtualized Kinetic Masonry Wall */}
        <div
          onMouseEnter={() => {
            hoveredRef.current = true;
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
          }}
          style={{
            opacity: isTransitioning ? 0 : 1,
            transition: "opacity 160ms ease",
            gap: `${gapPx}px`,
            paddingLeft: `${gapPx}px`,
            paddingRight: `${gapPx}px`,
          }}
          className={`flex h-full w-full ${reducedMotion ? "overflow-y-auto pb-20 pt-20 lg:pt-32" : "overflow-hidden"}`}
        >
          {columnLayouts.map((layout, colIndex) => {
            const anchor = anchorOffsets[colIndex] ?? 0;
            const visibleSlots = reducedMotion
              ? layout.items.slice(0, 40).map((item) => ({
                  slotKey: `${item.photo.id}-${item.index}`,
                  photo: item.photo,
                  top: item.top,
                  height: item.height,
                }))
              : getVisibleColumnSlots(layout, anchor, viewport.height, OVERSCAN_PX);

            return (
              <div
                key={`${activeCategory}-col-${colIndex}`}
                data-gallery-col={colIndex}
                className="relative h-full min-w-0 flex-1 overflow-hidden"
              >
                <div
                  ref={(el) => {
                    trackRefs.current[colIndex] = el;
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  {visibleSlots.map((slot) => {
                    const isInViewport =
                      slot.top + slot.height > -80 && slot.top < viewport.height + 80;
                    return (
                      <GalleryCard
                        key={slot.slotKey}
                        photo={slot.photo}
                        tileDriveWidth={tileDriveWidth}
                        top={slot.top}
                        height={slot.height}
                        priority={isInViewport}
                        onOpen={() => setOpenPhotoId(slot.photo.id)}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating Bottom-Center Category Filter Bar */}
        <nav
          aria-label="Filter gallery by category"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-30 max-w-[94vw] -translate-x-1/2 md:bottom-[2.2vw]"
        >
          <div
            role="toolbar"
            aria-label="Gallery categories"
            className="flex items-center gap-0.5 overflow-x-auto rounded-sm border border-gold/45 bg-ivory/95 p-1 shadow-[0_14px_40px_rgba(24,20,16,0.22)] backdrop-blur-md [scrollbar-width:none] sm:gap-1 sm:p-1.5 [&::-webkit-scrollbar]:hidden"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectCategory(category)}
                  className={`relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-sm px-3 py-1.5 font-display text-[10px] tracking-[0.11em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:min-h-[42px] sm:px-3.5 sm:text-[11px] sm:tracking-[0.14em] md:px-4 md:py-2 md:text-xs ${
                    isActive ? "text-ivory" : "text-ink/80 hover:bg-gold/15 hover:text-ink"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="gallery-active-category"
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-sm bg-ink shadow-sm"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </main>

      {/* Full-Screen Uncropped Lightbox */}
      <AnimatePresence>
        {currentLightboxPhoto && activeLightboxIndex !== null ? (
          <motion.div
            key="gallery-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={currentLightboxPhoto.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            className="fixed inset-0 z-[130] flex flex-col items-center justify-center bg-ivory/95 px-4 py-12 text-ink backdrop-blur-md md:px-12"
            onClick={(event) => {
              if (event.target === event.currentTarget) setOpenPhotoId(null);
            }}
            onTouchStart={(event) => {
              lightboxTouchXRef.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const start = lightboxTouchXRef.current;
              const end = event.changedTouches[0]?.clientX;
              if (start !== null && end !== undefined && Math.abs(end - start) > 50) {
                stepLightbox(end < start ? 1 : -1);
              }
              lightboxTouchXRef.current = null;
            }}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setOpenPhotoId(null)}
              aria-label="Close photograph"
              className="fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-gold bg-ivory/90 px-4 py-2 font-display text-xs tracking-[0.16em] text-ink uppercase transition-colors hover:bg-gold hover:text-ivory md:right-8 md:top-6"
            >
              <X className="size-4" aria-hidden="true" />
              <span>Close</span>
            </button>

            <button
              type="button"
              onClick={() => stepLightbox(-1)}
              aria-label="Previous photograph"
              className="fixed left-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-ink/15 bg-ivory/85 text-ink transition-colors hover:border-gold hover:text-gold md:left-6 md:size-12"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => stepLightbox(1)}
              aria-label="Next photograph"
              className="fixed right-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-ink/15 bg-ivory/85 text-ink transition-colors hover:border-gold hover:text-gold md:right-6 md:size-12"
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>

            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={currentLightboxPhoto.src}
                src={currentLightboxPhoto.src}
                alt={currentLightboxPhoto.alt}
                width={currentLightboxPhoto.width}
                height={currentLightboxPhoto.height}
                decoding="async"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.28, ease: LUXURY_EASE }}
                className="editorial-photo h-auto max-h-[80vh] w-auto max-w-[86vw] object-contain shadow-[0_24px_70px_rgba(24,20,16,0.24)]"
              />
            </AnimatePresence>

            <div className="mt-5 flex max-w-2xl flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs text-ink/75">
              <span className="font-display tracking-[0.14em] text-gold uppercase">
                {currentLightboxPhoto.collection}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentLightboxPhoto.alt}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-ink/55">
                {activeLightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

interface GalleryCardProps {
  photo: GalleryPhoto;
  tileDriveWidth: number;
  top: number;
  height: number;
  priority: boolean;
  onOpen: () => void;
}

function GalleryCard({ photo, tileDriveWidth, top, height, priority, onOpen }: GalleryCardProps) {
  const tileSrc = resizeDriveImageUrl(photo.src, tileDriveWidth);
  return (
    <button
      type="button"
      data-photo-id={photo.id}
      onClick={onOpen}
      aria-label={`View ${photo.collection}: ${photo.alt}`}
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: `${top.toFixed(1)}px`,
        height: `${height.toFixed(1)}px`,
      }}
      className="gallery-card group block w-full cursor-pointer overflow-hidden bg-ink/8 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <img
        src={tileSrc}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        referrerPolicy="no-referrer"
        fetchPriority={priority ? "high" : "low"}
        className="editorial-photo block h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] md:group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 via-ink/25 to-transparent px-3 pb-2.5 pt-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="block font-display text-[10px] tracking-[0.14em] text-ivory uppercase">
          {photo.collection}
        </span>
      </div>
    </button>
  );
}
