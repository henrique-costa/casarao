import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "@/lib/constants";

export function About() {
  return (
    <section
      id={SECTION_IDS.about}
      aria-label="Sobre o Antiquário"
      className="py-24 lg:py-32"
      style={{ backgroundColor: "#fabe5a" }}
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal direction="left">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/meninas.png"
                alt="Meninas no Antiquário"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t to-transparent"
                style={{ ["--tw-gradient-from" as string]: "var(--section-bg)", opacity: 0.6 }}
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <SectionHeading
              subtitle="Nossa História"
              title="Sobre o Antiquário"
              align="left"
            />
            <div className="space-y-4 text-section-text-muted">
              <p>
                Nascido da paixão por antiguidades e pela arte da degustação de
                vinhos, o Antiquário é um espaço único onde o passado e o
                presente se encontram em cada detalhe.
              </p>
              <p>
                Nossa escola de degustação oferece cursos para todos os níveis,
                desde iniciantes curiosos até conhecedores experientes que
                desejam aprofundar seus conhecimentos sobre terroirs, castas e
                técnicas de vinificação.
              </p>
              <p>
                Cada peça de nossa coleção de antiguidades foi cuidadosamente
                selecionada, carregando consigo histórias de épocas passadas
                que se entrelaçam com a tradição milenar do vinho.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
