import { useState } from "react";
import {
  CurtainImage,
  LuxuryReveal,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { MobileEditorialDeck, MobileSegmentTabs } from "@/components/mobile-editorial-deck";
import { houseEpochs, legacyIntro, type LegacyEpoch } from "@/lib/house-story";
import { buildResponsiveImageProps } from "@/lib/responsive-image";

/**
 * The House Chronicle — Curated 4-Epoch Monograph.
 * Replaces the 11-row timeline with 4 defining luxury hospitality epochs.
 * Desktop (lg+): hairline epoch index + 4 balanced editorial monograph spreads.
 * Mobile (< lg): compact era tabs synced with an 84vw touch-snap swipe deck.
 */
export function HouseLegacy() {
  const [mobileEpochIndex, setMobileEpochIndex] = useState(0);

  const jumpToEpochDesktop = (eraId: string) => {
    const el = document.getElementById(`epoch-${eraId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      data-header-theme="light"
      data-house-history=""
      className="border-t border-ink/10 bg-linen py-14 text-ink md:py-24 lg:py-28"
    >
      <div className="editorial-grid">
        {/* Section Header */}
        <div className="grid gap-4 border-b border-ink/12 pb-7 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold" />
              <p className="eyebrow text-antique-gold">{legacyIntro.eyebrow}</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              className="t-h2 mt-3.5 text-balance text-ink md:mt-4"
              lines={[...legacyIntro.headlineLines]}
            />
          </div>
          <div className="hidden space-y-3 md:block lg:col-span-5 lg:col-start-8">
            {legacyIntro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="t-body text-ink/72">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* MOBILE & TABLET (< lg): Era Tabs + 84vw Touch-Snap Monograph Deck */}
        <div className="mt-6 lg:hidden">
          <MobileSegmentTabs
            items={houseEpochs.map((epoch) => ({
              id: epoch.numeral,
              prefix: epoch.numeral,
              label: epoch.era,
            }))}
            activeId={houseEpochs[mobileEpochIndex]?.numeral ?? "I"}
            onSelect={(numeral) => {
              const idx = houseEpochs.findIndex((e) => e.numeral === numeral);
              if (idx >= 0) setMobileEpochIndex(idx);
            }}
            tone="light"
            layoutId="house-epoch-mobile-tab"
            ariaLabel="House Chronicle epochs"
          />

          <div className="mt-5">
            <MobileEditorialDeck
              items={houseEpochs}
              getKey={(epoch) => epoch.index}
              cardWidthClass="w-[84vw] max-w-[336px]"
              ariaLabel="The House Chronicle epochs"
              hintText="Epochs"
              targetIndex={mobileEpochIndex}
              onActiveChange={setMobileEpochIndex}
              renderCard={(epoch) => <MobileEpochCard epoch={epoch} />}
            />
          </div>
        </div>

        {/* DESKTOP (lg+): Quick Chapter Index + 4-Epoch Editorial Monograph Spreads */}
        <div className="hidden lg:block">
          <nav
            aria-label="Chronicle chapters"
            className="grid grid-cols-4 border-b border-ink/12"
          >
            {houseEpochs.map((epoch) => (
              <button
                key={epoch.index}
                type="button"
                onClick={() => jumpToEpochDesktop(epoch.index)}
                className="group flex cursor-pointer items-baseline justify-between gap-3 border-r border-ink/12 px-5 py-4 text-left transition-colors duration-200 last:border-r-0 hover:bg-ink/[0.025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
              >
                <span className="min-w-0">
                  <span className="t-num block text-[10.5px] uppercase tracking-[0.16em] text-antique-gold">
                    Chapter {epoch.numeral} · {epoch.era}
                  </span>
                  <span className="font-display mt-1 block truncate text-[1.15rem] text-ink transition-colors group-hover:text-antique-gold">
                    {epoch.chapter}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-4 shrink-0 bg-ink/20 transition-all duration-300 group-hover:w-7 group-hover:bg-antique-gold"
                />
              </button>
            ))}
          </nav>

          <ol className="divide-y divide-ink/12">
            {houseEpochs.map((epoch) => (
              <DesktopEpochSpread key={epoch.index} epoch={epoch} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function MobileEpochCard({ epoch }: { epoch: LegacyEpoch }) {
  return (
    <article
      data-milestone={epoch.era}
      data-epoch={epoch.numeral}
      className="flex h-full flex-col border border-ink/14 bg-ivory"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
        <img
          {...buildResponsiveImageProps(epoch.image.src, "card")}
          alt={epoch.image.alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          style={{ objectPosition: epoch.image.objectPosition }}
          className="editorial-photo h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-baseline justify-between gap-2 border-b border-ink/10 pb-2.5">
            <span className="t-num text-[11px] font-medium uppercase tracking-[0.16em] text-antique-gold">
              Chapter {epoch.numeral} · {epoch.era}
            </span>
            <span className="truncate text-[10px] uppercase tracking-[0.14em] text-ink/50">
              {epoch.chapter}
            </span>
          </div>

          <h3 className="font-display mt-3 text-[1.4rem] leading-[1.14] text-ink">
            {epoch.title}
          </h3>
          <p className="mt-2 text-[13.5px] leading-[1.56] text-ink/75">
            {epoch.summary}
          </p>
        </div>

        <p className="mt-3.5 border-t border-ink/10 pt-2.5 text-[10px] font-medium uppercase tracking-[0.15em] text-antique-gold">
          {epoch.subtitle}
        </p>
      </div>
    </article>
  );
}

function DesktopEpochSpread({ epoch }: { epoch: LegacyEpoch }) {
  return (
    <li
      id={`epoch-${epoch.index}`}
      data-milestone={epoch.era}
      data-epoch={epoch.numeral}
      className="scroll-mt-24 py-12 xl:py-16"
    >
      <div className="grid grid-cols-12 items-center gap-10 xl:gap-14">
        {/* LEFT 5 COLS: Editorial Narrative */}
        <LuxuryReveal className="col-span-5 pr-2">
          <div className="flex items-center gap-3">
            <span className="t-num text-[11px] font-medium uppercase tracking-[0.18em] text-antique-gold">
              Chapter {epoch.numeral} · {epoch.chapter}
            </span>
          </div>

          <p className="font-display mt-3 text-[clamp(2.2rem,3vw,3.1rem)] leading-none tracking-[-0.03em] text-antique-gold tabular-nums">
            {epoch.era}
          </p>

          <h3 className="font-display mt-4 text-balance text-[clamp(1.7rem,2.3vw,2.35rem)] font-normal leading-[1.12] tracking-[-0.022em] text-ink">
            {epoch.title}
          </h3>

          <div className="mt-4 max-w-[44ch] space-y-3">
            {epoch.paragraphs.map((paragraph) => (
              <p key={paragraph} className="t-body text-ink/74">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-4">
            <span aria-hidden="true" className="h-px w-6 bg-antique-gold" />
            <p className="eyebrow text-antique-gold">{epoch.subtitle}</p>
          </div>
        </LuxuryReveal>

        {/* RIGHT 7 COLS: Warm 16:10 Hospitality Plate */}
        <figure className="group col-span-7 m-0">
          <CurtainImage
            src={epoch.image.src}
            alt={epoch.image.alt}
            objectPosition={epoch.image.objectPosition}
            className="aspect-[16/10] w-full"
            imgClassName="transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
          />
          <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-ink/10 pt-2.5 text-[10.5px] uppercase tracking-[0.14em] text-ink/55">
            <span className="t-num shrink-0 font-medium text-antique-gold">
              PLATE {epoch.numeral}
            </span>
            <span className="truncate text-right">{epoch.image.caption}</span>
          </figcaption>
        </figure>
      </div>
    </li>
  );
}
