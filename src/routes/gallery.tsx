import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
} from "@/lib/gallery-data";
import { resizeDriveImageUrl } from "@/lib/responsive-image";

const COLUMN_GAP = 10;
const BASE_DRIFT_SPEED = 0.3; // Subtle ambient px/frame drift in alternating directions

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Diamond Hospitality" },
      {
        name: "description",
        content:
          "A full-bleed kinetic visual archive of authentic Diamond Hospitality food, tablescapes, themed events, buffets and festive gifting.",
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

function getColumnCount(width: number): number {
  if (width >= 1280) return 5;
  if (width >= 768) return 3;
  return 2;
}

function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [openPhotoId, setOpenPhotoId] = useState<string | null>(null);
  const [viewport, setViewport] = useState<{ width: number; height: number }>({
    width: 1440,
    height: 900,
  });
  const [offsets, setOffsets] = useState<number[]>([0, 0, 0, 0, 0]);

  const wallRef = useRef<HTMLDivElement>(null);
  const offsetsRef = useRef<number[]>([0, 0, 0, 0, 0]);
  const velocityRef = useRef(0);
  const pausedRef = useRef(false);
  const isTouchDraggingRef = useRef(false);
  const lastTouchYRef = useRef(0);
  const lightboxTouchXRef = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reducedMotionRef = useRef(false);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const photoIndexById = useMemo(() => {
    const map = new Map<string, number>();
    filteredPhotos.forEach((photo, index) => map.set(photo.id, index));
    return map;
  }, [filteredPhotos]);

  const columnCount = getColumnCount(viewport.width);
  const horizontalPad = viewport.width >= 768 ? 16 : 8;
  const columnWidth = Math.max(
    120,
    (viewport.width - horizontalPad * 2 - COLUMN_GAP * (columnCount - 1)) /
      columnCount,
  );

  const columnLayouts = useMemo(() => {
    const distributed = distributePhotosIntoColumns(filteredPhotos, columnCount);
    const minLoopHeight = Math.max(2400, viewport.height * 2.6);
    return distributed.map((colPhotos) =>
      buildColumnLayout(colPhotos, columnWidth, COLUMN_GAP, minLoopHeight),
    );
  }, [filteredPhotos, columnCount, columnWidth, viewport.height]);

  const layoutsRef = useRef(columnLayouts);
  layoutsRef.current = columnLayouts;

  // Track viewport size & reduced motion preference
  useEffect(() => {
    const updateSize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onMqChange = () => {
      reducedMotionRef.current = mq.matches;
    };
    mq.addEventListener("change", onMqChange);

    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => {
      window.removeEventListener("resize", updateSize);
      mq.removeEventListener("change", onMqChange);
    };
  }, []);

  // Reset staggered starting offsets whenever category or column count changes
  useEffect(() => {
    const initial = columnLayouts.map((layout, idx) =>
      layout.loopHeight > 0
        ? wrapColumnOffset(-idx * 180, layout.loopHeight)
        : 0,
    );
    offsetsRef.current = initial;
    velocityRef.current = 0;
    setOffsets(initial);
  }, [activeCategory, columnCount, columnLayouts]);

  // Continuous opposite-direction kinetic masonry animation loop
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const layouts = layoutsRef.current;
      const lightboxOpen = openPhotoId !== null;
      const isReduced = reducedMotionRef.current;

      let vel = velocityRef.current;
      if (Math.abs(vel) > 0.04) {
        vel *= 0.93;
      } else {
        vel = 0;
      }
      velocityRef.current = vel;

      const hasMomentum = Math.abs(vel) > 0.04;
      const shouldStep = !lightboxOpen && (!isReduced || hasMomentum);

      if (shouldStep && layouts.length > 0) {
        const next = layouts.map((layout, colIdx) => {
          const prev = offsetsRef.current[colIdx] ?? 0;
          if (layout.loopHeight <= 0) return 0;
          const direction = colIdx % 2 === 0 ? -1 : 1;
          // Gentle ambient drift slows softly when hovering tiles, while wheel/touch scroll momentum ALWAYS drives columns cleanly
          const ambientFactor = pausedRef.current ? 0.35 : 1;
          const ambient = isReduced
            ? 0
            : direction * (BASE_DRIFT_SPEED + (colIdx % 3) * 0.06) * ambientFactor;
          const scrollPush = direction * vel * (1.08 + (colIdx % 2) * 0.22);
          return wrapColumnOffset(prev + ambient + scrollPush, layout.loopHeight);
        });
        offsetsRef.current = next;
        setOffsets(next);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [openPhotoId]);

  // Wheel & keyboard momentum controls across the full-bleed kinetic gallery wall
  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (openPhotoId !== null) return;
      event.preventDefault();
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      velocityRef.current = Math.max(-52, Math.min(52, velocityRef.current + delta * 0.22));
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (openPhotoId !== null) return;
      if (event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        velocityRef.current = Math.min(42, velocityRef.current + 14);
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        velocityRef.current = Math.max(-42, velocityRef.current - 14);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openPhotoId]);

  const handleSelectCategory = useCallback(
    (category: GalleryCategory) => {
      if (category === activeCategory) return;
      setActiveCategory(category);
      setOpenPhotoId(null);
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
    <main
      data-lenis-prevent=""
      className="relative h-dvh w-screen overflow-hidden bg-ivory text-ink"
    >
      {/* Persistent translucent warm-ivory header backdrop + SiteHeader light */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-16 border-b border-ink/10 bg-ivory/94 backdrop-blur-md lg:h-[82px]"
      />
      <SiteHeader light />

      {/* Full-bleed opposite-direction virtualized kinetic masonry wall */}
      <div
        ref={wallRef}
        data-lenis-prevent=""
        data-testid="gallery-kinetic-wall"
        data-category={activeCategory}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        onTouchStart={(event) => {
          isTouchDraggingRef.current = true;
          lastTouchYRef.current = event.touches[0]?.clientY ?? 0;
        }}
        onTouchMove={(event) => {
          if (!isTouchDraggingRef.current || openPhotoId !== null) return;
          const currY = event.touches[0]?.clientY ?? lastTouchYRef.current;
          const dy = lastTouchYRef.current - currY;
          lastTouchYRef.current = currY;
          velocityRef.current = Math.max(-44, Math.min(44, velocityRef.current + dy * 0.24));
        }}
        onTouchEnd={() => {
          isTouchDraggingRef.current = false;
        }}
        className="fixed inset-0 z-10 h-dvh w-screen overflow-hidden bg-ivory text-ink select-none"
      >
        <h1 className="sr-only">Diamond Hospitality Photography Gallery</h1>

        <motion.div
          key={`${activeCategory}-${columnCount}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: LUXURY_EASE }}
          className="relative flex h-full w-full"
          style={{
            paddingLeft: `${horizontalPad}px`,
            paddingRight: `${horizontalPad}px`,
            gap: `${COLUMN_GAP}px`,
          }}
        >
          {columnLayouts.map((layout, colIdx) => {
            const offset = offsets[colIdx] ?? 0;
            const visibleSlots = getVisibleColumnSlots(layout, offset, viewport.height, 680);

            return (
              <div
                key={`col-${colIdx}`}
                data-gallery-column={colIdx}
                className="relative h-full flex-1 overflow-visible"
              >
                {visibleSlots.map((slot) => {
                  const tileSrc = resizeDriveImageUrl(slot.photo.src, 720);
                  return (
                    <button
                      key={slot.slotKey}
                      type="button"
                      onClick={() => setOpenPhotoId(slot.photo.id)}
                      aria-label={`View ${slot.photo.collection}: ${slot.photo.alt}`}
                      style={{
                        transform: `translate3d(0, ${slot.top.toFixed(1)}px, 0)`,
                        height: `${slot.height.toFixed(1)}px`,
                      }}
                      className="group absolute inset-x-0 top-0 block w-full cursor-pointer overflow-hidden bg-linen text-left will-change-transform focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <img
                        src={tileSrc}
                        alt={slot.photo.alt}
                        width={slot.photo.width}
                        height={slot.photo.height}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        referrerPolicy="no-referrer"
                        className="editorial-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                  );
                })}
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Floating bottom-center frosted category toolbar */}
      <nav
        aria-label="Filter gallery by category"
        data-testid="gallery-category-bar"
        className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3 sm:bottom-6"
      >
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto border border-ink/12 bg-ivory/94 px-2 py-1.5 shadow-[0_18px_46px_rgba(22,25,21,0.16)] backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(category)}
                className={`relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center whitespace-nowrap px-4 text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold ${
                  isActive
                    ? "bg-ink font-semibold text-ivory"
                    : "text-ink/70 hover:bg-ink/6 hover:text-ink"
                }`}
              >
                <span>{category}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Full-screen uncropped obsidian lightbox */}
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
            className="fixed inset-0 z-[130] flex flex-col items-center justify-center bg-ink/95 px-4 py-12 text-ivory backdrop-blur-md md:px-12"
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
              className="fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ivory/25 bg-ink/90 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors hover:border-gold hover:text-gold md:right-8 md:top-6"
            >
              <X className="size-4" aria-hidden="true" />
              <span>Close</span>
            </button>

            <button
              type="button"
              onClick={() => stepLightbox(-1)}
              aria-label="Previous photograph"
              className="fixed left-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-ivory/20 bg-ink/85 text-ivory transition-colors hover:border-gold hover:text-gold md:left-6 md:size-12"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => stepLightbox(1)}
              aria-label="Next photograph"
              className="fixed right-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-ivory/20 bg-ink/85 text-ivory transition-colors hover:border-gold hover:text-gold md:right-6 md:size-12"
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
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.28, ease: LUXURY_EASE }}
                className="editorial-photo h-auto max-h-[80vh] w-auto max-w-[86vw] object-contain"
              />
            </AnimatePresence>

            <div className="mt-5 flex max-w-2xl flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-ivory/15 pt-3 text-center text-xs text-ivory/75">
              <span className="font-medium uppercase tracking-[0.16em] text-gold">
                {currentLightboxPhoto.collection}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentLightboxPhoto.alt}</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
