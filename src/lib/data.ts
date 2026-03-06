import type { HeroSlide, ClassItem, EventItem, GalleryItem } from "./types";

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1920&h=1080&fit=crop",
    subtitle: "Bem-vindo ao Antiquário",
    title: "A arte de degustar o tempo",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1920&h=1080&fit=crop",
    subtitle: "Escola de Degustação",
    title: "Descubra os segredos do vinho",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=1920&h=1080&fit=crop",
    subtitle: "Coleção Exclusiva",
    title: "Onde história e sabor se encontram",
  },
];

export const classes: ClassItem[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&h=400&fit=crop",
    title: "Introdução à Degustação",
    description:
      "Aprenda os fundamentos da degustação de vinhos: aromas, sabores e técnicas essenciais para apreciar cada taça.",
    duration: "4 semanas",
    level: "Iniciante",
    price: "R$ 890",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?w=600&h=400&fit=crop",
    title: "Vinhos do Velho Mundo",
    description:
      "Explore as regiões clássicas da França, Itália, Espanha e Portugal através de degustações guiadas.",
    duration: "6 semanas",
    level: "Intermediário",
    price: "R$ 1.290",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=600&h=400&fit=crop",
    title: "Harmonização & Gastronomia",
    description:
      "Domine a arte de harmonizar vinhos com pratos, criando experiências gastronômicas memoráveis.",
    duration: "8 semanas",
    level: "Avançado",
    price: "R$ 1.690",
  },
];

export const events: EventItem[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
    title: "Noite de Degustação: Tintos Brasileiros",
    description:
      "Uma noite especial dedicada aos melhores tintos nacionais, com a presença de enólogos renomados.",
    date: "22 Mar 2026",
    time: "19h às 22h",
    location: "Salão Principal",
    tag: "Degustação",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=600&h=400&fit=crop",
    title: "Workshop: Vinhos & Antiguidades",
    description:
      "Descubra a relação entre a história das peças antigas e a cultura vinícola através dos séculos.",
    date: "05 Abr 2026",
    time: "14h às 18h",
    location: "Galeria de Arte",
    tag: "Workshop",
  },
];

export const gallery: GalleryItem[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=600&h=800&fit=crop",
    title: "Relógio de Parede Séc. XIX",
    category: "Relógios",
    featured: true,
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop",
    title: "Sofá Chesterfield Original",
    category: "Mobiliário",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600&h=400&fit=crop",
    title: "Louça Portuguesa Pintada à Mão",
    category: "Decoração",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=600&h=400&fit=crop",
    title: "Coleção de Primeiras Edições",
    category: "Livros",
  },
];
