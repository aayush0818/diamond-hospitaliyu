import { useEffect, useState, type RefObject } from "react";

/**
 * Triggers once when `ref` enters the expanded viewport (`rootMargin`).
 * Ideal for deferring heavy client-only mounts (Three.js, MapLibre) until scrolled nearby.
 */
export function useInViewOnce(
  ref: RefObject<Element | null>,
  rootMargin = "320px 0px"
): boolean {
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (hasEntered) return;
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasEntered, ref, rootMargin]);

  return hasEntered;
}

/**
 * Continuously tracks whether `ref` intersects the viewport (with optional margin).
 * Ideal for pausing off-screen background videos and continuous marquee ribbons.
 */
export function useIsInView(
  ref: RefObject<Element | null>,
  options: { rootMargin?: string; initialValue?: boolean } = {}
): boolean {
  const { rootMargin = "120px 0px", initialValue = true } = options;
  const [inView, setInView] = useState(initialValue);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
