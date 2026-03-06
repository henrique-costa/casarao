import { Container } from "./Container";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer aria-label="Rodapé" className="border-t border-light/10 bg-near-black py-12">
      <Container>
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="mb-4 font-serif text-xl font-bold text-light">
              Antiquário
            </h2>
            <p className="text-sm text-light-muted">
              Onde a arte da degustação encontra a história das antiguidades.
            </p>
          </div>

          <nav aria-label="Links do rodapé">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Navegação
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-light-muted transition-colors hover:text-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Redes Sociais
            </h3>
            <SocialIcons />
          </div>
        </div>

        <div className="mt-12 border-t border-light/10 pt-8 text-center text-xs text-light-muted">
          <p>&copy; {new Date().getFullYear()} Antiquário. Todos os direitos reservados.</p>
        </div>
      </Container>
    </footer>
  );
}
