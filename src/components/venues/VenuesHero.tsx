import { UnifiedInternalHero } from "@/components/framer-motion-primitives";
import { VENUES_HERO } from "@/lib/venues-data";
import { VENUES_HERO_MEDIA } from "@/lib/venues-media";

export function VenuesHero() {
  return (
    <UnifiedInternalHero
      testId="venues-hero"
      ariaLabel="Venues introduction"
      eyebrow={VENUES_HERO.eyebrow}
      chapterIndex="CHAPTER 03 · VENUES & DESTINATIONS"
      variant="documentary"
      headlineLines={VENUES_HERO.headlineLines}
      lead={VENUES_HERO.paragraphs[0] ?? ""}
      imageSrc={VENUES_HERO_MEDIA.src}
      imageAlt={VENUES_HERO_MEDIA.alt}
      imageObjectPosition={VENUES_HERO_MEDIA.objectPosition}
      regionLabel="MUMBAI · THANE · 7 CITIES"
      scrollHref="#empanelled-venues"
      scrollLabel={VENUES_HERO.scrollLabel}
    />
  );
}
