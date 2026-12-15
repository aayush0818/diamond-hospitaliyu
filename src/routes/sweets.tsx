import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  CurtainImage,
  LuxuryReveal,
  MagneticControl,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { ClosingPlan } from "@/components/internal";
import { SiteFooter, SiteHeader } from "@/components/site";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";

const SWEET_COLLECTIONS = [
  {
    number: "01",
    title: "Diamond Sweet Offerings",
    subtitle: "Wedding & Milestone Gifting",
    description:
      "Bespoke wedding hampers, silver-stand confections, and embossed celebration boxes composed for family invitations and corporate gifting.",
    image: "/images/diamond/official/gifting/victorian-rose-mithai-hampers.webp",
    alt: "Ornate ivory and antique-gold rose sweet gift boxes and silver confection stands by Diamond Hospitality",
  },
  {
    number: "02",
    title: "Artisan Sweets",
    subtitle: "Small-Batch Mithai Kitchen",
    description:
      "Hand-finished mithai prepared in measured batches with Kashmiri saffron, slow-reduced milk, roasted nuts, and delicate sweetness.",
    image: DRIVE_PHOTOS.sweetAffairNutMithai,
    alt: "Handcrafted roasted-nut and dark-cocoa artisan mithai crafted by Diamond Sweets",
  },
  {
    number: "03",
    title: "Diamond Sweet Affair",
    subtitle: "Festive-Only Collector Edition",
    description:
      "Released exclusively during the festive calendar, pairing limited-run confections with keepsake collector boxes and ceremonial diyas.",
    image: "/images/diamond/official/gifting/diamond-sweet-affair-2026-box.webp",
    alt: "Official Diamond Sweet Affair olive-gold botanical gift box open on champagne silk revealing artisan mithai and a festive diya",
  },
] as const;

const CONFECTION_GALLERY = [
  {
    src: "/images/diamond/official/food/artisan-mithai-platter.webp",
    alt: "Handcrafted saffron-pomegranate and chocolate-nut mithai platter by Diamond Hospitality",
    title: "Saffron & Rose Mithai Platter",
  },
  {
    src: "/images/diamond/official/food/delightful-rasmalai.webp",
    alt: "Chilled saffron and pistachio rasmalai prepared in Diamond kitchens",
    title: "Kesar Pistachio Rasmalai",
  },
  {
    src: "/images/diamond/official/food/artisan-coconut-laddoos.webp",
    alt: "Hand-rolled coconut and cardamom festive laddoos by Diamond Sweets",
    title: "Hand-Rolled Coconut Laddoo",
  },
  {
    src: DRIVE_PHOTOS.sweetsArtisanJalebi,
    alt: "Crisp hand-spun saffron jalebi fried fresh and topped with pistachios",
    title: "Live Saffron Jalebi",
  },
] as const;

export const Route = createFileRoute("/sweets")({
  head: () => ({
    meta: [
      { title: "Diamond Sweets | Diamond Hospitality" },
      {
        name: "description",
        content:
          "Diamond Sweet Offerings, Artisan Sweets and Diamond Sweet Affair, a festive-only experience.",
      },
      { property: "og:title", content: "Diamond Sweets | Diamond Hospitality" },
      { property: "og:description", content: "The sweet side of the occasion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SweetsPage,
});

function SweetsPage() {
  return (
    <main className="bg-ivory text-ink">
      <SiteHeader />

      {/* 01 · AIRY NEGATIVE-SPACE LUXURY CONFECTIONERY HERO */}
      <section
        data-header-theme="light"
        data-testid="sweets-hero"
        className="bg-ivory pb-20 pt-36 text-ink md:pb-28 md:pt-44"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
                <span aria-hidden="true" className="h-px w-8 bg-antique-gold/65" />
                <span>DIAMOND SWEETS</span>
              </p>
              <MaskedEditorialLines
                as="h1"
                immediate
                lines={["The sweet side", "of the occasion."]}
                className="t-h1 mt-5 text-balance text-ink"
              />
            </div>

            <div className="flex flex-col items-start lg:col-span-4 lg:col-start-9 lg:pb-1">
              <p className="t-body text-ink/72">
                Hand-finished mithai, heirloom wedding hampers, and seasonal festive collections
                crafted in small batches in our Mumbai kitchens.
              </p>
              <div className="mt-8">
                <MagneticControl>
                  <Link
                    to="/contact"
                    search={{ occasion: "Diamond Sweets & Gifting" }}
                    className="group inline-flex min-h-[48px] items-center gap-3.5 bg-ink px-7 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-antique-gold"
                  >
                    <span>Plan your gifting</span>
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </MagneticControl>
              </div>
            </div>
          </div>

          <div className="mt-14 md:mt-20">
            <CurtainImage
              src="/images/diamond/official/food/artisan-mithai-platter.webp"
              alt="Handcrafted Diamond Hospitality mithai platter finished with saffron, rose petals and pistachios"
              className="aspect-[16/9] w-full md:aspect-[21/10]"
            />
          </div>
        </div>
      </section>

      {/* 02 · THREE SIGNATURE COLLECTIONS (CLEAN UNIFORM 3-COLUMN SHOWCASE) */}
      <section
        data-header-theme="light"
        data-testid="sweets-collections"
        className="border-t border-ink/10 bg-linen py-24 text-ink md:py-32"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-8 pb-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <LuxuryReveal y={12}>
                <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
                  <span aria-hidden="true" className="h-px w-7 bg-antique-gold/65" />
                  <span>THREE EXPRESSIONS</span>
                </p>
              </LuxuryReveal>
              <MaskedEditorialLines
                as="h2"
                text="Made to be given. Made to linger."
                maxCharsPerLine={26}
                className="t-h2 mt-4 text-balance text-ink"
              />
            </div>
            <p className="t-body text-ink/70 lg:col-span-5 lg:col-start-8">
              Long after the garlands fade and the last toast is poured, a celebration is remembered
              in what guests carry home.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
            {SWEET_COLLECTIONS.map((col, idx) => (
              <article key={col.number} className="group flex flex-col">
                <CurtainImage
                  src={col.image}
                  alt={col.alt}
                  delay={idx * 0.08}
                  className="aspect-[4/3] w-full"
                  imgClassName="group-hover:scale-[1.04]"
                />
                <div className="mt-6 flex flex-1 flex-col">
                  <div className="flex items-baseline justify-between gap-4 border-b border-ink/12 pb-3">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-antique-gold">
                      {col.subtitle}
                    </span>
                    <span className="t-num text-xs text-ink/45">{col.number}</span>
                  </div>
                  <h3 className="font-display mt-4 text-[1.75rem] font-normal leading-tight text-ink">
                    {col.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink/72">
                    {col.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · FROM THE SWEET KITCHEN (UNIFORM 4-PLATE CONFECTIONERY STRIP) */}
      <section
        data-header-theme="light"
        className="border-t border-ink/10 bg-ivory py-24 text-ink md:py-32"
      >
        <div className="editorial-grid">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
                <span aria-hidden="true" className="h-px w-7 bg-antique-gold/65" />
                <span>FROM THE KITCHEN</span>
              </p>
              <h2 className="t-h2 mt-4 text-balance text-ink">
                Pure ingredients, measured sweetness.
              </h2>
            </div>
            <p className="t-body max-w-md text-ink/70">
              Prepared fresh for wedding mithai tables, ceremonial welcome platters, and bespoke
              family gifting.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CONFECTION_GALLERY.map((item, idx) => (
              <figure key={item.title} className="group">
                <CurtainImage
                  src={item.src}
                  alt={item.alt}
                  delay={idx * 0.06}
                  className="aspect-[4/3] w-full"
                  imgClassName="group-hover:scale-[1.04]"
                />
                <figcaption className="font-display mt-4 text-xl font-normal text-ink">
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · DIAMOND SWEET AFFAIR — FESTIVE-ONLY EDITION (DARK OBSIDIAN FEATURE) */}
      <section
        data-header-theme="dark"
        className="border-t border-ivory/10 bg-ink py-24 text-ivory md:py-32"
      >
        <div className="editorial-grid grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <LuxuryReveal className="lg:col-span-5">
            <p className="eyebrow inline-flex items-center gap-3 text-gold">
              <span aria-hidden="true" className="h-px w-7 bg-gold/75" />
              <span>DIAMOND SWEET AFFAIR</span>
            </p>

            <h2 className="t-h2 mt-5 text-balance text-ivory">
              A festive-only keepsake collection.
            </h2>

            <p className="t-body mt-6 text-ivory/74">
              Released exclusively for Diwali and the festive season, Diamond Sweet Affair brings
              together limited-run dry-fruit mithai, collector keepsake boxes, and ceremonial diyas
              crafted for personal and corporate gifting.
            </p>

            <div className="mt-8 border-t border-ivory/14 pt-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
                SEASONAL RELEASE · PRE-BOOKINGS OPEN AHEAD OF FESTIVALS
              </p>
            </div>
          </LuxuryReveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <CurtainImage
              src="/images/diamond/official/gifting/diamond-sweet-affair-2026-box.webp"
              alt="Diamond Sweet Affair botanical keepsake gift box open with mithai and festive diya"
              className="aspect-[4/3] w-full"
            />
            <CurtainImage
              src={DRIVE_PHOTOS.sweetAffair2025Boxes}
              alt="Embossed Diamond Sweet Affair festive celebration mithai boxes"
              delay={0.08}
              className="aspect-[4/3] w-full"
            />
          </div>
        </div>
      </section>

      <ClosingPlan lines={["Let’s plan", "your gifting."]} />
      <SiteFooter />
    </main>
  );
}
