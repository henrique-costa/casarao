import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { SECTION_IDS } from "@/lib/constants";

export function Contact() {
  return (
    <section
      id={SECTION_IDS.contact}
      aria-label="Contato"
      className="relative bg-navy py-24 lg:py-32"
    >
      <Container>
        {/* Papyrus / parchment card */}
        <div
          className="relative rounded-sm px-6 py-16 sm:px-12 lg:px-16"
          style={{
            background:
              "linear-gradient(135deg, #EDE4D3 0%, #F5EDDC 25%, #E8DFCC 50%, #F2E9D8 75%, #E5DCCA 100%)",
            boxShadow:
              "0 4px 24px rgba(0,0,0,0.3), inset 0 0 60px rgba(139,111,94,0.08)",
          }}
        >
          {/* Burnt / aged edges */}
          <div
            className="pointer-events-none absolute inset-0 rounded-sm"
            style={{
              boxShadow:
                "inset 0 0 30px rgba(114,47,55,0.08), inset 0 0 80px rgba(139,111,94,0.06)",
            }}
          />
          {/* Subtle paper grain via noise-like gradient */}
          <div
            className="pointer-events-none absolute inset-0 rounded-sm opacity-[0.03]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(80,60,40,0.4) 2px, transparent 3px), repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(80,60,40,0.3) 3px, transparent 4px)",
            }}
          />
          {/* Top decorative gold border */}
          <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          <ScrollReveal>
            <div className="relative mb-12 text-center">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-wine">
                Fale Conosco
              </p>
              <h2 className="font-serif text-3xl font-bold text-navy md:text-4xl lg:text-5xl">
                Entre em Contato
              </h2>
              <div className="mx-auto mt-4 flex items-center justify-center gap-3">
                <div className="h-px w-12 bg-gold" />
                <div className="h-1.5 w-1.5 rotate-45 bg-gold" />
                <div className="h-px w-12 bg-gold" />
              </div>
              <p className="mx-auto mt-4 max-w-2xl text-teal">
                Estamos à disposição para esclarecer dúvidas, agendar visitas e receber você em nosso espaço.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative grid gap-12 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <form className="space-y-6" aria-label="Formulário de contato">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-navy"
                >
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-sm border border-teal/20 bg-light/50 px-4 py-3 text-navy placeholder:text-teal focus:border-teal focus:outline-none"
                  placeholder="Seu nome completo"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-navy"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-sm border border-teal/20 bg-light/50 px-4 py-3 text-navy placeholder:text-teal focus:border-teal focus:outline-none"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-navy"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full resize-none border border-teal/20 bg-light/50 px-4 py-3 text-navy placeholder:text-teal focus:border-teal focus:outline-none"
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
                <h3 className="mb-2 font-serif text-lg font-semibold text-wine">
                  Endereço
                </h3>
                <p className="text-teal">
                  Rua das Antiguidades, 123
                  <br />
                  Jardins — São Paulo, SP
                  <br />
                  CEP 01234-567
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-serif text-lg font-semibold text-wine">
                  Horário de Funcionamento
                </h3>
                <p className="text-teal">
                  Terça a Sábado: 10h às 20h
                  <br />
                  Domingo: 12h às 18h
                  <br />
                  Segunda: Fechado
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-serif text-lg font-semibold text-wine">
                  Contato Direto
                </h3>
                <p className="text-teal">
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
