import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EditorialLightbox, type LightboxImageItem } from "@/components/editorial-controls";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";
import { SiteFooter, SiteHeader } from "@/components/site";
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
import { useClientReducedMotion } from "@/lib/use-hydrated";

const COLUMN_GAP = 10;
const BASE_DRIFT_SPEED = 0.3;

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Diamond Hospitality" },
      {
        name: "description",
        content:
          "A photographic archive of authentic Diamond Hospitality food, tablescapes, themed events, buffets and festive gifting.",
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

function getWallColumnCount(width: number): number {
  if (width >= 1280) return 5;
  return 3;
}

function isInteractiveKeyboardTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest(
      "button, a, input, select, textarea, [contenteditable='true'], [role='dialog'], [role='tab']",
    ),
  );
}

function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [openPhotoId, setOpenPhotoId] = useState<string | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [viewport, setViewport] = useState<{ width: number; height: number }>({
    width: 1440,
    height: 900,
  });
  const [offsets, setOffsets] = useState<number[]>([0, 0, 0, 0, 0]);

  const prefersReducedMotion = useClientReducedMotion();
  const isDesktopViewport = viewport.width >= 768;
  const isKineticDesktop = isDesktopViewport && !prefersReducedMotion;

  const wallRef = useRef<HTMLDivElement>(null);
  const offsetsRef = useRef<number[]>([0, 0, 0, 0, 0]);
  const velocityRef = useRef(0);
  const hoverSlowRef = useRef(false);
  const userPausedRef = useRef(false);
  userPausedRef.current = userPaused;

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const lightboxItems = useMemo<LightboxImageItem[]>(
    () =>
      filteredPhotos.map((photo) => ({
        id: photo.id,
        src: photo.src,
        alt: photo.alt,
        category: photo.collection,
        caption: photo.alt,
        note: photo.category,
      })),
    [filteredPhotos],
  );

  const photoIndexById = useMemo(() => {
    const map = new Map<string, number>();
    filteredPhotos.forEach((photo, index) => map.set(photo.id, index));
    return map;
  }, [filteredPhotos]);

  const activeLightboxIndex =
    openPhotoId !== null ? (photoIndexById.get(openPhotoId) ?? null) : null;

  // Track viewport size cleanly on client
  useEffect(() => {
    const updateSize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Desktop kinetic column math
  const wallColumnCount = getWallColumnCount(viewport.width);
  const horizontalPad = 16;
  const wallColumnWidth = Math.max(
    180,
    (viewport.width - horizontalPad * 2 - COLUMN_GAP * (wallColumnCount - 1)) / wallColumnCount,
  );

  const columnLayouts = useMemo(() => {
    if (!isKineticDesktop) return [];
    const distributed = distributePhotosIntoColumns(filteredPhotos, wallColumnCount);
    const minLoopHeight = Math.max(2400, viewport.height * 2.6);
    return distributed.map((colPhotos) =>
      buildColumnLayout(colPhotos, wallColumnWidth, COLUMN_GAP, minLoopHeight),
    );
  }, [filteredPhotos, isKineticDesktop, wallColumnCount, wallColumnWidth, viewport.height]);

  const layoutsRef = useRef(columnLayouts);
  layoutsRef.current = columnLayouts;

  // Static native masonry columns for Mobile (< 768px) or Reduced Motion desktop
  const staticColumns = useMemo(() => {
    const count = isDesktopViewport ? 4 : 2;
    return distributePhotosIntoColumns(filteredPhotos, count);
  }, [filteredPhotos, isDesktopViewport]);

  // Reset offsets when category or desktop column count changes
  useEffect(() => {
    if (!isKineticDesktop) return;
    const initial = columnLayouts.map((layout, idx) =>
      layout.loopHeight > 0 ? wrapColumnOffset(-idx * 180, layout.loopHeight) : 0,
    );
    offsetsRef.current = initial;
    velocityRef.current = 0;
    setOffsets(initial);
  }, [activeCategory, isKineticDesktop, wallColumnCount, columnLayouts]);

  // Kinetic RAF loop — active ONLY on desktop with motion enabled, and honors manual Pause strictly
  useEffect(() => {
    if (!isKineticDesktop) return;
    let rafId = 0;

    const tick = () => {
      const layouts = layoutsRef.current;
      const lightboxOpen = openPhotoId !== null;
      const paused = userPausedRef.current;

      if (paused) {
        velocityRef.current = 0;
      } else {
        let vel = velocityRef.current;
        vel = Math.abs(vel) > 0.04 ? vel * 0.93 : 0;
        velocityRef.current = vel;
      }

      if (!lightboxOpen && !paused && layouts.length > 0) {
        const next = layouts.map((layout, colIdx) => {
          const prev = offsetsRef.current[colIdx] ?? 0;
          if (layout.loopHeight <= 0) return 0;
          const direction = colIdx % 2 === 0 ? -1 : 1;
          const ambientFactor = hoverSlowRef.current ? 0.3 : 1;
          const ambient = direction * (BASE_DRIFT_SPEED + (colIdx % 3) * 0.06) * ambientFactor;
          const scrollPush = direction * velocityRef.current * (1.08 + (colIdx % 2) * 0.22);
          return wrapColumnOffset(prev + ambient + scrollPush, layout.loopHeight);
        });
        offsetsRef.current = next;
        setOffsets(next);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isKineticDesktop, openPhotoId]);

  // Desktop-only wheel & non-intrusive keyboard scrolling when not paused
  useEffect(() => {
    if (!isKineticDesktop) return;

    const onWheel = (event: WheelEvent) => {
      if (openPhotoId !== null || userPausedRef.current) return;
      event.preventDefault();
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      velocityRef.current = Math.max(-52, Math.min(52, velocityRef.current + delta * 0.22));
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (openPhotoId !== null || userPausedRef.current) return;
      if (isInteractiveKeyboardTarget(event.target)) return;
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
  }, [isKineticDesktop, openPhotoId]);

  const handleSelectCategory = useCallback(
    (category: GalleryCategory) => {
      if (category === activeCategory) return;
      setActiveCategory(category);
      setOpenPhotoId(null);
    },
    [activeCategory],
  );

  return (
    <main
      {...(isKineticDesktop ? { "data-lenis-prevent": "" } : {})}
      className={`internal-page bg-ivory text-ink ${
        isKineticDesktop ? "relative h-dvh w-screen overflow-hidden" : "min-h-screen"
      }`}
    >
      <SiteHeader internal light />

      {/* Clean Compact Editorial Header & Filter Bar */}
      <section
        data-header-theme="light"
        className={`${
          isKineticDesktop
            ? "fixed inset-x-0 top-14 z-40 border-b border-ink/12 bg-ivory/95 backdrop-blur-md lg:top-[82px]"
            : "sticky top-14 z-30 mt-14 border-b border-ink/12 bg-ivory/96 backdrop-blur-md lg:top-[82px] lg:mt-[82px]"
        }`}
      >
        <div className="editorial-grid py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-baseline gap-3">
              <h1 className="font-display text-2xl leading-none tracking-[-0.015em] text-ink md:text-[28px]">
                Visual Archive
              </h1>
              <span
                data-testid="gallery-photo-count"
                className="t-num text-[11px] uppercase tracking-[0.16em] text-antique-gold"
              >
                {filteredPhotos.length} photographs
              </span>
            </div>

            {isKineticDesktop ? (
              <button
                type="button"
                aria-pressed={userPaused}
                onClick={() => setUserPaused((prev) => !prev)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ink/20 bg-linen/60 px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
              >
                {userPaused ? (
                  <>
                    <Play className="size-3.5 text-antique-gold" aria-hidden="true" />
                    <span>Resume motion</span>
                  </>
                ) : (
                  <>
                    <Pause className="size-3.5 text-antique-gold" aria-hidden="true" />
                    <span>Pause motion</span>
                  </>
                )}
              </button>
            ) : null}
          </div>

          <nav
            aria-label="Filter gallery by category"
            data-testid="gallery-category-bar"
            className="mt-2"
          >
            <div
              role="tablist"
              aria-label="Gallery categories"
              className="no-scrollbar flex items-center gap-1 overflow-x-auto pb-0.5"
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
                    className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap border px-3.5 text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                      isActive
                        ? "border-ink bg-ink font-semibold text-ivory"
                        : "border-transparent text-ink/70 hover:border-ink/18 hover:text-ink"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </section>

      {isKineticDesktop ? (
        /* Desktop (>= 768px, Motion Permitted): Opposite-Direction Kinetic Wall */
        <div
          ref={wallRef}
          data-lenis-prevent=""
          data-testid="gallery-kinetic-wall"
          data-category={activeCategory}
          data-motion-paused={userPaused ? "true" : "false"}
          onMouseEnter={() => {
            hoverSlowRef.current = true;
          }}
          onMouseLeave={() => {
            hoverSlowRef.current = false;
          }}
          className="fixed inset-x-0 bottom-0 top-[186px] z-10 overflow-hidden bg-ivory text-ink select-none"
        >
          <motion.div
            key={`${activeCategory}-${wallColumnCount}`}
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
      ) : (
        /* Mobile (< 768px) or Reduced Motion: Full Static Scrollable Masonry Archive */
        <>
          <section
            data-testid="gallery-static-masonry"
            data-category={activeCategory}
            className="editorial-grid py-5 pb-16"
          >
            <div className="grid grid-cols-2 items-start gap-2.5 md:grid-cols-4 md:gap-3.5">
              {staticColumns.map((colPhotos, colIdx) => (
                <div key={`static-col-${colIdx}`} className="flex flex-col gap-2.5 md:gap-3.5">
                  {colPhotos.map((photo) => {
                    const tileSrc = resizeDriveImageUrl(photo.src, 720);
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setOpenPhotoId(photo.id)}
                        aria-label={`View ${photo.collection}: ${photo.alt}`}
                        className="group relative block w-full cursor-pointer overflow-hidden border border-ink/10 bg-linen text-left"
                      >
                        <img
                          src={tileSrc}
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="editorial-photo block h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </section>

          <SiteFooter internal />
        </>
      )}

      <EditorialLightbox
        items={lightboxItems}
        activeIndex={activeLightboxIndex}
        onChangeIndex={(nextIdx) => {
          const item = filteredPhotos[nextIdx];
          if (item) setOpenPhotoId(item.id);
        }}
        onClose={() => setOpenPhotoId(null)}
        ariaLabel="Gallery photograph viewer"
      />
    </main>
  );
}
