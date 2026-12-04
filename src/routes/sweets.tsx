import { createFileRoute } from "@tanstack/react-router";
import desserts from "@/assets/range-desserts.jpg";
import liveDessert from "@/assets/live-dessert.jpg";
import gift from "@/assets/diamond-gift.jpg";
import { SiteFooter, SiteHeader } from "@/components/site";
import { AwaitingFrame, ClosingPlan, Frame, Heading, PageOpening } from "@/components/internal";

export const Route = createFileRoute("/sweets")({
  head: () => ({ meta: [
    { title: "Diamond Sweets | Diamond Hospitality" },
    { name: "description", content: "Diamond Sweet Offerings, Artisan Sweets and Diamond Sweet Affair, a festive-only experience." },
    { property: "og:title", content: "Diamond Sweets | Diamond Hospitality" },
    { property: "og:description", content: "The sweet side of the occasion." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SweetsPage,
});

function SweetsPage() {
  return <main className="bg-ivory text-ink"><SiteHeader />
    <PageOpening eyebrow="Diamond Sweets" lines={["The sweet side of", "the occasion."]} mobile={["The sweet", "side of the", "occasion."]} image={desserts} alt="A table of Indian sweets" />

    <section data-header-theme="light" className="py-24 md:py-32"><div className="editorial-grid">
      <p className="eyebrow text-gold">01</p><Heading className="mt-6" lines={["Diamond Sweet Offerings"]} mobile={["Diamond Sweet", "Offerings"]} />
      <div data-stagger="" className="mt-14 grid gap-6 lg:grid-cols-12">
        <Frame src={liveDessert} alt="Sweets finished for guests" className="aspect-[16/10] lg:col-span-8" />
        <Frame src={gift} alt="A gift box for celebrations" className="aspect-[4/5] lg:col-span-4 lg:aspect-auto" />
      </div>
    </div></section>

    <section className="bg-linen/60 py-24 md:py-32" data-header-theme="light"><div className="editorial-grid grid items-end gap-10 lg:grid-cols-12">
      <Frame src={desserts} alt="Hand-finished mithai" className="aspect-[4/5] lg:col-span-6" />
      <div className="lg:col-span-5 lg:col-start-8">
        <p className="eyebrow text-gold">02 / Artisan sweets</p>
        <Heading className="mt-6" lines={["Made to be given.", "Made to be remembered."]} mobile={["Made to", "be given.", "Made to be", "remembered."]} />
        <p data-reveal="" className="mt-6 max-w-[430px] text-base leading-8 text-ink/70">Hand-finished mithai and considered sweet offerings designed for celebrations, gifting and festive occasions.</p>
        <Frame src={gift} alt="A close-up of a sweet gift presentation" className="mt-10 aspect-square w-40" />
      </div>
    </div></section>

    <section className="bg-wine py-24 text-ivory md:py-32"><div className="editorial-grid grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <p className="eyebrow text-gold">03 / Diamond Sweet Affair</p>
        <p className="mt-6 inline-block border border-gold/60 px-3 py-1.5 text-[11px] uppercase tracking-[.14em] text-gold">Available during festivals only</p>
        <Heading className="mt-8" lines={["A festive-only", "experience."]} />
        <p data-reveal="" className="mt-6 max-w-[430px] text-base leading-8 text-ivory/75">This offering is available during festivals and should be positioned as a seasonal Diamond experience.</p>
      </div>
      <AwaitingFrame tone="dark" className="aspect-[4/3] lg:col-span-5 lg:col-start-8" label="Festival photography awaiting supply" />
    </div></section>

    <ClosingPlan />
    <SiteFooter />
  </main>;
}
