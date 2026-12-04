import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { stepLightboxIndex, type VenueGalleryPhoto } from "@/lib/venues-data";

export interface VenueLightboxProps {
  venueName: string;
  locationLabel: string;
  photos: readonly VenueGalleryPhoto[];
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function VenueLightbox({
  venueName,
  locationLabel,
  photos,
  activeIndex,
  onChangeIndex,
  onClose,
}: VenueLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const current = photos[activeIndex] ?? photos[0];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onChangeIndex(stepLightboxIndex(activeIndex, 1, photos.length));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onChangeIndex(stepLightboxIndex(activeIndex, -1, photos.length));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, onChangeIndex, onClose, photos.length]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${venueName} photography gallery`}
      data-testid="venue-lightbox"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#161915]/96 px-4 py-5 text-[#FAF8F3] backdrop-blur-sm sm:px-8 sm:py-7"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top bar */}
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 border-b border-[#FAF8F3]/12 pb-4">
        <div>
          <p className="eyebrow text-[#C1984C]">{locationLabel}</p>
          <p className="mt-1 font-display text-[22px] leading-tight text-[#FAF8F3]">{venueName}</p>
        </div>

        <div className="flex items-center gap-4">
          <span className="t-num text-[#D9C8AC]" data-testid="venue-lightbox-counter">
            {String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            data-testid="venue-lightbox-close"
            className="inline-flex size-10 items-center justify-center border border-[#FAF8F3]/22 text-[#FAF8F3] transition-colors hover:border-[#C1984C] hover:text-[#C1984C]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main image stage */}
      <div className="relative mx-auto flex min-h-0 w-full max-w-[1360px] flex-1 items-center justify-center py-4 sm:px-14">
        <button
          type="button"
          onClick={() => onChangeIndex(stepLightboxIndex(activeIndex, -1, photos.length))}
          aria-label="Previous photograph"
          data-testid="venue-lightbox-prev"
          className="absolute left-0 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-[#FAF8F3]/22 bg-[#161915]/80 text-[#FAF8F3] transition-colors hover:border-[#C1984C] hover:text-[#C1984C]"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>

        <figure className="flex max-h-full max-w-full flex-col items-center">
          <img
            key={current.id}
            src={current.src}
            alt={current.alt}
            className="venue-photo-reveal max-h-[66vh] w-auto max-w-full object-contain shadow-2xl"
          />
          <figcaption className="mt-4 max-w-[680px] text-center text-[14px] text-[#D9C8AC]">
            {current.caption}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onChangeIndex(stepLightboxIndex(activeIndex, 1, photos.length))}
          aria-label="Next photograph"
          data-testid="venue-lightbox-next"
          className="absolute right-0 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-[#FAF8F3]/22 bg-[#161915]/80 text-[#FAF8F3] transition-colors hover:border-[#C1984C] hover:text-[#C1984C]"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom thumbnail selector */}
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-center gap-2 border-t border-[#FAF8F3]/12 pt-4">
        {photos.map((photo, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={`View image ${idx + 1}: ${photo.caption}`}
              aria-current={isCurrent ? "true" : undefined}
              className={`relative h-12 w-20 overflow-hidden border transition-all sm:h-14 sm:w-24 ${
                isCurrent
                  ? "border-[#C1984C] opacity-100"
                  : "border-[#FAF8F3]/15 opacity-55 hover:opacity-90"
              }`}
            >
              <img src={photo.src} alt="" className="h-full w-full object-cover" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
