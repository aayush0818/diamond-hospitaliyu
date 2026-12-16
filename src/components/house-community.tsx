import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { SegmentedChapterSelect } from "@/components/editorial-controls";
import {
  CurtainImage,
  LUXURY_EASE,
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
  { id: "csr-relief", code: "01", label: "PUBLIC SERVICE & CIVIC RELIEF", shortLabel: "Relief" },
  {
    id: "csr-gatherings",
    code: "02",
    label: "SACRED & SAMAJ GATHERINGS",
    shortLabel: "Gatherings",
  },
  {
    id: "csr-register",
    code: "03",
    label: "COMMUNITY ORGANISATIONS REGISTER",
    shortLabel: "Organisations",
  },
] as const;

type MobileChapterId = (typeof DOSSIER_CHAPTERS)[number]["id"];

/**
 * Community & CSR — Light Ivory Architectural Dossier.
 * Desktop: sticky 4-column index + scrolling 3-chapter ledger.
 * Mobile: compact 3-tab dossier preserving approved facts and confirmation notes.
 */
export function HouseCommunity() {
  const reliefMoments = communityMoments.filter((m) => m.group === "relief");
  const gatheringMoments = communityMoments.filter((m) => m.group === "gathering");
  const [mobileTab, setMobileTab] = useState<MobileChapterId>("csr-relief");

  return (
    <section
      id="house-community"
      data-house-community=""
      data-community-intro=""
      data-header-theme="light"
      className="border-t border-ink/12 bg-ivory py-12 text-ink md:py-28 lg:py-36"
    >
      {/* MOBILE & TABLET (< lg): Compact 3-tab segmented civic dossier */}
      <div className="editorial-grid lg:hidden">
        <div className="flex items-center gap-3.5">
          <span aria-hidden="true" className="h-px w-8 bg-antique-gold/75" />
          <p className="eyebrow text-antique-gold">{communityIntro.eyebrow}</p>
        </div>
        <MaskedEditorialLines
          as="h2"
          className="t-h2 mt-3.5 text-balance text-ink"
          lines={[...communityIntro.headlineLines]}
        />

        <p className="t-body mt-4 text-ink/75">{communityIntro.paragraphs[0]}</p>

        <SegmentedChapterSelect
          items={DOSSIER_CHAPTERS.map((c) => ({
            id: c.id,
            prefix: c.code,
            label: c.shortLabel,
          }))}
          activeId={mobileTab}
          onSelect={(id) => setMobileTab(id as MobileChapterId)}
          tone="light"
          layoutId="house-community-mobile-tab"
          ariaLabel="Community and CSR chapters"
          className="mt-6"
        />

        <div className="mt-6">
          <AnimatePresence mode="wait">
            {mobileTab === "csr-relief" ? (
              <motion.div
                key="csr-relief"
                data-community-relief=""
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
              >
                <p className="t-body text-ink/72">{communityReliefGroup.summary}</p>
                <ol className="mt-4 divide-y divide-ink/12 border-y border-ink/12">
                  {reliefMoments.map((moment) => (
                    <DossierLedgerRow key={moment.index} moment={moment} compact />
                  ))}
                </ol>
              </motion.div>
            ) : mobileTab === "csr-gatherings" ? (
              <motion.div
                key="csr-gatherings"
                data-community-gatherings=""
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                  <img
                    src={communityGatheringsGroup.image.src}
                    alt={communityGatheringsGroup.image.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="editorial-photo h-full w-full object-cover"
                  />
                </div>
                <ol className="mt-4 divide-y divide-ink/12 border-y border-ink/12">
                  {gatheringMoments.map((moment) => (
                    <DossierLedgerRow key={moment.index} moment={moment} compact />
                  ))}
                </ol>
              </motion.div>
            ) : (
              <motion.div
                key="csr-register"
                data-community-orgs=""
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
              >
                <p className="t-body text-ink/72">{communityOrganisationsIntro.copy}</p>
                <ol
                  data-community-org-grid=""
                  className="mt-4 divide-y divide-ink/12 border-y border-ink/12"
                >
                  {communityOrganisations.map((org) => (
                    <li
                      key={`${org.index}-${org.name}-${org.location ?? ""}`}
                      data-community-org={org.index}
                      className="flex items-baseline justify-between gap-3 py-3"
                    >
                      <span className="flex min-w-0 items-baseline gap-2.5">
                        <span className="t-num shrink-0 text-[10.5px] text-antique-gold">
                          {org.index}
                        </span>
                        <span className="font-display text-[1.12rem] leading-snug text-ink">
                          {org.name}
                        </span>
                      </span>
                      <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.14em] text-ink/50">
                        {org.location ?? "—"}
                      </span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* DESKTOP (lg+): Sticky 4-col index + scrolling 3-chapter dossier */}
      <div className="editorial-grid hidden grid-cols-1 gap-16 lg:grid lg:grid-cols-12 lg:items-start lg:gap-16 xl:gap-20">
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

            <nav aria-label="Community dossier chapters" className="mt-10 border-t border-ink/14">
              {DOSSIER_CHAPTERS.map((chapter) => (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  className="group flex min-h-[48px] items-center justify-between gap-4 border-b border-ink/14 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/75 transition-colors duration-300 hover:text-antique-gold"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="t-num text-antique-gold">{chapter.code}</span>
                    <span className="text-ink/30" aria-hidden="true">
                      ·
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

            <div className="mt-10 flex items-center justify-between gap-4 border-t border-ink/12 pt-5 text-[10.5px] uppercase tracking-[0.18em] text-ink/55">
              <span>MUMBAI · THANE · GUJARAT</span>
              <span className="t-num text-antique-gold">1981 — PRESENT</span>
            </div>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-ink/45">
              DIAMOND CIVIC ARCHIVE
            </p>
          </LuxuryReveal>
        </aside>

        <div className="space-y-24 lg:col-span-8 lg:space-y-32">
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

          <div id="csr-gatherings" data-community-gatherings="" className="scroll-mt-28">
            <LuxuryReveal className="border-b border-ink/15 pb-8">
              <p className="eyebrow text-antique-gold">{communityGatheringsGroup.eyebrow}</p>
              <h3 className="t-h2 mt-3.5 text-ink">{communityGatheringsGroup.headline}</h3>
              <p className="t-body mt-4 text-ink/72">{communityGatheringsGroup.summary}</p>
            </LuxuryReveal>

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

function DossierLedgerRow({
  moment,
  compact = false,
}: {
  moment: CommunityMoment;
  compact?: boolean;
}) {
  return (
    <li
      data-community-entry={moment.index}
      data-community-group={moment.group}
      className={compact ? "py-5" : "py-9 first:pt-8 md:py-11"}
    >
      <div className={`grid grid-cols-1 md:grid-cols-12 ${compact ? "gap-2.5" : "gap-6 md:gap-8"}`}>
        {/* Left Date & Category Column */}
        <div className="md:col-span-4">
          <div className={compact ? "flex items-baseline justify-between gap-3" : ""}>
            <p
              data-community-date=""
              className={`font-display leading-[0.95] tracking-[-0.025em] text-antique-gold tabular-nums ${
                compact ? "text-2xl" : "text-[clamp(2rem,3vw,2.85rem)]"
              }`}
            >
              {moment.date}
            </p>
            <p
              className={`text-[10px] font-medium uppercase tracking-[0.15em] text-ink/52 ${
                compact ? "" : "mt-3 text-[10.5px] tracking-[0.16em]"
              }`}
            >
              {moment.category}
            </p>
          </div>
          {!compact && moment.dateSecondary ? (
            <p className="mt-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60">
              {moment.dateSecondary}
            </p>
          ) : null}
        </div>

        {/* Right Narrative & Highlighted Metric Column */}
        <div className="md:col-span-8">
          <h4
            className={`font-display font-normal leading-[1.15] tracking-[-0.015em] text-ink ${
              compact ? "text-[1.35rem]" : "text-[clamp(1.6rem,2.2vw,2.1rem)]"
            }`}
          >
            {moment.title}
          </h4>

          <div className={compact ? "mt-2 space-y-2" : "mt-4 space-y-3"}>
            {(compact ? moment.paragraphs.slice(0, 1) : moment.paragraphs).map((paragraph) => (
              <p key={paragraph} className="t-body text-ink/75">
                {paragraph}
              </p>
            ))}
          </div>

          {moment.figure ? (
            <div
              className={`flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/12 ${
                compact ? "mt-3.5 pt-2.5" : "mt-6 gap-3 pt-4"
              }`}
            >
              <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.15em] text-antique-gold tabular-nums">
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
