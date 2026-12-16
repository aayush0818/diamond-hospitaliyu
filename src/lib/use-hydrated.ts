import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Returns `false` during SSR and the initial client hydration pass so the server
 * and client always render identical DOM structures, then flips to `true` cleanly
 * after mount. Prevents React hydration mismatches from browser-only media queries.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}

/**
 * Hydration-safe wrapper around Framer Motion's `useReducedMotion()`.
 * Always returns `false` on SSR and initial hydration pass so reduced-motion
 * viewports never diverge from server HTML.
 */
export function useClientReducedMotion(): boolean {
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();
  return hydrated && Boolean(prefersReducedMotion);
}
