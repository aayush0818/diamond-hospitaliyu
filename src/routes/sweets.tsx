import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site";
import { ClosingPlan, Frame, Heading, PageOpening } from "@/components/internal";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";

const officialMithaiPlatter = "/images/diamond/official/food/artisan-mithai-platter.webp";
const officialSweetHampers = "/images/diamond/official/gifting/victorian-rose-mithai-hampers.webp";
const officialSweetAffair2026 = "/images/diamond/official/gifting/diamond-sweet-affair-2026-box.webp";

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
    <PageOpening eyebrow="Diamond Sweets" lines={[<>The <em>sweet side</em> of</>, "the occasion."]} mobile={[<>The <em>sweet</em></>, "side of the", "occasion."]} image={officialMithaiPlatter} alt="Official Diamond Hospitality handcrafted saffron-pomegranate and chocolate-nut mithai platter" />

    <section data-header-theme="light" className="py-24 md:py-32"><div className="editorial-grid">
      <p className="eyebrow text-gold">01</p><Heading className="mt-6" lines={[<>Diamond <em>Sweet Offerings</em></>]} mobile={["Diamond Sweet", <><em>Offerings</em></>]} />
      <div data-stagger="" className="mt-14 grid gap-6 lg:grid-cols-12">
        <Frame src={officialSweetHampers} alt="Ornate ivory and antique-gold rose sweet gift boxes and silver confection stands by Diamond Hospitality" className="aspect-[16/10] lg:col-span-8" />
        <Frame src={DRIVE_PHOTOS.sweetAffair2025Boxes} alt="Embossed blush and royal-blue Diamond Sweet Affair festive celebration mithai hampers" className="aspect-[4/5] lg:col-span-4 lg:aspect-auto" />
      </div>
    </div></section>

    <section className="bg-linen/60 py-24 md:py-32" data-header-theme="light"><div className="editorial-grid grid items-end gap-10 lg:grid-cols-12">
      <Frame src={DRIVE_PHOTOS.sweetAffairNutMithai} alt="Handcrafted roasted-nut and dark-cocoa artisan mithai crafted by Diamond Sweets" className="aspect-[4/5] lg:col-span-6" />
      <div className="lg:col-span-5 lg:col-start-8">
        <p className="eyebrow text-gold">02 / Artisan sweets</p>
        <Heading className="mt-6" lines={["Made to be given.", <>Made to be <em>remembered.</em></>]} mobile={["Made to", "be given.", "Made to be", <><em>remembered.</em></>]} />
        <p data-reveal="" className="mt-6 max-w-[430px] text-base leading-8 text-ink/70">Hand-finished mithai and considered sweet offerings designed for celebrations, gifting and festive occasions.</p>
        <Frame src={DRIVE_PHOTOS.sweetsArtisanJalebi} alt="Warm golden saffron mithai and traditional Indian sweets prepared by Diamond Hospitality" className="mt-10 aspect-square w-44" />
      </div>
    </div></section>

    <section className="bg-wine py-24 text-ivory md:py-32"><div className="editorial-grid grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <p className="eyebrow text-gold">03 / Diamond Sweet Affair</p>
        <p className="t-tag mt-6 inline-block border border-gold/60 px-3 py-1.5 uppercase tracking-[.14em] text-gold">Available during festivals only</p>
        <Heading className="mt-8" lines={[<>A <em>festive-only</em></>, "experience."]} />
        <p data-reveal="" className="mt-6 max-w-[430px] text-base leading-8 text-ivory/75">This offering is available during festivals and should be positioned as a seasonal Diamond experience.</p>
      </div>
      <Frame src={officialSweetAffair2026} alt="Official 2026 Diamond Sweet Affair olive-gold botanical gift box open on champagne silk revealing artisan mithai and a festive diya" className="aspect-[4/5] lg:col-span-5 lg:col-start-8" />
    </div></section>

    <ClosingPlan />
    <SiteFooter />
  </main>;
}
