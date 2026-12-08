import { createFileRoute } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { assetUrl } from "@/lib/asset-url";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import { SiteFooter, SiteHeader } from "@/components/site";
import { AwaitingFrame, ClosingPlan, Heading, PageOpening } from "@/components/internal";
import { HouseLegacy } from "@/components/house-legacy";
import { HouseFourDs } from "@/components/house-four-ds";
import { HouseCommunity } from "@/components/house-community";
import { founderProfiles, houseAbout } from "@/lib/house-story";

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
    <PageOpening eyebrow="The House" lines={["Built around the table.", "Carried across generations."]} mobile={["Built around", "the table.", "Carried across", "generations."]} image={DRIVE_PHOTOS.redRoseEveningHall} alt="A grand evening Diamond Hospitality celebration hall prepared for guests" />
    <AboutDiamond />
    <HouseLegacy />
    <FamilyContinues />
    <HouseFourDs />
    <HouseCommunity />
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
