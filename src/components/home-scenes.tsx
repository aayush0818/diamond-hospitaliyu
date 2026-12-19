import { Link } from "@tanstack/react-router";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, RotateCcw, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";
import { MobileStickyStack } from "@/components/mobile-scroll-choreography";
import { Button } from "@/components/ui/button";
import { HOME_EVENTS_SECTION, HOME_RANGE_SECTION, type HomeRangeItem } from "@/lib/home-data";
import {
  computeTossVector,
  getStackLayerTransform,
  shouldTossCard,
  wrapStackIndex,
  type TossVector,
} from "@/lib/lookbook-stack";
import { buildResponsiveImageProps } from "@/lib/responsive-image";

export type RangeItem = HomeRangeItem;

const DEFAULT_TOSS_VECTOR: TossVector = { x: -460, y: -60, rotate: -18 };

function LookbookCard({
  item,
  depth,
  total,
  notesOpen,
  onToggleNotes,
  onCloseNotes,
  onToss,
}: {
  item: RangeItem;
  depth: 0 | 1 | 2;
  total: number;
  notesOpen: boolean;
  onToggleNotes: () => void;
  onCloseNotes: () => void;
  onToss: (vector: TossVector) => void;
}) {
  const isFront = depth === 0;
  const layer = getStackLayerTransform(depth);
  const prefersReducedMotion = useReducedMotion();
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-220, 0, 220], [-14, 0, 14]);
  const [isDragging, setIsDragging] = useState(false);
  const maxDragDistanceRef = useRef(0);

  const imgProps = buildResponsiveImageProps(item.image, "card", {
    eager: depth < 3,
  });
  const counterLabel = `${item.number} / ${String(total).padStart(2, "0")}`;

  return (
    <motion.div
      custom={DEFAULT_TOSS_VECTOR}
      initial={
        depth === 2
          ? { scale: 0.84, x: 28, y: -28, rotate: 7, opacity: 0 }
          : {
              scale: layer.scale,
              x: layer.x,
              y: layer.y,
              rotate: layer.rotate,
              opacity: layer.opacity,
            }
      }
      animate={{
        scale: layer.scale,
        x: layer.x,
        y: layer.y,
        rotate: layer.rotate,
        opacity: layer.opacity,
      }}
      exit={(vector?: TossVector) => {
        const v = vector ?? DEFAULT_TOSS_VECTOR;
        return prefersReducedMotion
          ? { opacity: 0, transition: { duration: 0.15 } }
          : {
              x: v.x,
              y: v.y,
              rotate: v.rotate,
              opacity: 0,
              scale: 0.94,
              transition: { type: "spring", stiffness: 220, damping: 25, mass: 0.85 },
            };
      }}
      transition={
        prefersReducedMotion
          ? { duration: 0.15 }
          : { type: "spring", stiffness: 320, damping: 28, mass: 0.85 }
      }
      style={{ zIndex: layer.zIndex, transformStyle: "preserve-3d" }}
      className="absolute inset-x-0 bottom-0 mx-auto w-[min(78vw,304px)]"
    >
      <motion.article
        data-lookbook-depth={depth}
        drag={isFront && !notesOpen && !prefersReducedMotion}
        dragElastic={0.92}
        dragMomentum={false}
        style={
          isFront
            ? { x: dragX, y: dragY, rotate: dragRotate }
            : undefined
        }
        whileDrag={{ scale: 1.02 }}
        onDragStart={() => {
          maxDragDistanceRef.current = 0;
          setIsDragging(true);
        }}
        onDrag={(_event, info) => {
          const dist = Math.hypot(info.offset.x, info.offset.y);
          if (dist > maxDragDistanceRef.current) {
            maxDragDistanceRef.current = dist;
          }
        }}
        onDragEnd={(_event, info) => {
          setIsDragging(false);
          const input = {
            offsetX: info.offset.x,
            offsetY: info.offset.y,
            velocityX: info.velocity.x,
            velocityY: info.velocity.y,
          };
          if (shouldTossCard(input)) {
            onToss(computeTossVector(input));
          } else {
            animate(dragX, 0, { type: "spring", stiffness: 420, damping: 30 });
            animate(dragY, 0, { type: "spring", stiffness: 420, damping: 30 });
          }
        }}
        className={`relative h-[376px] w-full overflow-hidden rounded-none border bg-[#141713] shadow-[0_24px_54px_-18px_rgba(0,0,0,0.88)] select-none ${
          isFront ? "touch-none border-ivory/20 cursor-grab active:cursor-grabbing" : "pointer-events-none border-ivory/12"
        }`}
      >
        <div
          onClick={() => {
            if (!isFront) return;
            if (maxDragDistanceRef.current > 8) {
              maxDragDistanceRef.current = 0;
              return;
            }
            onToggleNotes();
          }}
          className="relative h-full w-full"
        >
          <img
            {...imgProps}
            alt={item.alt}
            draggable={false}
            style={{ objectPosition: item.objectPosition }}
            className={`editorial-photo pointer-events-none h-full w-full object-cover transition-[filter,transform] duration-500 ${
              isFront ? (notesOpen ? "scale-[1.04] brightness-[0.42]" : "") : "brightness-[0.72]"
            }`}
          />

          {/* Top editorial metadata strip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-ink/75 via-ink/30 to-transparent"
          />
          <div className="pointer-events-none absolute inset-x-4 top-3.5 flex items-center justify-between gap-2">
            <span className="t-num text-[11px] tracking-[0.2em] text-gold">
              {counterLabel}
            </span>
            <span className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-ivory/70">
              Lookbook
            </span>
          </div>

          {/* Bottom title gradient scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink via-ink/65 to-transparent"
          />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-[1.9rem] leading-[1.04] text-ivory">
                {item.name}
              </h3>
              {isFront && !notesOpen ? (
                <button
                  type="button"
                  aria-expanded={notesOpen}
                  aria-label={`Inspect tasting notes for ${item.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleNotes();
                  }}
                  className="mt-2 inline-flex min-h-[32px] items-center gap-1.5 border-b border-gold/60 pb-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:border-ivory hover:text-ivory"
                >
                  <span>{isDragging ? "Release to toss" : "Tap for tasting notes"}</span>
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* Tasting Notes Drawer */}
        <AnimatePresence>
          {isFront && notesOpen ? (
            <motion.div
              key="tasting-notes-drawer"
              role="region"
              aria-label={`${item.name} tasting notes`}
              initial={prefersReducedMotion ? { opacity: 0 } : { y: "100%", opacity: 0.7 }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: "100%", opacity: 0.7 }}
              transition={{ duration: 0.36, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-0 z-20 flex flex-col justify-between border-t border-gold/45 bg-ink/95 p-5 backdrop-blur-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-ivory/14 pb-3.5">
                  <div>
                    <p className="eyebrow text-gold">Tasting Notes · {item.number}</p>
                    <h4 className="font-display mt-1.5 text-[1.75rem] leading-[1.05] text-ivory">
                      {item.name}
                    </h4>
                  </div>
                  <button
                    type="button"
                    aria-label={`Close tasting notes for ${item.name}`}
                    onClick={onCloseNotes}
                    className="inline-flex size-9 shrink-0 items-center justify-center border border-ivory/25 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                <p className="t-body mt-4 text-[15px] leading-relaxed text-ivory/85">
                  {item.description}
                </p>

                <div className="mt-4 border-t border-ivory/12 pt-3.5">
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.15em] text-gold/90">
                    Culinary Craft
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ivory/68">
                    100% Pure Vegetarian · Dedicated Jain &amp; Satvik kitchens · Bespoke live &amp; plated formats.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-ivory/15 pt-3.5">
                <Link
                  to="/menu"
                  className="t-button inline-flex min-h-[40px] items-center gap-2 border-b border-gold pb-0.5 uppercase text-gold transition-colors hover:text-ivory"
                >
                  Explore full menu <ArrowRight className="size-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => onToss(DEFAULT_TOSS_VECTOR)}
                  className="text-[10px] font-medium uppercase tracking-[0.16em] text-ivory/65 transition-colors hover:text-gold"
                >
                  Next card →
                </button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.article>
    </motion.div>
  );
}

export function RangeSwitcher({ items }: { items: readonly RangeItem[] }) {
  const [cursor, setCursor] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const exitVectorRef = useRef<TossVector>(DEFAULT_TOSS_VECTOR);

  const active = wrapStackIndex(cursor, items.length);
  const setActive = useCallback((index: number) => {
    setNotesOpen(false);
    setCursor(index);
  }, []);
  const current = items[active] ?? items[0];

  const handleToss = useCallback((vector: TossVector) => {
    exitVectorRef.current = vector;
    setNotesOpen(false);
    setCursor((prev) => prev + 1);
  }, []);

  const handleReset = useCallback(() => {
    exitVectorRef.current = { x: -320, y: 20, rotate: -10 };
    setNotesOpen(false);
    setCursor(0);
  }, []);

  const progress = items.length > 0 ? (active + 1) / items.length : 1;
  const visibleLayers = ([2, 1, 0] as const).filter((depth) => depth < items.length);

  return (
    <section
      data-range-switcher=""
      data-header-theme="dark"
      aria-label="The culinary range"
      className="bg-ink text-ivory"
    >
      {/* Mobile & Tablet (< lg): Kinetic Physics Card Stack ("Lookbook Flick") */}
      <div className="editorial-grid py-12 lg:hidden">
        <p className="eyebrow text-gold">{HOME_RANGE_SECTION.eyebrow}</p>
        <h2 data-mask-heading="" className="display-lg mt-3 max-w-xl">
          {HOME_RANGE_SECTION.headlineLines[0]}{" "}
          {HOME_RANGE_SECTION.headlineLines[1]}
        </h2>

        <div data-testid="range-mobile-preview" className="mt-5">
          <div className="relative mx-auto flex h-[414px] w-full max-w-[330px] items-end justify-center pb-1 [perspective:1200px]">
            <AnimatePresence initial={false} custom={exitVectorRef.current}>
              {visibleLayers.map((depth) => {
                const slot = cursor + depth;
                const item = items[wrapStackIndex(slot, items.length)];
                if (!item) return null;

                return (
                  <LookbookCard
                    key={`${slot}-${item.name}`}
                    item={item}
                    depth={depth}
                    total={items.length}
                    notesOpen={depth === 0 && notesOpen}
                    onToggleNotes={() => setNotesOpen((prev) => !prev)}
                    onCloseNotes={() => setNotesOpen(false)}
                    onToss={handleToss}
                  />
                );
              })}
            </AnimatePresence>
          </div>

          <p className="mt-4 text-center text-[10.5px] font-medium uppercase tracking-[0.18em] text-ivory/52">
            Swipe to toss · Tap to inspect
          </p>

          <div className="mt-3.5 flex items-center gap-3.5 border-t border-ivory/12 pt-3.5">
            <span
              data-testid="range-mobile-counter"
              className="t-num shrink-0 border border-gold/35 bg-ivory/[0.03] px-2.5 py-1 text-xs tracking-widest text-gold"
            >
              {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>

            <div
              aria-hidden="true"
              className="h-[1.5px] flex-1 overflow-hidden bg-ivory/15"
            >
              <motion.div
                className="h-full origin-left bg-gold"
                animate={{ scaleX: progress }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
              />
            </div>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset culinary stack to 01"
              className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors ${
                active > 0
                  ? "border-gold/55 text-gold hover:border-ivory hover:text-ivory"
                  : "border-ivory/18 text-ivory/55 hover:border-gold/50 hover:text-gold"
              }`}
            >
              <RotateCcw className="size-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop (lg+): Full-bleed sticky visual half + 10-cuisine editorial index */}
      <div className="hidden lg:grid lg:grid-cols-2 lg:items-start">
        <div
          data-testid="range-stage-frame"
          className="relative w-full overflow-hidden bg-[#141713] lg:sticky lg:top-0 lg:block lg:h-screen"
        >
          {items.map((item, index) => {
            const isActive = active === index;
            const imgProps = buildResponsiveImageProps(item.image, "feature", {
              eager: index === 0,
            });

            return (
              <div
                key={item.name}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                  isActive
                    ? "z-10 scale-100 opacity-100"
                    : "pointer-events-none z-0 scale-[1.035] opacity-0"
                }`}
              >
                <img
                  {...imgProps}
                  alt={item.alt}
                  style={{ objectPosition: item.objectPosition }}
                  className="h-full w-full object-cover"
                />
              </div>
            );
          })}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 z-20 flex items-baseline justify-between gap-4 px-6 pb-6 md:px-10 md:pb-8">
            <span className="t-num text-gold">
              {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <span className="font-display text-xl text-ivory md:text-2xl">{current?.name}</span>
          </div>
        </div>

        <div className="px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-14 lg:py-28 xl:px-20">
          <p className="eyebrow text-gold">{HOME_RANGE_SECTION.eyebrow}</p>
          <h2 data-mask-heading="" className="display-lg mt-5 max-w-xl">
            {HOME_RANGE_SECTION.headlineLines[0]}
            <br />
            {HOME_RANGE_SECTION.headlineLines[1]}
          </h2>
          <p className="t-body mt-5 max-w-lg text-ivory/72">{HOME_RANGE_SECTION.supporting}</p>

          <div data-testid="home-range-list" className="mt-9 border-b border-ivory/15 md:mt-10">
            {items.map((item, index) => {
              const isActive = active === index;
              return (
                <div key={item.name} className="border-t border-ivory/15">
                  <Button
                    variant="ghost"
                    type="button"
                    aria-expanded={isActive}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    className={`group relative grid h-auto min-h-[52px] w-full grid-cols-[2.5rem_1fr] gap-3 whitespace-normal rounded-none px-0 py-4 text-left hover:bg-transparent hover:text-gold focus-visible:text-gold focus-visible:ring-gold md:grid-cols-[2.75rem_1fr] md:gap-4 md:py-5 ${
                      isActive ? "text-gold" : "text-ivory"
                    }`}
                  >
                    <i
                      aria-hidden="true"
                      className={`absolute left-0 top-0 h-px bg-gold transition-[width] duration-500 ${
                        isActive ? "w-20" : "w-0 group-hover:w-20"
                      }`}
                    />
                    <span className="t-num pt-1.5">{item.number}</span>
                    <span>
                      <span className="t-accordion block transition-colors duration-300">
                        {item.name}
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none ${
                          isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <span className="overflow-hidden">
                          <span className="block max-w-md pb-1 pt-2 text-[15px] font-normal leading-6 text-ivory/75">
                            {item.description}
                          </span>
                        </span>
                      </span>
                    </span>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export type Occasion = {
  title: string;
  body: string;
  image: string;
  objectPosition?: string;
  imageClassName?: string;
};

export function OccasionScene({
  occasions,
  background,
}: {
  occasions: Occasion[];
  background: string;
}) {
  return (
    <section data-occasion="" data-header-theme="dark" className="relative bg-ink text-ivory">
      {/* Desktop sticky overlapping card choreography (lg+) */}
      <div className="hidden lg:block">
        <div className="sticky top-0 h-screen overflow-hidden">
          <img
            src={background}
            alt="Sunlit draped garden dining pavilion prepared for a celebration"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-ink/60" />
        </div>
        <div className="editorial-grid relative -mt-[100vh] grid gap-10 lg:grid-cols-12">
          <div className="sticky top-0 flex h-screen flex-col justify-center lg:col-span-5">
            <p className="eyebrow text-gold">{HOME_EVENTS_SECTION.eyebrow}</p>
            <h2 className="display-lg mt-6 max-w-md">{HOME_EVENTS_SECTION.headline}</h2>
            <p className="t-body mt-5 max-w-md text-ivory/82">{HOME_EVENTS_SECTION.supporting}</p>
            <Link
              to="/contact"
              className="t-button mt-8 flex w-fit items-center gap-3 border-b border-gold pb-2 uppercase text-gold transition-colors hover:text-ivory"
            >
              {HOME_EVENTS_SECTION.ctaLabel} <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="pb-[18vh] pt-[30vh] lg:col-span-7">
            {occasions.map((item, index) => (
              <article
                key={item.title}
                data-occasion-card={index}
                className="sticky top-[16vh] mb-[36vh] overflow-hidden border border-gold/35 bg-ink text-ivory"
              >
                <header className="flex h-16 items-center justify-between border-b border-gold/25 px-5 md:px-7">
                  <h3 className="t-accordion">
                    <Link
                      to="/events/$category"
                      params={{ category: item.title.toLowerCase().replace(" ", "-") }}
                      className="transition-colors hover:text-gold"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <span className="t-num text-gold">{String(index + 1).padStart(2, "0")}</span>
                </header>
                <div className="overflow-hidden bg-[#141713]">
                  <img
                    src={item.image}
                    alt={`${item.title} by Diamond Hospitality`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.objectPosition ?? "50% 50%" }}
                    className={`aspect-[16/9] w-full object-cover transition-transform duration-700 ${item.imageClassName ?? ""}`}
                  />
                </div>
                <div className="grid gap-5 border-t border-gold/20 px-5 py-5 md:grid-cols-[1fr_2fr] md:px-7">
                  <span className="eyebrow text-gold">Diamond Hospitality</span>
                  <p className="t-support text-ivory/75">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & tablet (< lg): Sticky overlapping card stack matching desktop choreography */}
      <div className="relative overflow-x-clip lg:hidden">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <img
            src={background}
            alt="Sunlit draped garden dining pavilion prepared for a celebration"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-28"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/82 via-ink/88 to-ink" />
        </div>

        <div className="editorial-grid relative -mt-[100svh] pb-14 pt-12">
          <div className="pb-6">
            <p className="eyebrow text-gold">{HOME_EVENTS_SECTION.eyebrow}</p>
            <h2 className="display-lg mt-3 max-w-md">{HOME_EVENTS_SECTION.headline}</h2>
            <p className="t-body mt-3 max-w-sm text-ivory/72">
              {HOME_EVENTS_SECTION.supporting}
            </p>
          </div>

          <MobileStickyStack
            items={occasions}
            getKey={(item) => item.title}
            baseTop={84}
            offsetStep={11}
            cardGapClassName="mb-6"
            tone="dark"
            showProgressBar
            renderCard={(item, index) => (
              <article
                data-occasion-mobile-card={index}
                className="overflow-hidden border border-gold/35 bg-[#161914] text-ivory shadow-[0_18px_42px_-18px_rgba(0,0,0,0.75)]"
              >
                <Link
                  to="/events/$category"
                  params={{ category: item.title.toLowerCase().replace(" ", "-") }}
                  className="group block active:scale-[0.99]"
                >
                  <header className="flex min-h-[48px] items-center justify-between border-b border-gold/25 px-4 py-2.5">
                    <h3 className="t-accordion text-ivory transition-colors group-hover:text-gold">
                      {item.title}
                    </h3>
                    <span className="t-num text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </header>
                  <div className="overflow-hidden bg-[#141713]">
                    <img
                      src={item.image}
                      alt={`${item.title} by Diamond Hospitality`}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: item.objectPosition ?? "50% 50%" }}
                      className={`aspect-[16/10] w-full object-cover ${item.imageClassName ?? ""}`}
                    />
                  </div>
                  <div className="flex items-end justify-between gap-3 border-t border-gold/20 px-4 py-3.5">
                    <p className="line-clamp-2 text-[14px] leading-snug text-ivory/78">
                      {item.body}
                    </p>
                    <ArrowRight className="size-4 shrink-0 text-gold transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </article>
            )}
          />

          <div className="relative z-20 mt-8">
            <Link
              to="/contact"
              className="t-button inline-flex min-h-[44px] items-center gap-3 border-b border-gold pb-1 uppercase text-gold transition-colors hover:text-ivory"
            >
              {HOME_EVENTS_SECTION.ctaLabel} <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export type Testimonial = { quote: string; source: string };
export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [ref, api] = useEmblaCarousel({ loop: true, duration: 55, align: "start", dragFree: true });
  const [selected, setSelected] = useState(0);
  const paused = useRef(false);
  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);
  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    api.on("select", update);
    update();
    const timer = window.setInterval(() => {
      if (!paused.current) api.scrollNext();
    }, 6500);
    return () => {
      window.clearInterval(timer);
      api.off("select", update);
    };
  }, [api]);
  return (
    <div
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
      onFocus={() => {
        paused.current = true;
      }}
      onBlur={() => {
        paused.current = false;
      }}
    >
      <div ref={ref} className="overflow-visible">
        <div className="flex">
          {items.map((item, index) => (
            <article
              key={`${item.source}-${index}`}
              className="mr-4 flex min-h-[25rem] min-w-0 flex-[0_0_88%] flex-col border border-ink/20 p-6 md:flex-basis-[43%] md:p-8 lg:flex-basis-[32%]"
            >
              <div className="flex justify-between text-[9px] uppercase tracking-[.14em] text-ink/45">
                <span className="text-ink/30">Rating pending</span>
                <span>Placeholder — not a verified review</span>
              </div>
              <p className="mt-8 text-xl leading-7 text-ink/80">“{item.quote}”</p>
              <p className="mt-auto pt-10 text-xs text-ink/50">{item.source}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-7 flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={prev}
          aria-label="Previous review"
          className="rounded-none border-ink/25"
        >
          <ArrowLeft />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={next}
          aria-label="Next review"
          className="rounded-none border-ink/25"
        >
          <ArrowRight />
        </Button>
        <span className="ml-auto text-xs tracking-[.16em]">
          {String(selected + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
