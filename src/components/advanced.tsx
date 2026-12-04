import { Suspense, lazy, useEffect, useRef, useState, type ReactNode } from "react";
import diamondStill from "@/assets/diamond-gem.jpg";

const DiamondScene = lazy(() => import("./DiamondScene"));

/** Rotating 3D diamond. Client-only; falls back to a still on touch / reduced motion. */
export function Diamond3D({ className = "" }: { className?: string }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const webgl = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
    setEnabled(!reduced && !small && webgl);
  }, []);

  const still = <img src={diamondStill} alt="A faceted diamond catching gold light" loading="lazy" width={1024} height={1024} className="h-full w-full object-contain" />;

  return (
    <div className={className}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(201,138,61,0.28),transparent_65%)]" />
      <div className="relative h-full w-full">
        {enabled ? <Suspense fallback={still}><DiamondScene /></Suspense> : still}
      </div>
      {enabled && <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-ivory/40">Drag to spin</p>}
    </div>
  );
}

/** A small image that grows into a full-bleed image as the section scrolls. */
export function ScrollFlipImage({ src, alt, eyebrow, title }: { src: string; alt: string; eyebrow: string; title: string }) {
  return (
    <section data-flip-scene="" className="relative h-[220vh] bg-ink text-ivory">
      <div className="sticky top-0 h-screen overflow-hidden">
        <img src={src} alt={alt} loading="lazy" data-flip-target="" className="absolute inset-0 h-full w-full object-cover will-change-[clip-path]" />
        <div className="pointer-events-none absolute inset-0 bg-ink/30" />
        <div data-flip-caption="" className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <p className="eyebrow text-gold">{eyebrow}</p>
          <p className="display-lg mt-5 max-w-4xl text-4xl md:text-7xl">{title}</p>
        </div>
      </div>
    </section>
  );
}

export function StickyStack({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div data-sticky-stack="" className={className}>{children}</div>;
}

export function StickyCard({ index, children, className = "" }: { index: number; children: ReactNode; className?: string }) {
  return <div style={{ top: `${6 + index * 1.5}rem` }} className={`sticky origin-top will-change-transform ${className}`}>{children}</div>;
}

export function HorizontalStrip({ children, heading }: { children: ReactNode; heading: string }) {
  return (
    <section data-hstrip="" className="relative overflow-hidden bg-ink py-20 text-ivory">
      <div className="mx-auto mb-10 max-w-[1500px] px-5 md:px-8"><p className="eyebrow text-gold">{heading}</p></div>
      <div data-hstrip-track="" className="flex gap-5 px-5 will-change-transform md:px-8">{children}</div>
    </section>
  );
}

export function CountUp({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  return (
    <div className="border-t border-current/15 pt-6">
      <p className="font-display text-5xl md:text-7xl"><span data-count={value}>0</span>{suffix}</p>
      <p className="mt-3 text-xs uppercase tracking-[0.18em] opacity-60">{label}</p>
    </div>
  );
}

/** Hovering a row floats a preview image near the cursor. */
export function HoverImage({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  const preview = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const move = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = preview.current;
    if (!node) return;
    const rect = event.currentTarget.getBoundingClientRect();
    node.style.transform = `translate3d(${event.clientX - rect.left - 110}px, ${event.clientY - rect.top - 80}px, 0)`;
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setVisible(!window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.matchMedia("(hover: hover)").matches)}
      onMouseLeave={() => setVisible(false)}
      onMouseMove={move}
    >
      {children}
      <div ref={preview} aria-hidden="true" className={`pointer-events-none absolute left-0 top-0 z-20 hidden w-[220px] overflow-hidden transition-opacity duration-300 md:block ${visible ? "opacity-100" : "opacity-0"}`}>
        <img src={src} alt={alt} loading="lazy" className="h-[160px] w-full object-cover" />
      </div>
    </div>
  );
}
