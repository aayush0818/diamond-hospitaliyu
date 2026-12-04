import { useEffect, useState, type RefObject } from "react";
import type { OccasionData } from "@/lib/events-data";

export function useOccasionScrollSpy(
  containerRef: RefObject<HTMLElement | null>,
  categorySlug: string,
  occasions: readonly OccasionData[],
) {
  const [activeSlug, setActiveSlug] = useState<string>(occasions[0]?.slug ?? "");

  useEffect(() => {
    setActiveSlug(occasions[0]?.slug ?? "");
  }, [categorySlug, occasions]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || occasions.length === 0) return;
    const nodes = Array.from(container.querySelectorAll<HTMLElement>("[data-occasion-section]"));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        const match = visible[0]?.target.getAttribute("data-occasion-section");
        if (match) setActiveSlug(match);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: 0.05 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [containerRef, categorySlug, occasions.length]);

  const jumpTo = (slug: string) => {
    setActiveSlug(slug);
    const target = document.getElementById(`occasion-${slug}`);
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  return { activeSlug, jumpTo };
}
