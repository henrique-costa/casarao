import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SECTION_IDS } from "@/lib/constants";

export function Contact() {
  return (
    <section
      id={SECTION_IDS.contact}
      aria-label="Contato"
      className="bg-section-bg py-24 lg:py-32"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            subtitle="Fale Conosco"
            title="Entre em Contato"
            description="Estamos à disposição para esclarecer dúvidas, agendar visitas e receber você em nosso espaço."
          />
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <form className="space-y-6" aria-label="Formulário de contato">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-section-text"
                >
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full border border-section-card-border bg-section-input-bg px-4 py-3 text-section-text placeholder:text-section-text-muted focus:border-teal focus:outline-none"
                  placeholder="Seu nome completo"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-section-text"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full border border-section-card-border bg-section-input-bg px-4 py-3 text-section-text placeholder:text-section-text-muted focus:border-teal focus:outline-none"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-section-text"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full resize-none border border-section-card-border bg-section-input-bg px-4 py-3 text-section-text placeholder:text-section-text-muted focus:border-teal focus:outline-none"
                  placeholder="Como podemos ajudar?"
                />
              </div>
              <Button type="submit" variant="primary">
                Enviar Mensagem
              </Button>
            </form>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="space-y-8">
              <div>
                <h3 className="mb-2 font-serif text-lg font-semibold text-section-heading">
                  Endereço
                </h3>
                <p className="text-section-text-muted">
                  Rua das Antiguidades, 123
                  <br />
                  Jardins — São Paulo, SP
                  <br />
                  CEP 01234-567
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-serif text-lg font-semibold text-section-heading">
                  Horário de Funcionamento
                </h3>
                <p className="text-section-text-muted">
                  Terça a Sábado: 10h às 20h
                  <br />
                  Domingo: 12h às 18h
                  <br />
                  Segunda: Fechado
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-serif text-lg font-semibold text-section-heading">
                  Contato Direto
                </h3>
                <p className="text-section-text-muted">
                  Tel: (11) 3456-7890
                  <br />
                  WhatsApp: (11) 99999-9999
                  <br />
                  Email: contato@antiquario.com.br
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Antiquário",
            description:
              "Escola de Degustação de Vinhos e Antiguidades",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Rua das Antiguidades, 123",
              addressLocality: "São Paulo",
              addressRegion: "SP",
              postalCode: "01234-567",
              addressCountry: "BR",
            },
            telephone: "+55-11-3456-7890",
            openingHours: [
              "Tu-Sa 10:00-20:00",
              "Su 12:00-18:00",
            ],
          }),
        }}
      />
    </section>
  );
}
