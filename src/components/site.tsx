import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { LetterHover, Reveal, SplitReveal } from "@/components/motion";
import logo from "@/assets/diamond-hospitality-logo.png.asset.json";
import { assetUrl } from "@/lib/asset-url";
import { EventsDropdown, MobileEvents } from "@/components/events-menu";

const links = [["The House", "/house"], ["Menu", "/menu"], ["Events", "/events"], ["The Experience", "/diamond-experience"], ["Venues", "/venues"], ["Gallery", "/gallery"], ["Diamond Sweets", "/sweets"]] as const;

export function SiteHeader({ light = false }: { light?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [onLight, setOnLight] = useState(false);
  useEffect(() => {
    let previous = window.scrollY;
    const update = () => {
      const current = window.scrollY;
      setScrolled(current > 80);
      setHidden(current > previous && current > window.innerHeight * 0.65 && !open);
      previous = current;
      // Recolour the header against whatever section sits beneath it.
      const probe = 56;
      let light = false;
      document.querySelectorAll<HTMLElement>("[data-header-theme]").forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom >= probe) light = section.dataset["headerTheme"] === "light";
      });
      setOnLight(light);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [open]);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const tone = scrolled || open
    ? onLight ? "border-b border-ink/10 bg-ivory/95 text-ink backdrop-blur-md" : "border-b border-ivory/15 bg-ink/92 text-ivory backdrop-blur-md"
    : onLight || light ? "text-ink" : "text-ivory";

  return <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,backdrop-filter,border-color,color] duration-[450ms] ease-[cubic-bezier(.65,0,.35,1)] ${hidden ? "-translate-y-full" : "translate-y-0"} ${tone}`}>
      <div className="editorial-grid flex h-24 items-center justify-between lg:h-28 lg:justify-center">
        <div className="hidden w-full grid-cols-[minmax(0,1fr)_8rem_minmax(0,1fr)] items-center border-b border-current/20 lg:grid">
          <nav className="flex min-w-0 items-center justify-start gap-6 text-[12px] uppercase tracking-[0.12em] xl:gap-9">{links.slice(0, 4).map(([label, to]) => to === "/events" ? <EventsDropdown key={to} /> : <Link key={to} to={to} className="nav-link whitespace-nowrap" activeProps={{ className: "nav-link whitespace-nowrap text-gold" }}><LetterHover>{label}</LetterHover></Link>)}</nav>
          <Link to="/" aria-label="Diamond Hospitality home" className="justify-self-center"><img src={assetUrl(logo.url)} alt="Diamond Hospitality" className="h-20 w-24 object-contain" /></Link>
          <div className="flex min-w-0 items-center justify-end gap-5 xl:gap-8"><nav className="flex min-w-0 gap-5 text-[12px] uppercase tracking-[0.12em] xl:gap-8">{links.slice(4).map(([label, to]) => <Link key={to} to={to} className="nav-link whitespace-nowrap" activeProps={{ className: "nav-link whitespace-nowrap text-gold" }}><LetterHover>{label}</LetterHover></Link>)}</nav><Link to="/contact" className="hidden shrink-0 items-center gap-2 border-l border-current/20 pl-5 text-[12px] uppercase tracking-[0.12em] text-gold xl:flex">Let's plan your event <ArrowRight className="size-3.5" /></Link></div>
        </div>
        <Link to="/" aria-label="Diamond Hospitality home" className="lg:hidden"><img src={assetUrl(logo.url)} alt="Diamond Hospitality" className="h-20 w-24 object-contain" /></Link>
        <Button variant="ghost" size="icon" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="rounded-none text-current hover:bg-current/10 lg:hidden">{open ? <X /> : <Menu />}</Button>
      </div>
    </header>
    <div className={`fixed inset-0 z-40 bg-ink text-ivory transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] lg:hidden ${open ? "translate-x-0" : "translate-x-full"}`} aria-hidden={!open} inert={!open}>
      <nav className="flex min-h-[100dvh] flex-col justify-center px-7 pt-20">{links.map(([label, to], index) => to === "/events" ? <div key={to} style={{ transitionDelay: `${open ? 120 + index * 70 : 0}ms` }} className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}><MobileEvents onNavigate={() => setOpen(false)} /></div> : <Link key={to} to={to} onClick={() => setOpen(false)} style={{ transitionDelay: `${open ? 120 + index * 70 : 0}ms` }} className={`border-b border-ivory/15 py-3 font-display text-[clamp(2rem,9vw,3.5rem)] leading-none transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>{label}</Link>)}<Link to="/contact" onClick={() => setOpen(false)} className="mt-8 text-xs uppercase tracking-[.18em] text-gold">Let's plan your event →</Link></nav>
    </div>
  </>;
}

export function SiteFooter() {
  return <footer className="overflow-hidden bg-ink pt-14 text-ivory md:pt-20"><div className="editorial-grid border-t border-ivory/20 pt-12" data-reveal="">
    <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
      <div><p className="eyebrow mb-5 text-gold">Discover</p>{[["Home","/"],...links].map(([label, to]) => <Link key={to} to={to} className="block py-1.5 text-sm text-ivory/70 transition-colors hover:text-gold">{label}</Link>)}</div>
      <div><p className="eyebrow mb-5 text-gold">Diamond</p><Link to="/house" className="block py-1.5 text-sm text-ivory/70 hover:text-gold">Our Story</Link><Link to="/table/diamond-cut" className="block py-1.5 text-sm text-ivory/70 hover:text-gold">The Diamond Cut</Link><Link to="/table/food-map" className="block py-1.5 text-sm text-ivory/70 hover:text-gold">Food Map</Link><Link to="/contact" className="block py-1.5 text-sm text-ivory/70 hover:text-gold">Contact</Link></div>
      <div><p className="eyebrow mb-5 text-gold">Plan</p><Link to="/contact" className="block py-1.5 text-sm text-ivory/70 hover:text-gold">Plan Your Event</Link><Link to="/contact" className="block py-1.5 text-sm text-ivory/70 hover:text-gold">Request a Proposal</Link><Link to="/contact" className="block py-1.5 text-sm text-ivory/70 hover:text-gold">Speak to Diamond</Link></div>
      <div><p className="eyebrow mb-5 text-gold">Connect</p><p className="text-sm leading-7 text-ivory/40">Contact channels pending confirmation.</p></div>
    </div>
    <div className="mt-24 flex justify-center overflow-hidden"><p className="whitespace-nowrap text-center font-display text-[clamp(5.2rem,15vw,15rem)] leading-[.72] text-gold">DIAMOND</p></div>
    <div className="flex flex-col gap-3 border-t border-ivory/20 py-6 text-[10px] uppercase tracking-[0.16em] text-ivory/45 sm:flex-row sm:justify-between"><span>© 2026 Diamond Hospitality</span><span>Mumbai, India</span></div>
  </div></footer>;
}

export function PageHero({ eyebrow, title, image, children }: { eyebrow: string; title: string; image: string; children?: ReactNode }) {
  return <section className="relative flex min-h-screen items-end overflow-hidden bg-ink px-5 pb-16 pt-32 text-ivory md:px-8 md:pb-24"><img src={image} alt="" data-parallax="" className="absolute -inset-y-[8%] inset-x-0 h-[116%] w-full object-cover opacity-55" /><div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/65" /><div className="relative mx-auto w-full max-w-[1500px]"><p className="eyebrow mb-7 text-gold" data-reveal="">{eyebrow}</p><SplitReveal as="h1" className="display-xl block max-w-6xl text-[clamp(3.4rem,11vw,10rem)]">{title}</SplitReveal>{children && <Reveal className="mt-9 max-w-xl text-base leading-7 text-ivory/80">{children}</Reveal>}</div></section>;
}

export function GoldLink({ to, children }: { to: "/menu" | "/contact" | "/house" | "/table" | "/events" | "/diamond-experience" | "/gallery" | "/venues" | "/sweets"; children: ReactNode }) {
  return <Button asChild variant="ghost" className="h-auto rounded-none border-b border-gold/70 px-0 py-2 text-[10px] uppercase tracking-[0.16em] text-gold shadow-none transition-[border-color,color] hover:bg-transparent hover:text-ivory"><Link to={to}>{typeof children === "string" ? <LetterHover>{children}</LetterHover> : children}<ArrowRight /></Link></Button>;
}
