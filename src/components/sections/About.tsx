import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SECTION_IDS } from "@/lib/constants";

export function About() {
  return (
    <section
      id={SECTION_IDS.about}
      aria-label="Sobre o Antiquário"
      className="relative bg-section-bg"
    >
      {/* Gold decorative line at top — transition from dark hero */}
      <div className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="py-24 lg:py-32">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal direction="left">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-lg">
                <Image
                  src="/meninas.png"
                  alt="Meninas no Antiquário"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-wine">
                Nossa História
              </p>
              <h2 className="font-serif text-3xl font-bold text-section-heading md:text-4xl lg:text-5xl">
                Sobre o Antiquário
              </h2>
              {/* Gold decorative separator */}
              <div className="my-6 flex items-center gap-3">
                <div className="h-px w-12 bg-gold" />
                <div className="h-1.5 w-1.5 rotate-45 bg-gold" />
                <div className="h-px w-12 bg-gold" />
              </div>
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
      </div>
    </section>
  );
}
