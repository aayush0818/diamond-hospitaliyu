import { useEffect, useRef, useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/site";
import diamondFilm from "@/assets/diamond-cut-scroll-vp9.webm.asset.json";
import diamondStill from "@/assets/diamond-cut-still.png";
import { assetUrl } from "@/lib/asset-url";

const facets = [
  { number: "01", title: "Food", copy: "What goes on the table — cuisine, menus, live stations, desserts", accent: "wine" },
  { number: "02", title: "People", copy: "Chefs, service teams, captains, planners, operations", accent: "gold" },
  { number: "03", title: "Place", copy: "The venue — intimate spaces to hotels, destinations, large grounds", accent: "wine" },
  { number: "04", title: "Scale", copy: "Small gatherings to massive events — infrastructure, staff, logistics", accent: "gold" },
  { number: "05", title: "Service", copy: "Setup, timing, presentation, guest service, execution", accent: "wine" },
  { number: "06", title: "Moment", copy: "The wedding, celebration, occasion, milestone itself", accent: "gold" },
] as const;

export function DiamondCutStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const width = window.matchMedia("(max-width: 767px)");
    const update = () => { setReduced(motion.matches); setCompact(width.matches); };
    update();
    motion.addEventListener("change", update);
    width.addEventListener("change", update);
    return () => { motion.removeEventListener("change", update); width.removeEventListener("change", update); };
  }, []);

  useEffect(() => {
    if (reduced || compact) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    let frame = 0;
    let targetTime = 0;
    let currentTime = 0;
    let ready = false;
    const onReady = () => { ready = true; video.pause(); video.currentTime = 0.01; };
    const update = () => {
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      targetTime = progress * Math.max(0.01, video.duration - 0.08);
      setActive(Math.min(facets.length - 1, Math.floor(progress * facets.length)));
    };
    const tick = () => {
      if (ready) {
        currentTime += (targetTime - currentTime) * 0.085;
        if (Math.abs(video.currentTime - currentTime) > 0.025) video.currentTime = currentTime;
      }
      frame = requestAnimationFrame(tick);
    };
    video.addEventListener("loadedmetadata", onReady);
    window.addEventListener("scroll", update, { passive: true });
    update();
    frame = requestAnimationFrame(tick);
    // load the film only once the page itself is done loading
    if (!video.src) video.src = assetUrl(diamondFilm.url);
    if (video.readyState >= 1) onReady();

    return () => {
      cancelAnimationFrame(frame);
      video.removeEventListener("loadedmetadata", onReady);
      window.removeEventListener("scroll", update);
    };
  }, [compact, reduced]);

  return <main className="bg-ink text-ivory">
    <SiteHeader />
    <section className="flex min-h-[72vh] items-end border-b border-ivory/10 px-5 pb-16 pt-36 md:px-8 md:pb-20">
      <div className="mx-auto grid w-full max-w-[1500px] gap-8 md:grid-cols-[1fr_1.1fr] md:items-end">
        <div><p className="eyebrow text-gold">The Diamond Cut</p><h1 className="mt-6 max-w-3xl font-display text-[clamp(3.2rem,7vw,7rem)] leading-[.9]">One stone.<br />Six dimensions.</h1></div>
        <p className="max-w-xl text-base leading-8 text-ivory/65 md:justify-self-end md:text-lg">An occasion comes into focus through six connected decisions. Scroll through the facets that shape every Diamond table.</p>
      </div>
    </section>

    {reduced || compact ? <section data-diamond-cut="" className="border-b border-ivory/10 px-5 py-20 md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <div className="mx-auto max-w-2xl border-b border-ivory/15 pb-14 text-center">
          <p className="eyebrow text-ivory/45">Six facets</p>
          <img src={diamondStill} alt="A brilliant-cut diamond" className="mx-auto mt-8 w-[min(82vw,560px)] object-contain" />
        </div>
        <div className="mx-auto max-w-3xl">
          {facets.map((facet) => <article key={facet.title} aria-hidden="false" className="grid gap-5 border-b border-ivory/15 py-10 sm:grid-cols-[5rem_1fr]">
            <span className="text-[10px] tracking-[.2em] text-gold">{facet.number}</span>
            <div><h2 className="font-display text-4xl leading-none sm:text-5xl">{facet.title}</h2><p className="mt-4 max-w-xl text-sm leading-7 text-ivory/65 sm:text-base">{facet.copy}</p></div>
          </article>)}
        </div>
      </div>
    </section> : <section ref={sectionRef} className="relative min-h-[700vh]" data-diamond-cut="">
      <div className="sticky top-0 h-screen overflow-hidden bg-ink">
        <div className="absolute inset-0 opacity-35 [background:radial-gradient(circle_at_50%_48%,var(--color-wine),transparent_58%)]" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-ivory/10" />
        <div className="absolute left-5 top-32 z-20 md:left-8"><span className="eyebrow text-ivory/45">Six facets</span></div>
        <div className="absolute bottom-7 right-5 z-20 flex items-center gap-4 text-[9px] uppercase tracking-[.2em] text-ivory/45 md:bottom-9 md:right-8"><span>Scroll</span><span className="h-px w-14 bg-ivory/25" /></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <video ref={videoRef} poster={diamondStill} muted playsInline preload="none" aria-label="Brilliant-cut diamond rotating as the story advances" className="h-full w-full object-contain opacity-95" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-transparent to-ink opacity-50" />
          <div className="pointer-events-none absolute left-1/2 top-[23%] h-[42%] w-px -rotate-[58deg] bg-gradient-to-b from-transparent via-ivory/55 to-transparent opacity-70 blur-[.3px] motion-safe:animate-pulse" />
        </div>

        <div className="absolute inset-0 z-10 mx-auto grid max-w-[1500px] grid-cols-1 items-center px-5 md:grid-cols-2 md:px-8">
          <div className="hidden md:block" />
          <div className="relative ml-auto h-60 w-full max-w-md">
            {facets.map((facet, index) => <article key={facet.title} aria-hidden={active !== index} className={`absolute inset-0 flex items-center transition-[opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${active === index ? "translate-y-0 opacity-100" : index < active ? "-translate-y-8 opacity-0" : "translate-y-8 opacity-0"}`}>
              <div className="w-full border-t border-ivory/20 bg-ink/45 pt-5 backdrop-blur-sm">
                <div className="mb-4 flex items-center gap-4"><span className={`h-2 w-2 ${facet.accent === "wine" ? "bg-wine" : "bg-gold"}`} /><span className="text-[10px] tracking-[.2em] text-ivory/50">FACET {facet.number}</span></div>
                <h2 className="font-display text-[clamp(2.8rem,5vw,5.4rem)] leading-none">{facet.title}</h2>
                <p className="mt-5 max-w-sm text-sm leading-7 text-ivory/70 md:text-base">{facet.copy}</p>
              </div>
            </article>)}
          </div>
        </div>

        <nav aria-label="Facet progress" className="absolute bottom-7 left-5 z-20 flex gap-2 md:bottom-9 md:left-8">{facets.map((facet, index) => <span key={facet.number} className={`block h-px transition-[width,background-color] duration-500 ${active === index ? "w-10 bg-gold" : "w-4 bg-ivory/25"}`} />)}</nav>
      </div>
    </section>}

    <section className="flex min-h-screen items-center bg-ivory px-5 py-24 text-ink md:px-8">
      <div className="mx-auto w-full max-w-[1500px] text-center">
        <img src={diamondStill} alt="" className="mx-auto mb-12 w-40 object-contain md:w-56" />
        <p className="mx-auto max-w-4xl text-[10px] uppercase tracking-[.22em] text-ink/55 md:text-xs">Food · People · Place · Scale · Service · Moment</p>
        <h2 className="mx-auto mt-7 max-w-4xl font-display text-[clamp(2.8rem,6vw,6.5rem)] leading-[.96]">Together they make Diamond.</h2>
      </div>
    </section>
    <SiteFooter />
  </main>;
}