import { UnifiedInternalHero } from "@/components/framer-motion-primitives";
import { experienceHero } from "@/lib/experience-data";
import { experienceMedia } from "@/lib/experience-media";

export function ExperienceHero() {
  const heroMedia = experienceMedia[experienceHero.imageKey];

  return (
    <UnifiedInternalHero
      eyebrow={experienceHero.eyebrow}
      chapterIndex="CHAPTER 05 · THE EXPERIENCE"
      headlineLines={experienceHero.headlineLines}
      lead={experienceHero.supportingCopy}
      imageSrc={heroMedia.src}
      imageAlt={heroMedia.alt}
      imageObjectPosition="50% 45%"
      scrollHref="#flow-of-the-event"
      scrollLabel={`${experienceHero.scrollLabel} to explore the six stages`}
      ariaLabel="The Experience"
    />
  );
}
