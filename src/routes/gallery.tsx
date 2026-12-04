import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import hero from "@/assets/diamond-hero.jpg";
import hall from "@/assets/diamond-hall.jpg";
import menu from "@/assets/diamond-menu.jpg";
import featured from "@/assets/diamond-featured.jpg";
import wedding from "@/assets/diamond-wedding.jpg";
import chaat from "@/assets/live-chaat.jpg";
import liveDessert from "@/assets/live-dessert.jpg";
import destination from "@/assets/venue-destination.jpg";
import gift from "@/assets/diamond-gift.jpg";
import upload2 from "@/assets/diamond-upload-2.jpg.asset.json";
import upload3 from "@/assets/diamond-upload-3.jpg.asset.json";
import upload4 from "@/assets/diamond-upload-4.jpg.asset.json";
import upload6 from "@/assets/diamond-upload-6.jpg.asset.json";
import { assetUrl } from "@/lib/asset-url";
import { cuisines } from "@/lib/content";
import { SiteFooter, SiteHeader } from "@/components/site";
import { Pending } from "@/components/editorial";
import { ClosingPlan, HeroLines } from "@/components/internal";

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [
    { title: "Gallery | Diamond Hospitality" },
    { name: "description", content: "Menus, decor, food and presentation from Diamond Hospitality occasions." },
    { property: "og:title", content: "Gallery | Diamond Hospitality" },
    { property: "og:description", content: "A visual record of tables made for the occasion." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: GalleryPage,
});

const categories = ["Menu", "Mood & Style", "Decor", "Food", "BGM", "Presentation"] as const;
type Category = (typeof categories)[number];
type Photo = { src: string; alt: string; category: Category; shape: "tall" | "wide" | "square" | "feature" };

const photos: Photo[] = [
  { src: menu, alt: "A banquet menu spread", category: "Menu", shape: "feature" },
  { src: hero, alt: "A table laid for guests", category: "Mood & Style", shape: "tall" },
  { src: hall, alt: "A banquet hall prepared for an occasion", category: "Decor", shape: "wide" },
  { src: featured, alt: "A plated vegetarian dish", category: "Presentation", shape: "square" },
  { src: assetUrl(upload4.url), alt: "A wedding celebration", category: "Mood & Style", shape: "wide" },
  { src: chaat, alt: "A live chaat station", category: "Food", shape: "tall" },
  { src: wedding, alt: "A wedding table", category: "Decor", shape: "square" },
  { src: assetUrl(upload3.url), alt: "An outdoor occasion", category: "Decor", shape: "feature" },
  { src: liveDessert, alt: "Desserts finished for guests", category: "Presentation", shape: "tall" },
  { src: gift, alt: "A celebration gift box", category: "Presentation", shape: "square" },
  { src: assetUrl(upload2.url), alt: "An occasion setting", category: "Mood & Style", shape: "square" },
  { src: destination, alt: "A destination venue", category: "Mood & Style", shape: "wide" },
  { src: assetUrl(upload6.url), alt: "A private dinner", category: "Menu", shape: "tall" },
  ...cuisines.map((cuisine, index) => ({ src: cuisine.image, alt: cuisine.name, category: (index % 3 === 0 ? "Menu" : "Food") as Category, shape: (index % 3 === 0 ? "square" : index % 3 === 1 ? "tall" : "wide") as Photo["shape"] })),
];

const shapeClass: Record<Photo["shape"], string> = {
  tall: "row-span-2 aspect-[3/4] md:aspect-auto",
  wide: "md:col-span-2 aspect-[16/10] md:aspect-auto",
  square: "aspect-square md:aspect-auto",
  feature: "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto",
};

function GalleryPage() {
  const [filter, setFilterNow] = useState<Category | "All">("All");
  const [fading, setFading] = useState(false);
  const setFilter = (next: Category | "All") => { if (next === filter) return; setFading(true); window.setTimeout(() => { setFilterNow(next); setFading(false); }, 180); };
  const [open, setOpen] = useState<number | null>(null);
  const shown = useMemo(() => photos.filter((photo) => filter === "All" || photo.category === filter), [filter]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const step = (delta: number) => setOpen((current) => (current === null ? null : (current + delta + shown.length) % shown.length));

  useEffect(() => {
    if (open === null) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; previousFocus?.focus(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open === null]);

  const current = open === null ? null : shown[open];

  return <main className="bg-ivory text-ink"><SiteHeader light />
    <section data-header-theme="light" className="pb-12 pt-36 md:pt-44"><div className="editorial-grid grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8"><p className="eyebrow text-gold">Gallery</p><h1 className="display-xl mt-6 text-[clamp(2.6rem,6.4vw,5.6rem)]"><HeroLines lines={["A visual record of", "the Diamond table."]} mobile={["A visual", "record of the", "Diamond table."]} /></h1></div>
      <p className="ih-fade self-end text-base leading-8 text-ink/65 lg:col-span-4" style={{ animationDelay: "550ms" }}>The gallery should be organised around the things guests actually experience rather than as a generic image grid.</p>
    </div></section>

    <section data-header-theme="light" className="pb-24 md:pb-36"><div className="editorial-grid">
      <div role="toolbar" aria-label="Filter gallery" className="flex flex-wrap gap-x-8 gap-y-3 border-y border-ink/15 py-5">
        {(["All", ...categories] as const).map((category) => (
          <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)} className={`relative pb-1 text-xs uppercase tracking-[.14em] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 ${filter === category ? "text-ink after:scale-x-100" : "text-ink/50 after:scale-x-0 hover:text-ink"}`}>{category}</button>
        ))}
      </div>
      {shown.length === 0 ? (
        <Pending>Photographs for {filter} pending</Pending>
      ) : (
        <div key={filter} style={{ opacity: fading ? 0 : 1, transition: "opacity 180ms" }} className="mt-10 grid grid-cols-1 gap-4 md:auto-rows-[15rem] md:grid-cols-4 md:[grid-auto-flow:dense]">
          {shown.map((photo, index) => (
            <button key={`${photo.alt}-${index}`} type="button" onClick={() => setOpen(index)} aria-label={`Open ${photo.alt}`} style={{ animationDelay: `${Math.min(index, 10) * 50}ms` }} className={`gallery-enter group relative overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${shapeClass[photo.shape]}`}>
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]" />
              <span className="absolute bottom-3 left-3 bg-ivory/90 px-2 py-1 text-[10px] uppercase tracking-[.14em] opacity-0 transition-opacity duration-300 group-hover:opacity-100">{photo.category}</span>
            </button>
          ))}
        </div>
      )}
      {filter === "BGM" ? null : <Pending>Additional approved photographs pending; BGM category awaiting media</Pending>}
    </div></section>

    {current ? (
      <div role="dialog" aria-modal="true" aria-label={current.alt} className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 text-ivory"
        onTouchStart={(event) => { touchX.current = event.touches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => { const start = touchX.current; const end = event.changedTouches[0]?.clientX; if (start !== null && end !== undefined && Math.abs(end - start) > 50) step(end < start ? 1 : -1); touchX.current = null; }}>
        <img key={current.src} src={current.src} alt={current.alt} className="gallery-enter max-h-[84vh] max-w-[90vw] object-contain" />
        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[.14em] text-ivory/70">{current.alt} · {(open ?? 0) + 1} / {shown.length}</p>
        <button ref={closeRef} type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute right-5 top-5 p-3 hover:text-gold"><X /></button>
        <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 p-3 hover:text-gold md:left-8"><ChevronLeft className="size-7" /></button>
        <button type="button" onClick={() => step(1)} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 p-3 hover:text-gold md:right-8"><ChevronRight className="size-7" /></button>
      </div>
    ) : null}

    <ClosingPlan />
    <SiteFooter />
  </main>;
}
