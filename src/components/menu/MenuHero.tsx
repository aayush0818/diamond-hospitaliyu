import { UnifiedInternalHero } from "@/components/framer-motion-primitives";
import { menuEventMedia } from "@/lib/menu-media";

export function MenuHero() {
  const hero = menuEventMedia.hero;

  return (
    <UnifiedInternalHero
      testId="menu-hero"
      ariaLabel="The Diamond Menu"
      eyebrow="The Diamond Menu"
      headlineLines={["A world of flavours.", "Countless ways to celebrate."]}
      lead="From regional favourites to global cuisines, every menu finds its own expression."
      imageSrc={hero.src}
      imageAlt={hero.alt}
      imageObjectPosition="50% 48%"
    />
  );
}
