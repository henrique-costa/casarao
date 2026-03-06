import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClassCard } from "@/components/ui/ClassCard";
import { classes } from "@/lib/data";
import { SECTION_IDS } from "@/lib/constants";

export function Classes() {
  return (
    <section
      id={SECTION_IDS.classes}
      aria-label="Escola de Degustação"
      className="bg-section-bg py-24 lg:py-32"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            subtitle="Escola de Degustação"
            title="Aprenda a Arte do Vinho"
            description="Cursos cuidadosamente elaborados por sommeliers experientes para despertar seus sentidos e aprofundar seu conhecimento."
          />
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {classes.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.1} className="h-full">
              <ClassCard item={item} />
            </ScrollReveal>
          ))}
        </div>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            classes.map((item) => ({
              "@context": "https://schema.org",
              "@type": "Course",
              name: item.title,
              description: item.description,
              provider: {
                "@type": "Organization",
                name: "Antiquário",
              },
            }))
          ),
        }}
      />
    </section>
  );
}
