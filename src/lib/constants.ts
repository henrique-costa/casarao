import type { MenuSection } from "./types";

export const SECTION_IDS = {
  hero: "hero",
  about: "sobre",
  classes: "escola",
  events: "eventos",
  gallery: "galeria",
  contact: "contato",
} as const;

export const NAV_LINKS = [
  { label: "Início", href: `#${SECTION_IDS.hero}` },
  { label: "Sobre", href: `#${SECTION_IDS.about}` },
  { label: "Escola", href: `#${SECTION_IDS.classes}` },
  { label: "Eventos", href: `#${SECTION_IDS.events}` },
  { label: "Galeria", href: `#${SECTION_IDS.gallery}` },
  { label: "Contato", href: `#${SECTION_IDS.contact}` },
];

export const MENU_SECTIONS: MenuSection[] = [
  {
    title: "Antiquário",
    links: [
      { label: "Sobre Nós", href: `#${SECTION_IDS.about}` },
      { label: "Nossa História", href: `#${SECTION_IDS.about}` },
    ],
  },
  {
    title: "Escola de Degustação",
    links: [
      { label: "Turmas Abertas", href: `#${SECTION_IDS.classes}` },
      { label: "Workshops", href: `#${SECTION_IDS.classes}` },
      { label: "Calendário", href: `#${SECTION_IDS.events}` },
    ],
  },
  {
    title: "Galeria",
    links: [
      { label: "Antiguidades", href: `#${SECTION_IDS.gallery}` },
      { label: "Coleções", href: `#${SECTION_IDS.gallery}` },
      { label: "Destaques", href: `#${SECTION_IDS.gallery}` },
    ],
  },
  {
    title: "Eventos",
    links: [
      { label: "Próximos Eventos", href: `#${SECTION_IDS.events}` },
      { label: "Agenda", href: `#${SECTION_IDS.events}` },
    ],
  },
  {
    title: "Contato",
    links: [{ label: "Fale Conosco", href: `#${SECTION_IDS.contact}` }],
  },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/antiquario" },
  { label: "Facebook", href: "https://facebook.com/antiquario" },
  { label: "WhatsApp", href: "https://wa.me/5511999999999" },
];
