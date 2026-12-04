import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/diamond-upload-2.jpg.asset.json";
import { assetUrl } from "@/lib/asset-url";
import { SiteFooter, SiteHeader } from "@/components/site";
import { AwaitingFrame, ClosingPlan, Heading, PageOpening, usePinned, useScrollProgress } from "@/components/internal";
import { fourDs, kutchChapters } from "@/lib/pages-content";
import { houseTimeline, founderProfiles, houseAbout, fourDActive } from "@/lib/house-story";

export const Route = createFileRoute("/house")({
  head: () => ({ meta: [
    { title: "The House | Diamond Hospitality" },
    { name: "description", content: "Built around the table, carried across generations: the family, history and principles behind Diamond Hospitality since 1981." },
    { property: "og:title", content: "The House | Diamond Hospitality" },
    { property: "og:description", content: "Built around the table. Carried across generations." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: HousePage,
});

function HousePage() {
  return <main className="bg-ivory text-ink"><SiteHeader />
    <PageOpening eyebrow="The House" lines={["Built around the table.", "Carried across generations."]} mobile={["Built around", "the table.", "Carried across", "generations."]} image={assetUrl(hero.url)} alt="A Diamond occasion prepared for guests" />
    <AboutDiamond />
    <History />
    <FamilyContinues />
    <FourDs />
    <Csr />
    <Kutch />
    <ClosingPlan />
    <SiteFooter />
  </main>;
}

function AboutDiamond() {
  return <section data-header-theme="light" className="py-20 md:py-28"><div className="editorial-grid grid gap-10 lg:grid-cols-12">
    <p className="eyebrow text-antique-gold lg:col-span-12">About Diamond</p>
    <Heading className="lg:col-span-10" lines={["Some stories begin with a family.", "Ours began with food."]} />
    <AwaitingFrame className="aspect-[4/5] self-start lg:col-span-5" label="Family photograph awaiting supply" />
    <div className="space-y-6 lg:col-span-6 lg:col-start-7">
      {houseAbout.map(p => <p key={p} data-reveal="" className="t-body text-ink/75">{p}</p>)}
      <p data-reveal="" className="t-lead border-l-2 border-antique-gold pl-6 pt-2 text-ink">From a kitchen in Matunga to tables across the city, the story continues.</p>
    </div>
  </div></section>;
}

function History() {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  const [reached, setReached] = useState<number[]>([]);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0; const el = ref.current; if (!el) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const r = el.getBoundingClientRect(); const mid = window.innerHeight * .65;
      setP(reduced ? 1 : Math.min(1, Math.max(0, (mid - r.top) / r.height)));
      setReached(Array.from(el.children).flatMap((item, i) => reduced || item.getBoundingClientRect().top <= mid ? [i] : []));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return <section data-header-theme="light" data-house-history="" className="border-t border-ink/10 bg-linen/40 py-20 md:py-28"><div className="editorial-grid">
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8"><p className="eyebrow text-antique-gold">The Diamond journey / 1981 to present</p><Heading className="mt-6" lines={["From a small kitchen.", "A story that kept growing."]} /></div>
    </div>
    <div className="house-history-track relative mt-14 md:mt-20">
      <div aria-hidden="true" data-timeline-line="" className="house-history-line absolute bottom-0 top-0 w-px bg-ink/15"><div data-timeline-progress="" className="h-full w-px origin-top bg-antique-gold" style={{ transform: `scaleY(${p})` }} /></div>
      <ol ref={ref} className="house-history-list">
        {houseTimeline.map((entry, i) => <li key={entry.date} data-milestone={entry.date} data-reached={reached.includes(i)} className="house-history-entry relative">
          <span aria-hidden="true" data-timeline-marker="" className={`house-history-marker absolute size-[11px] rounded-full border transition-colors duration-500 ${reached.includes(i) ? "border-antique-gold bg-antique-gold" : "border-ink/30 bg-ivory"}`} />
          <p className={`house-history-date ${entry.emphasis ? "t-h3" : "t-num"} transition-colors duration-500 ${reached.includes(i) ? "text-antique-gold" : "text-ink/60"}`}>{entry.date}</p>
          <div className="min-w-0"><h3 className={entry.emphasis ? "t-h2 text-ink" : entry.narrative ? "t-h4 text-ink/80" : "t-h3 text-ink"}>{entry.title}</h3><p className="t-body mt-5 text-ink/70">{entry.body}</p></div>
        </li>)}
      </ol>
    </div>
  </div></section>;
}

function FamilyContinues() {
  return <section data-house-founders="" className="bg-ink py-20 text-ivory md:py-28"><div className="editorial-grid">
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7"><p className="eyebrow text-gold">The people behind Diamond</p><Heading className="mt-6" lines={["A family story,", "still being written."]} /></div>
      <p className="t-body self-end text-ivory/70 lg:col-span-4 lg:col-start-9">Diamond's journey began with a family and a belief in the value of good food and genuine hospitality. Today, that story continues through the people who have built, shaped and carried the business forward.</p>
    </div>
    <div className="mt-14 grid gap-x-8 gap-y-16 md:mt-20 lg:grid-cols-3">
      {founderProfiles.map((profile, i) => <article key={profile.name} data-founder={profile.name} className="min-w-0">
        {profile.portrait ? <div className="ih-hover relative aspect-[4/5] overflow-hidden"><img src={assetUrl(profile.portrait)} alt={profile.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" /></div> : <AwaitingFrame tone="dark" className="aspect-[4/5]" label={`${profile.name} / Individual portrait awaiting supply`} />}
        <div className="mt-7 border-t border-ivory/20 pt-6">
          <p className="t-num text-gold">{String(i + 1).padStart(2, "0")} / {profile.designation}</p>
          <h3 className="mt-3">{profile.name}</h3>
          <p className={`t-body mt-5 ${profile.biography ? "text-ivory/75" : "text-ivory/50"}`}>{profile.biography ?? "Individual biography awaiting approval."}</p>
          {profile.linkedin ? <Button asChild variant="link" className="mt-7 h-auto justify-start rounded-none p-0 text-gold"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" />Connect on LinkedIn</a></Button> : <p className="t-support mt-7 flex items-center gap-3 text-ivory/50"><Linkedin aria-hidden="true" className="size-4 shrink-0" /><span>LinkedIn profile awaiting supply</span></p>}
        </div>
      </article>)}
    </div>
  </div></section>;
}

const DiamondLogo3D = lazy(() => import("@/components/diamond-logo-3d"));
const DLOGO = "/__l5e/assets-v1/158369fc-f01c-419e-9410-a0b2d63a1cbb/diamond-hospitality-logo.png";

function FourDs() {
  const ref = useRef<HTMLDivElement>(null);
  const animated = usePinned(0);
  const p = useScrollProgress(ref, animated);
  const active = fourDActive(p);
  const pRef = useRef(0); const aRef = useRef(0);
  pRef.current = p; aRef.current = active;
  const fallback = <img src={assetUrl(DLOGO)} alt="The Diamond Hospitality mark" className="h-full w-full object-contain" />;
  if (!animated) return <section className="bg-ink py-20 text-ivory"><div className="editorial-grid">
    <Heading lines={["What holds", "Diamond together?"]} />
    <div className="mt-8 h-40 w-40">{fallback}</div>
    <div className="mt-10 grid gap-10 md:grid-cols-2">{fourDs.map((d, i) => <article key={d.name} className="border-t border-ivory/15 pt-6">
      <p className="t-num text-gold">{String(i + 1).padStart(2, "0")} / 04</p><h3 className="mt-4">{d.name}</h3><p className="t-lead mt-3 text-gold">{d.sub}</p><p className="t-body mt-4 text-ivory/75">{d.body}</p>
    </article>)}</div>
  </div></section>;
  return <section ref={ref} data-four-ds="" data-active-d={active} className="house-four-ds relative bg-ink text-ivory">
    <div className="house-d-stage sticky top-0">
      <div className="editorial-grid house-d-grid">
        <div><h2>What holds<br />Diamond together?</h2><p className="eyebrow mt-5 hidden text-gold xl:block">Four ideas. One way of doing things.</p></div>
        <div className="house-d-canvas"><ClientOnly fallback={fallback}><Suspense fallback={fallback}><DiamondLogo3D progress={pRef} active={aRef} /></Suspense></ClientOnly></div>
        <div className="house-d-copy relative" aria-live="off">
          {fourDs.map((d, i) => <article key={d.name} aria-hidden={active !== i} className={`absolute inset-x-0 top-0 transition-[opacity,transform] duration-500 ${active === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}>
            <p className="t-num text-gold">{String(i + 1).padStart(2, "0")} / 04</p><h3 className="mt-3">{d.name}</h3><p className="t-lead mt-3 text-gold">{d.sub}</p><p className="t-body mt-4 text-ivory/75">{d.body}</p>
          </article>)}
        </div>
      </div>
    </div>
  </section>;
}

const communityOrgs = ["Gogari Samaj Mumbai / Mulund", "Lohana Samaj Mulund", "Wagad Samaj Thane", "Lions Club Mulund", "Sorath Visa Shrimali Jain Samaj"];

function Csr() {
  return <section data-header-theme="light" className="bg-ivory py-24 md:py-32"><div className="editorial-grid grid gap-10 lg:grid-cols-12">
    <Heading className="lg:col-span-5" lines={["When food becomes", "an act of service."]} mobile={["When food", "becomes an act", "of service."]} />
    <p className="max-w-[460px] self-end text-base leading-8 text-ink/70 lg:col-span-5 lg:col-start-7">Diamond's community work has included support for community organisations, samaj groups, religious and social gatherings, and large-scale food-service efforts.</p>
    <ul data-stagger="" className="border-t border-ink/15 lg:col-span-10 lg:col-start-1">
      {communityOrgs.map((o, i) => <li key={o} className="grid grid-cols-[3rem_1fr] items-baseline border-b border-ink/15 py-6"><span className="text-xs font-medium tracking-[.14em] text-antique-gold">{String(i + 1).padStart(2, "0")}</span><span className="t-h4">{o}</span></li>)}
    </ul>
  </div></section>;
}

const kutchIntro = "Following the Kutch earthquake of 26 January 2001, Diamond was involved in serving meals to people affected by the disaster. The website should show what it meant to put food, people and operational capability to work during a moment of crisis.";

function Kutch() {
  return <section data-header-theme="light" className="border-t border-ink/10 bg-linen/60 py-24 md:py-32"><div className="editorial-grid">
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="eyebrow text-wine">Case study</p>
        <p className="mt-6 t-h3 text-antique-gold">26 January 2001</p>
        <Heading className="mt-8" lines={["A story that should be told", "as a case study, not a footnote."]} mobile={["A story that", "should be told", "as a case study,", "not a footnote."]} />
      </div>
      <p data-reveal="" className="t-body self-end text-ink/70 lg:col-span-4 lg:col-start-9">{kutchIntro}</p>
    </div>
    <ol data-stagger="" className="mt-16 grid gap-x-8 border-t border-ink/15 md:grid-cols-2 lg:grid-cols-3">
      {kutchChapters.map((c, i) => <li key={c} className="border-b border-ink/15 py-10 md:pr-6">
        <p className="t-num text-wine">{String(i + 1).padStart(2, "0")} / 06</p>
        <h3 className="t-h3 mt-4">{c}</h3>
        <p className="t-support mt-5 uppercase tracking-[.08em] text-ink/40">Verified material and caption awaiting supply</p>
      </li>)}
    </ol>
  </div></section>;
}
