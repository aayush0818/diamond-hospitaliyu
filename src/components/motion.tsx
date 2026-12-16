import { useLocation } from "@tanstack/react-router";
import { createElement, useEffect, useRef, type ElementType, type ReactNode } from "react";

export function MotionRuntime() {
  const location = useLocation();
  const lenisRef = useRef<{
    scrollTo: (target: number, opts?: { immediate?: boolean; force?: boolean }) => void;
    resize?: () => void;
    destroy: () => void;
    raf: (t: number) => void;
    on: (ev: "scroll", cb: () => void) => void;
    start: () => void;
    stop: () => void;
  } | null>(null);

  // Mount ONE persistent Lenis smooth-scroll engine for desktop pointer devices.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isCompactOrTouch = window.matchMedia("(hover: none), (max-width: 1023px)").matches;
    if (isCompactOrTouch) return;

    let cancelled = false;
    let frame = 0;

    void Promise.all([import("lenis"), import("gsap/ScrollTrigger")]).then(
      ([lenisModule, triggerModule]) => {
        if (cancelled) return;
        const lenis = new lenisModule.default({
          duration: 1.15,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.8,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        lenisRef.current = lenis;
        if (window.location.pathname === "/gallery") {
          lenis.stop();
        }
        lenis.on("scroll", triggerModule.ScrollTrigger.update);
        const raf = (time: number) => {
          lenis.raf(time);
          frame = requestAnimationFrame(raf);
        };
        frame = requestAnimationFrame(raf);
      },
    );

    const onProgrammaticScroll = (event: Event) => {
      const detail = (event as CustomEvent<{ top?: number; immediate?: boolean }>).detail;
      if (typeof detail?.top !== "number" || !Number.isFinite(detail.top)) return;
      if (lenisRef.current) {
        lenisRef.current.resize?.();
        lenisRef.current.scrollTo(detail.top, {
          immediate: Boolean(detail.immediate),
          force: true,
        });
      } else {
        window.scrollTo({
          top: detail.top,
          behavior: detail.immediate ? "auto" : "smooth",
        });
      }
    };
    window.addEventListener("diamond:scroll-to", onProgrammaticScroll);

    return () => {
      cancelled = true;
      window.removeEventListener("diamond:scroll-to", onProgrammaticScroll);
      if (frame) cancelAnimationFrame(frame);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const hasHydratedRef = useRef(false);

  // Re-bind GSAP ScrollTrigger attributes cleanly on route change without tearing down Lenis.
  useEffect(() => {
    if (lenisRef.current) {
      if (location.pathname === "/gallery") {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }
    if (!location.hash) {
      if (lenisRef.current && location.pathname !== "/gallery") {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup = () => {};
    let cancelled = false;

    const afterPaint = new Promise<void>((resolve) => {
      if (hasHydratedRef.current) {
        requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 60)));
        return;
      }
      const start = () =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() =>
            setTimeout(() => {
              hasHydratedRef.current = true;
              resolve();
            }, 520),
          ),
        );
      if (document.readyState === "complete") start();
      else window.addEventListener("load", start, { once: true });
    });

    const isCompactOrTouch = window.matchMedia("(hover: none), (max-width: 1023px)").matches;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger"), afterPaint]).then(
      ([gsapModule, triggerModule]) => {
        if (cancelled) return;
        const gsap = gsapModule.gsap;
        const ScrollTrigger = triggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);

        const context = gsap.context(() => {
          const isVisible = (el: Element | null | undefined): el is HTMLElement =>
            Boolean(el && (el as HTMLElement).offsetParent !== null);

          document.querySelectorAll<HTMLElement>("[data-split]").forEach((element) => {
            if (!isVisible(element)) return;
            const chars = Array.from(element.querySelectorAll("[data-char]"));
            if (!chars.length) return;
            gsap.fromTo(
              chars,
              { opacity: 0, yPercent: 22 },
              {
                opacity: 1,
                yPercent: 0,
                duration: isCompactOrTouch ? 0.5 : 0.65,
                ease: "power3.out",
                stagger: { amount: isCompactOrTouch ? 0.32 : 0.55 },
                scrollTrigger: { trigger: element, start: "top 88%", once: true },
              },
            );
          });
          document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
            if (!isVisible(element)) return;
            gsap.fromTo(
              element,
              { opacity: 0, y: isCompactOrTouch ? 14 : 18 },
              {
                opacity: 1,
                y: 0,
                duration: isCompactOrTouch ? 0.55 : 1.1,
                ease: "power3.out",
                scrollTrigger: { trigger: element, start: "top 92%", once: true },
              },
            );
          });
          document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((element) => {
            if (!isVisible(element) || !element.parentElement) return;
            gsap.fromTo(
              element,
              { yPercent: isCompactOrTouch ? -3 : -5, scale: isCompactOrTouch ? 1.05 : 1.08 },
              {
                yPercent: isCompactOrTouch ? 3 : 5,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: element.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: isCompactOrTouch ? 0.6 : 1.1,
                },
              },
            );
          });
          document.querySelectorAll<HTMLElement>("[data-scale-scene]").forEach((element) => {
            if (!isVisible(element)) return;
            gsap.fromTo(
              element,
              { scale: isCompactOrTouch ? 0.96 : 0.94 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: element,
                  start: "top bottom",
                  end: "top 25%",
                  scrub: isCompactOrTouch ? 0.5 : 1,
                },
              },
            );
          });
          document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((element) => {
            if (!isVisible(element)) return;
            const kids = Array.from(element.children);
            if (!kids.length) return;
            gsap.fromTo(
              kids,
              { opacity: 0, y: isCompactOrTouch ? 16 : 34 },
              {
                opacity: 1,
                y: 0,
                duration: isCompactOrTouch ? 0.5 : 0.8,
                stagger: isCompactOrTouch ? 0.05 : 0.1,
                ease: "power3.out",
                scrollTrigger: { trigger: element, start: "top 90%", once: true },
              },
            );
          });
          document.querySelectorAll<HTMLElement>("[data-clip]").forEach((element) => {
            if (!isVisible(element)) return;
            gsap.fromTo(
              element,
              { clipPath: isCompactOrTouch ? "inset(16% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: isCompactOrTouch ? 0.65 : 1.2,
                ease: "power3.out",
                scrollTrigger: { trigger: element, start: "top 92%", once: true },
              },
            );
          });

          document.querySelectorAll<HTMLElement>("[data-hero-handoff]").forEach((section) => {
            if (!isVisible(section)) return;
            const image = section.querySelector<HTMLElement>("[data-hero-image]");
            const content = section.querySelector<HTMLElement>("[data-hero-content]");
            const reveal = "expo.out";
            if (image)
              gsap.fromTo(
                image,
                { scale: isCompactOrTouch ? 1.05 : 1.08 },
                { scale: 1, duration: isCompactOrTouch ? 1.1 : 1.8, ease: reveal },
              );
            const lines = Array.from(
              section.querySelectorAll<HTMLElement>("[data-hero-line] > span"),
            );
            const ctas = section.querySelector<HTMLElement>("[data-hero-ctas]");
            const banner = section.querySelector<HTMLElement>("[data-hero-banner]");
            if (lines.length)
              gsap.fromTo(
                lines,
                { yPercent: 110 },
                {
                  yPercent: 0,
                  duration: isCompactOrTouch ? 0.65 : 1,
                  stagger: 0.08,
                  delay: isCompactOrTouch ? 0.08 : 0.35,
                  ease: reveal,
                },
              );
            if (ctas && ctas.children.length)
              gsap.fromTo(
                Array.from(ctas.children),
                { y: 12, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.55,
                  stagger: 0.07,
                  delay: isCompactOrTouch ? 0.28 : 0.85,
                  ease: reveal,
                },
              );
            if (banner)
              gsap.fromTo(
                banner,
                { y: 10, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.55,
                  delay: isCompactOrTouch ? 0.38 : 1.05,
                  ease: reveal,
                },
              );
            if (content) {
              gsap.to(content, {
                yPercent: isCompactOrTouch ? 5 : 8,
                opacity: isCompactOrTouch ? 0.78 : 0.65,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.7,
                },
              });
            }
            if (image) {
              gsap.to(image, {
                scale: isCompactOrTouch ? 1.04 : 1.055,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.7,
                },
              });
            }
          });

          document.querySelectorAll<HTMLElement>("[data-mask-heading]").forEach((heading) => {
            if (!isVisible(heading)) return;
            gsap.fromTo(
              heading,
              { clipPath: "inset(0 0 110% 0)", yPercent: 20 },
              {
                clipPath: "inset(0 0 0% 0)",
                yPercent: 0,
                duration: isCompactOrTouch ? 0.6 : 1,
                ease: "power3.out",
                scrollTrigger: { trigger: heading, start: "top 90%", once: true },
              },
            );
          });

          document.querySelectorAll<HTMLElement>("[data-about-us]").forEach((section) => {
            if (!isVisible(section)) return;
            const frame = section.querySelector<HTMLElement>("[data-about-frame]");
            const photo = section.querySelector<HTMLElement>("[data-about-photo]");
            const label = section.querySelector<HTMLElement>("[data-about-label]");
            const lines = Array.from(
              section.querySelectorAll<HTMLElement>("[data-about-line] > span"),
            ).filter(isVisible);
            const paras = Array.from(
              section.querySelectorAll<HTMLElement>("[data-about-p]"),
            ).filter(isVisible);
            const timeline = gsap.timeline({
              scrollTrigger: { trigger: section, start: "top 86%", once: true },
            });
            if (frame)
              timeline.fromTo(
                frame,
                { clipPath: isCompactOrTouch ? "inset(0% 0% 18% 0%)" : "inset(0% 100% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: isCompactOrTouch ? 0.6 : 0.9,
                  ease: "expo.out",
                },
                0,
              );
            if (photo)
              timeline.fromTo(
                photo,
                { scale: 1.05 },
                { scale: 1, duration: isCompactOrTouch ? 0.75 : 1.2, ease: "expo.out" },
                0,
              );
            if (label)
              timeline.fromTo(
                label,
                { y: 10, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" },
                0.1,
              );
            if (lines.length)
              timeline.fromTo(
                lines,
                { yPercent: 112 },
                {
                  yPercent: 0,
                  duration: isCompactOrTouch ? 0.6 : 0.8,
                  ease: "power3.out",
                  stagger: 0.07,
                },
                0.18,
              );
            if (paras.length)
              timeline.fromTo(
                paras,
                { y: 12, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.08 },
                0.32,
              );
            if (photo) {
              gsap.fromTo(
                photo,
                { y: isCompactOrTouch ? "-2%" : "-3%" },
                {
                  y: isCompactOrTouch ? "2%" : "3%",
                  ease: "none",
                  scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.6,
                  },
                },
              );
            }
          });

          document.querySelectorAll<HTMLElement>("[data-stats-strip]").forEach((strip) => {
            if (!isVisible(strip)) return;
            const values = Array.from(
              strip.querySelectorAll<HTMLElement>("[data-stat-value]"),
            ).filter(isVisible);
            const labels = Array.from(
              strip.querySelectorAll<HTMLElement>("[data-stat-label]"),
            ).filter(isVisible);
            if (!values.length && !labels.length) return;
            const timeline = gsap.timeline({
              scrollTrigger: { trigger: strip, start: "top 86%", once: true },
            });
            if (values.length)
              timeline.fromTo(
                values,
                { y: 8, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.55, ease: "power2.out", stagger: 0.08 },
                0,
              );
            if (labels.length)
              timeline.fromTo(
                labels,
                { y: 8, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.45, ease: "power2.out", stagger: 0.08 },
                0.2,
              );
            values.forEach((element, index) => {
              const target = Number(element.dataset["statValue"] ?? 0);
              const counter = { n: 0 };
              timeline.to(
                counter,
                {
                  n: target,
                  duration: isCompactOrTouch ? 1.0 : 1.4,
                  ease: "power2.out",
                  onUpdate: () => {
                    element.textContent = Math.round(counter.n).toLocaleString("en-IN");
                  },
                },
                0.08 * index,
              );
            });
          });

          document.querySelectorAll<HTMLElement>("[data-offerings]").forEach((section) => {
            if (!isVisible(section)) return;
            const items = Array.from(
              section.querySelectorAll<HTMLElement>("[data-offerings-item]"),
            ).filter(isVisible);
            const image = section.querySelector<HTMLElement>("[data-offerings-image]");
            if (items.length)
              gsap.fromTo(
                items,
                { y: 18, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.65,
                  ease: "power3.out",
                  stagger: 0.06,
                  scrollTrigger: { trigger: section, start: "top 84%", once: true },
                },
              );
            if (isVisible(image))
              gsap.fromTo(
                image,
                { y: 18, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.8,
                  ease: "power3.out",
                  scrollTrigger: { trigger: section, start: "top 84%", once: true },
                },
              );
          });

          document.querySelectorAll<HTMLElement>("[data-steps]").forEach((row) => {
            if (!isVisible(row)) return;
            const kids = Array.from(row.children);
            if (!kids.length) return;
            gsap.fromTo(
              kids,
              { scaleY: 0, transformOrigin: "50% 100%" },
              {
                scaleY: 1,
                duration: 0.6,
                ease: "expo.out",
                stagger: 0.05,
                scrollTrigger: { trigger: row, start: "top 90%", once: true },
              },
            );
          });

          document
            .querySelectorAll<HTMLElement>("[data-experience-item]")
            .forEach((item, index) => {
              if (!isVisible(item)) return;
              const path = item.querySelector<SVGPathElement>("[data-icon-path]");
              if (path) {
                const length = path.getTotalLength();
                gsap.fromTo(
                  path,
                  { strokeDasharray: length, strokeDashoffset: length },
                  {
                    strokeDashoffset: 0,
                    duration: 0.85,
                    ease: "power2.out",
                    scrollTrigger: { trigger: item, start: "top 86%", once: true },
                  },
                );
              }
              const kids = Array.from(item.children);
              if (kids.length)
                gsap.fromTo(
                  kids,
                  { opacity: 0, y: 12 },
                  {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.08,
                    delay: index * 0.05,
                    scrollTrigger: { trigger: item, start: "top 86%", once: true },
                  },
                );
            });

          document.querySelectorAll<HTMLElement>("[data-about]").forEach((section) => {
            if (!isVisible(section)) return;
            const image = section.querySelector<HTMLElement>("[data-about-image]");
            const copy = section.querySelector<HTMLElement>("[data-about-copy]");
            if (isVisible(image))
              gsap.fromTo(
                image,
                { clipPath: "inset(10% 18% 10% 18% round 48% 0 48% 0)", scale: 1.06 },
                {
                  clipPath: "inset(0% 0% 0% 0% round 48% 0 48% 0)",
                  scale: 1,
                  duration: isCompactOrTouch ? 0.8 : 1.4,
                  ease: "power3.out",
                  scrollTrigger: { trigger: section, start: "top 80%", once: true },
                },
              );
            if (isVisible(copy))
              gsap.fromTo(
                copy,
                { y: 20, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.8,
                  ease: "power3.out",
                  scrollTrigger: { trigger: section, start: "top 82%", once: true },
                },
              );
          });

          document.querySelectorAll<HTMLElement>("[data-venue]").forEach((section) => {
            if (!isVisible(section)) return;
            const image = section.querySelector<HTMLElement>("[data-venue-image]");
            const logos = Array.from(
              section.querySelectorAll<HTMLElement>("[data-venue-logos] > *"),
            ).filter(isVisible);
            if (isVisible(image))
              gsap.fromTo(
                image,
                { clipPath: "inset(0 0 0 32% round 42% 0 0 42%)", scale: 1.05 },
                {
                  clipPath: "inset(0 0 0 0 round 42% 0 0 42%)",
                  scale: 1,
                  duration: 1.1,
                  ease: "power3.out",
                  scrollTrigger: { trigger: section, start: "top 75%", once: true },
                },
              );
            if (logos.length)
              gsap.fromTo(
                logos,
                { opacity: 0, y: 10 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.55,
                  stagger: 0.06,
                  scrollTrigger: { trigger: section, start: "top 68%", once: true },
                },
              );
          });

          document.querySelectorAll<HTMLElement>("[data-venue-showcase]").forEach((section) => {
            if (!isVisible(section)) return;
            const clips = Array.from(
              section.querySelectorAll<HTMLElement>("[data-venue-clip]"),
            ).filter(isVisible);
            const headers = Array.from(
              section.querySelectorAll<HTMLElement>("[data-venue-header]"),
            ).filter(isVisible);
            const line = section.querySelector<HTMLElement>("[data-venue-line]");
            if (clips.length) {
              gsap.fromTo(
                clips,
                { clipPath: "inset(100% 0% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: isCompactOrTouch ? 0.65 : 0.95,
                  stagger: 0.1,
                  ease: "power3.out",
                  scrollTrigger: { trigger: section, start: "top 82%", once: true },
                },
              );
            }
            if (headers.length) {
              gsap.fromTo(
                headers,
                { opacity: 0, y: 14 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.65,
                  stagger: 0.1,
                  delay: 0.12,
                  ease: "power3.out",
                  scrollTrigger: { trigger: section, start: "top 82%", once: true },
                },
              );
            }
            if (isVisible(line)) {
              gsap.fromTo(
                line,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 0.8,
                  ease: "power3.out",
                  scrollTrigger: { trigger: line, start: "top 90%", once: true },
                },
              );
            }
          });

          document.querySelectorAll<HTMLElement>("[data-final-cta]").forEach((section) => {
            if (!isVisible(section)) return;
            const lines = Array.from(
              section.querySelectorAll<HTMLElement>("[data-cta-line] > span"),
            ).filter(isVisible);
            const copy = section.querySelector<HTMLElement>("[data-cta-copy]");
            const btn = section.querySelector<HTMLElement>("[data-cta-btn]");
            const timeline = gsap.timeline({
              scrollTrigger: { trigger: section, start: "top 85%", once: true },
            });
            if (lines.length)
              timeline.fromTo(
                lines,
                { yPercent: 108 },
                { yPercent: 0, duration: 0.75, stagger: 0.1, ease: "power3.out" },
                0,
              );
            if (isVisible(copy))
              timeline.fromTo(
                copy,
                { opacity: 0, y: 12 },
                { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
                0.3,
              );
            if (isVisible(btn))
              timeline.fromTo(
                btn,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
                0.45,
              );
          });

          document.querySelectorAll<HTMLElement>("[data-community-entry]").forEach((entry) => {
            if (!isVisible(entry)) return;
            const date = entry.querySelector<HTMLElement>("[data-community-date]");
            const tl = gsap.timeline({
              scrollTrigger: { trigger: entry, start: "top 86%", once: true },
            });
            if (isVisible(date)) {
              tl.fromTo(
                date,
                { yPercent: 75, opacity: 0 },
                { yPercent: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
                0,
              );
            }
            tl.fromTo(
              entry,
              { opacity: 0.35, y: 14 },
              { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
              0,
            );
          });

          document.querySelectorAll<HTMLElement>("[data-community-org-grid]").forEach((grid) => {
            if (!isVisible(grid)) return;
            const kids = Array.from(grid.children);
            if (!kids.length) return;
            gsap.fromTo(
              kids,
              { opacity: 0, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.05,
                ease: "power3.out",
                scrollTrigger: { trigger: grid, start: "top 86%", once: true },
              },
            );
          });

          // Desktop-only scrubbed/pinned scenes (mobile uses tailored native layouts).
          if (!isCompactOrTouch) {
            document.querySelectorAll<HTMLElement>("[data-scale-build]").forEach((section) => {
              const number = section.querySelector<HTMLElement>("[data-scale-number]");
              const label = section.querySelector<HTMLElement>("[data-scale-label]");
              const script = section.querySelector<HTMLScriptElement>("[data-scale-stages]");
              if (!number || !label || !script) return;
              const stages = JSON.parse(script.textContent ?? "[]") as [string, string][];
              let current = -1;
              ScrollTrigger.create({
                trigger: section,
                start: "top top",
                end: "bottom bottom",
                onUpdate: (self) => {
                  const index = Math.min(
                    stages.length - 1,
                    Math.floor(self.progress * stages.length),
                  );
                  const stage = stages[index];
                  if (index === current || !stage) return;
                  current = index;
                  number.textContent = stage[0];
                  label.textContent = stage[1];
                  gsap.fromTo(
                    [number, label],
                    { y: 24, opacity: 0.25 },
                    { y: 0, opacity: 1, duration: 0.55 },
                  );
                },
              });
            });

            document.querySelectorAll<HTMLElement>("[data-occasion]").forEach((section) => {
              const cards = Array.from(
                section.querySelectorAll<HTMLElement>("[data-occasion-card]"),
              );
              const setStack = (active: number) =>
                cards.forEach((card, index) => {
                  const distance = active - index;
                  const isPast = distance > 0;
                  gsap.to(card, {
                    y: isPast ? -Math.min(distance, 4) * 44 : 0,
                    scale: isPast ? 1 - Math.min(distance, 4) * 0.008 : 1,
                    zIndex: index + 1,
                    duration: 0.9,
                    ease: "power3.out",
                    overwrite: true,
                  });
                });
              cards.forEach((card, index) => {
                ScrollTrigger.create({
                  trigger: card,
                  start: "top 48%",
                  end: "bottom 35%",
                  onEnter: () => setStack(index),
                  onEnterBack: () => setStack(index),
                });
              });
            });

            // Small image expands into a full-bleed image, scrubbed by scroll.
            document.querySelectorAll<HTMLElement>("[data-flip-scene]").forEach((scene) => {
              const target = scene.querySelector<HTMLElement>("[data-flip-target]");
              const caption = scene.querySelector<HTMLElement>("[data-flip-caption]");
              if (!target) return;
              const timeline = gsap.timeline({
                scrollTrigger: {
                  trigger: scene,
                  start: "top top",
                  end: "bottom bottom",
                  scrub: 0.6,
                },
              });
              timeline.fromTo(
                target,
                { clipPath: "inset(26% 33% 26% 33%)", scale: 1.16 },
                { clipPath: "inset(0% 0% 0% 0%)", scale: 1, ease: "none" },
                0,
              );
              if (caption)
                timeline.fromTo(
                  caption,
                  { opacity: 1, y: 0 },
                  { opacity: 0, y: -30, ease: "none" },
                  0,
                );
            });

            // Pinned scene: content advances while the section holds.
            document.querySelectorAll<HTMLElement>("[data-pin]").forEach((section) => {
              const layers = section.querySelectorAll<HTMLElement>("[data-pin-layer]");
              const timeline = gsap.timeline({
                scrollTrigger: {
                  trigger: section,
                  start: "top top",
                  end: "+=110%",
                  pin: true,
                  scrub: 0.5,
                  anticipatePin: 1,
                },
              });
              layers.forEach((layer, index) => {
                timeline.fromTo(
                  layer,
                  { opacity: 0, y: 60 },
                  { opacity: 1, y: 0, ease: "power2.out" },
                  index * 0.9,
                );
                if (index < layers.length - 1)
                  timeline.to(layer, { opacity: 0, y: -60, ease: "power2.in" }, index * 0.9 + 0.7);
              });
            });

            // Sticky stacked cards: each card recedes as the next one arrives.
            document.querySelectorAll<HTMLElement>("[data-sticky-stack]").forEach((stack) => {
              const cards = Array.from(stack.children) as HTMLElement[];
              cards.forEach((card, index) => {
                const next = cards[index + 1];
                if (!next) return;
                gsap.to(card, {
                  scale: 0.93,
                  opacity: 0.45,
                  ease: "none",
                  scrollTrigger: {
                    trigger: next,
                    start: "top bottom",
                    end: "top center",
                    scrub: true,
                  },
                });
              });
            });

            // Horizontal strip travelling sideways while the page scrolls down.
            document.querySelectorAll<HTMLElement>("[data-hstrip]").forEach((section) => {
              const track = section.querySelector<HTMLElement>("[data-hstrip-track]");
              if (!track) return;
              const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);
              gsap.to(track, {
                x: () => -distance(),
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top top",
                  end: () => `+=${distance()}`,
                  pin: true,
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                  anticipatePin: 1,
                },
              });
            });

            // Marquees driven by scroll speed and direction.
            document.querySelectorAll<HTMLElement>("[data-marquee]").forEach((track) => {
              const tween = gsap.to(track, {
                xPercent: -50,
                repeat: -1,
                duration: 22,
                ease: "none",
              });
              ScrollTrigger.create({
                trigger: track,
                start: "top bottom",
                end: "bottom top",
                onUpdate: (self) => {
                  const velocity = gsap.utils.clamp(-6, 6, self.getVelocity() / 260);
                  tween.timeScale(
                    velocity === 0 ? 1 : (velocity < 0 ? -1 : 1) * Math.max(1, Math.abs(velocity)),
                  );
                  gsap.to(tween, { timeScale: 1, duration: 0.9, overwrite: true });
                },
              });
            });
          }

          // Numbers ticking up when they enter view.
          document.querySelectorAll<HTMLElement>("[data-count]").forEach((element) => {
            const value = Number(element.dataset["count"] ?? 0);
            const counter = { n: 0 };
            gsap.to(counter, {
              n: value,
              duration: isCompactOrTouch ? 1.1 : 1.8,
              ease: "power2.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
              onUpdate: () => {
                element.textContent = Math.round(counter.n).toLocaleString();
              },
            });
          });
        });
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          lenisRef.current?.resize?.();
        });
        cleanup = () => {
          context.revert();
        };
      },
    );

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [location.pathname]);

  return null;
}

/** Splits into whole words (never breaking mid-word) then letters inside each word. */
export function SplitReveal({
  as = "span",
  children,
  className = "",
}: {
  as?: ElementType;
  children: string;
  className?: string;
}) {
  const lines = children.split("\n");
  return createElement(
    as,
    { className, "data-split": "", "aria-label": children },
    lines.map((line, lineIndex) =>
      createElement(
        "span",
        { key: `line-${lineIndex}`, className: "block" },
        line
          .split(" ")
          .filter(Boolean)
          .map((word, wordIndex) =>
            createElement(
              "span",
              {
                key: `${word}-${wordIndex}`,
                "aria-hidden": true,
                className: "inline-block overflow-hidden whitespace-nowrap align-bottom",
              },
              Array.from(word).map((char, charIndex) =>
                createElement(
                  "span",
                  { key: `${char}-${charIndex}`, "data-char": "", className: "inline-block" },
                  char,
                ),
              ),
              createElement("span", { key: "sp", className: "inline-block" }, "\u00a0"),
            ),
          ),
      ),
    ),
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={className} data-reveal="">
      {children}
    </div>
  );
}

export function Stagger({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={className} data-stagger="">
      {children}
    </div>
  );
}

export function ClipImage({
  src,
  alt,
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`} data-clip="">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        data-parallax=""
        className={`absolute -inset-y-[8%] inset-x-0 h-[116%] w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

export function LetterHover({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const replay = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void import("gsap").then(({ gsap }) =>
      gsap.fromTo(
        ref.current?.querySelectorAll("span") ?? [],
        { opacity: 0, yPercent: 60 },
        { opacity: 1, yPercent: 0, duration: 0.3, ease: "power2.out", stagger: { amount: 0.28 } },
      ),
    );
  };
  return (
    <span
      ref={ref}
      onMouseEnter={replay}
      aria-label={children}
      className="inline-flex overflow-hidden"
    >
      {Array.from(children).map((char, index) => (
        <span aria-hidden="true" className="inline-block" key={`${char}-${index}`}>
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </span>
  );
}
