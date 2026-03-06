export interface HeroSlide {
  id: number;
  image: string;
  subtitle: string;
  title: string;
}

export interface ClassItem {
  id: number;
  image: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  price: string;
}

export interface EventItem {
  id: number;
  image: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  tag: string;
}

export interface GalleryItem {
  id: number;
  image: string;
  title: string;
  category: string;
  featured?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface MenuSection {
  title: string;
  links: NavLink[];
}
