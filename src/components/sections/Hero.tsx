import { HeroCarousel } from "@/components/ui/HeroCarousel";
import { heroSlides } from "@/lib/data";
import { SECTION_IDS } from "@/lib/constants";

export function Hero() {
  return (
    <section id={SECTION_IDS.hero} aria-label="Apresentação principal">
      <HeroCarousel slides={heroSlides} />
    </section>
  );
}
