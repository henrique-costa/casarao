import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryItem } from "@/components/ui/GalleryItem";
import { gallery } from "@/lib/data";
import { SECTION_IDS } from "@/lib/constants";

export function Gallery() {
  return (
    <section
      id={SECTION_IDS.gallery}
      aria-label="Galeria de Antiguidades"
      className="bg-section-bg py-24 lg:py-32"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            subtitle="Coleção"
            title="Galeria de Antiguidades"
            description="Peças cuidadosamente selecionadas que contam histórias de épocas passadas."
          />
        </ScrollReveal>

        <ScrollReveal>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
            {gallery.map((item) => (
              <GalleryItem key={item.id} item={item} />
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
