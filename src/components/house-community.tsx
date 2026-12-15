import { ArrowUpRight } from "lucide-react";
import {
  CurtainImage,
  LuxuryReveal,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import {
  communityGatheringsGroup,
  communityIntro,
  communityMoments,
  communityOrganisations,
  communityOrganisationsIntro,
  communityReliefGroup,
  type CommunityMoment,
} from "@/lib/house-story";

const DOSSIER_CHAPTERS = [
  { id: "csr-relief", code: "01", label: "PUBLIC SERVICE & CIVIC RELIEF" },
  { id: "csr-gatherings", code: "02", label: "SACRED & SAMAJ GATHERINGS" },
  { id: "csr-register", code: "03", label: "COMMUNITY ORGANISATIONS REGISTER" },
] as const;

/**
 * Community & CSR — Light Ivory Architectural Dossier.
 * Single continuous warm-ivory canvas uniting a sticky 4-column editorial index
 * with an 8-column scrolling civic ledger (Relief, Gatherings, and Patron Register).
 */
export function HouseCommunity() {
  const reliefMoments = communityMoments.filter((m) => m.group === "relief");
  const gatheringMoments = communityMoments.filter((m) => m.group === "gathering");

  return (
    <section
      id="house-community"
      data-house-community=""
      data-community-intro=""
      data-header-theme="light"
      className="border-t border-ink/12 bg-ivory py-24 text-ink md:py-32 lg:py-36"
    >
      <div className="editorial-grid grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-start lg:gap-16 xl:gap-20">
        {/* LEFT PINNED ANCHOR (lg:col-span-4) */}
        <aside className="self-start lg:sticky lg:top-28 lg:col-span-4 xl:top-32">
          <LuxuryReveal y={14}>
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold/75" />
              <p className="eyebrow text-antique-gold">{communityIntro.eyebrow}</p>
            </div>

            <MaskedEditorialLines
              as="h2"
              className="t-h2 mt-5 text-balance text-ink"
              lines={[...communityIntro.headlineLines]}
            />

            <p className="t-body mt-6 text-ink/75">{communityIntro.paragraphs[0]}</p>

            {/* Interactive Chapter Index Navigation */}
            <nav
              aria-label="Community dossier chapters"
              className="mt-10 border-t border-ink/14"
            >
              {DOSSIER_CHAPTERS.map((chapter) => (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  className="group flex min-h-[48px] items-center justify-between gap-4 border-b border-ink/14 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/75 transition-colors duration-300 hover:text-antique-gold"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="t-num text-antique-gold">{chapter.code}</span>
                    <span className="text-ink/30" aria-hidden="true">
                      //
                    </span>
                    <span>{chapter.label}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-antique-gold/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-antique-gold"
                  />
                </a>
              ))}
            </nav>

            {/* Archival Seal */}
            <div className="mt-10 flex items-center justify-between gap-4 border-t border-ink/12 pt-5 text-[10.5px] uppercase tracking-[0.18em] text-ink/55">
              <span>MUMBAI · THANE · GUJARAT</span>
              <span className="t-num text-antique-gold">1981 — PRESENT</span>
            </div>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-ink/45">
              DIAMOND CIVIC ARCHIVE
            </p>
          </LuxuryReveal>
        </aside>

        {/* RIGHT SCROLLING ARCHITECTURAL DOSSIER (lg:col-span-8) */}
        <div className="space-y-24 lg:col-span-8 lg:space-y-32">
          {/* CHAPTER 01: PUBLIC SERVICE & CIVIC RELIEF */}
          <div id="csr-relief" data-community-relief="" className="scroll-mt-28">
            <LuxuryReveal className="border-b border-ink/15 pb-8">
              <p className="eyebrow text-antique-gold">{communityReliefGroup.eyebrow}</p>
              <h3 className="t-h2 mt-3.5 text-ink">{communityReliefGroup.headline}</h3>
              <p className="t-body mt-4 text-ink/72">{communityReliefGroup.summary}</p>
            </LuxuryReveal>

            <ol className="divide-y divide-ink/14 border-b border-ink/14">
              {reliefMoments.map((moment) => (
                <DossierLedgerRow key={moment.index} moment={moment} />
              ))}
            </ol>
          </div>

          {/* CHAPTER 02: SACRED & COMMUNITY GATHERINGS */}
          <div id="csr-gatherings" data-community-gatherings="" className="scroll-mt-28">
            <LuxuryReveal className="border-b border-ink/15 pb-8">
              <p className="eyebrow text-antique-gold">{communityGatheringsGroup.eyebrow}</p>
              <h3 className="t-h2 mt-3.5 text-ink">{communityGatheringsGroup.headline}</h3>
              <p className="t-body mt-4 text-ink/72">{communityGatheringsGroup.summary}</p>
            </LuxuryReveal>

            {/* Full-bleed Archival Plate + Perimeter Metadata Bar */}
            <figure className="group m-0 mt-10">
              <CurtainImage
                src={communityGatheringsGroup.image.src}
                alt={communityGatheringsGroup.image.alt}
                className="aspect-[16/10] w-full md:aspect-[16/9]"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
              <figcaption className="mt-3.5 flex flex-wrap items-baseline justify-between gap-4 border-t border-ink/15 pt-3 text-[10.5px] uppercase tracking-[0.16em]">
                <span className="flex items-baseline gap-2.5">
                  <span className="t-num font-medium text-antique-gold">FIG. 01</span>
                  <span className="text-ink/35" aria-hidden="true">
                    —
                  </span>
                  <span className="text-ink/75">Community &amp; Samaj Kitchens</span>
                </span>
                <span className="t-num text-ink/55">MUMBAI · GUJARAT</span>
              </figcaption>
            </figure>

            <ol className="mt-10 divide-y divide-ink/14 border-y border-ink/14">
              {gatheringMoments.map((moment) => (
                <DossierLedgerRow key={moment.index} moment={moment} />
              ))}
            </ol>
          </div>

          {/* CHAPTER 03: COMMUNITY ORGANISATIONS REGISTER (Typographic Patron Ledger) */}
          <div id="csr-register" data-community-orgs="" className="scroll-mt-28">
            <LuxuryReveal className="border-b border-ink/15 pb-8">
              <p className="eyebrow text-antique-gold">{communityOrganisationsIntro.eyebrow}</p>
              <h3 className="t-h2 mt-3.5 text-ink">{communityOrganisationsIntro.headline}</h3>
              <p className="t-body mt-4 text-ink/72">{communityOrganisationsIntro.copy}</p>
            </LuxuryReveal>

            <ol
              data-community-org-grid=""
              className="mt-8 grid grid-cols-1 gap-x-10 gap-y-1 md:grid-cols-2"
            >
              {communityOrganisations.map((org) => (
                <li
                  key={`${org.index}-${org.name}-${org.location ?? ""}`}
                  data-community-org={org.index}
                  className="group flex items-baseline justify-between gap-4 border-b border-ink/12 py-4 transition-colors duration-300 hover:border-antique-gold/55"
                >
                  <div className="flex min-w-0 items-baseline gap-3.5">
                    <span className="t-num shrink-0 text-[11px] tracking-[0.16em] text-antique-gold">
                      {org.index}
                    </span>
                    <span className="font-display text-[1.24rem] font-normal leading-snug tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-antique-gold">
                      {org.name}
                    </span>
                  </div>
                  <span className="shrink-0 text-right text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink/55">
                    {org.location ?? "—"}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function DossierLedgerRow({ moment }: { moment: CommunityMoment }) {
  return (
    <li
      data-community-entry={moment.index}
      data-community-group={moment.group}
      className="py-9 first:pt-8 md:py-11"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
        {/* Left Date & Category Column */}
        <div className="md:col-span-4">
          <p
            data-community-date=""
            className="font-display text-[clamp(2rem,3vw,2.85rem)] leading-[0.95] tracking-[-0.025em] text-antique-gold tabular-nums"
          >
            {moment.date}
          </p>
          {moment.dateSecondary ? (
            <p className="mt-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60">
              {moment.dateSecondary}
            </p>
          ) : null}
          <p className="mt-3 text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/52">
            {moment.category}
          </p>
        </div>

        {/* Right Narrative & Highlighted Metric Column */}
        <div className="md:col-span-8">
          <h4 className="font-display text-[clamp(1.6rem,2.2vw,2.1rem)] font-normal leading-[1.15] tracking-[-0.015em] text-ink">
            {moment.title}
          </h4>

          <div className="mt-4 space-y-3">
            {moment.paragraphs.map((paragraph) => (
              <p key={paragraph} className="t-body text-ink/75">
                {paragraph}
              </p>
            ))}
          </div>

          {moment.figure ? (
            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3 border-t border-ink/12 pt-4">
              <p className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.15em] text-antique-gold tabular-nums">
                {moment.figure}
              </p>
              {moment.confirmationNote ? (
                <p className="t-caption text-ink/55">{moment.confirmationNote}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </li>
  );
}
