import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EventCard } from "@/components/ui/EventCard";
import { events } from "@/lib/data";
import { SECTION_IDS } from "@/lib/constants";

export function Events() {
  return (
    <section
      id={SECTION_IDS.events}
      aria-label="Próximos Eventos"
      className="relative py-24 lg:py-32"
      style={{
        backgroundImage: "url('/barrel.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/65" />
      <Container className="relative z-10">
        <ScrollReveal>
          <SectionHeading
            subtitle="Agenda"
            title="Próximos Eventos"
            description="Experiências únicas que combinam a apreciação de vinhos com a riqueza cultural do mundo das antiguidades."
            onDark
          />
        </ScrollReveal>

        <div className="flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible md:pb-0">
          {events.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.1}>
              <EventCard item={item} hideImageFade />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mt-8 text-right">
            <a
              href={`#${SECTION_IDS.events}`}
              className="text-sm font-medium text-teal transition-colors hover:text-gold"
            >
              Ver todos os eventos &rarr;
            </a>
          </div>
        </ScrollReveal>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            events.map((item) => ({
              "@context": "https://schema.org",
              "@type": "Event",
              name: item.title,
              description: item.description,
              startDate: item.date,
              location: {
                "@type": "Place",
                name: item.location,
              },
            }))
          ),
        }}
      />
    </section>
  );
}
