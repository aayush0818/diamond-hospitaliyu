import { UnifiedInternalHero } from "@/components/framer-motion-primitives";
import { menuEventMedia } from "@/lib/menu-media";

export function MenuHero() {
  const hero = menuEventMedia.hero;

  return (
    <UnifiedInternalHero
      testId="menu-hero"
      ariaLabel="The Diamond Menu"
      eyebrow="The Diamond Menu · Pure Vegetarian"
      chapterIndex="CHAPTER 02 · CULINARY ARCHIVE"
      variant="documentary"
      headlineLines={["A world of flavours.", "Countless ways to celebrate."]}
      lead="100% pure vegetarian craft across regional Indian and global cuisines — with dedicated Jain and Satvik kitchens prepared separately on request."
      imageSrc={hero.src}
      imageAlt={hero.alt}
      imageObjectPosition="50% 48%"
      regionLabel="PURE VEGETARIAN · JAIN & SATVIK"
      scrollHref="#menu-discovery"
      scrollLabel="Explore the menu"
    />
  );
}
