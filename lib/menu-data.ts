/**
 * Structured menu data. Prices are placeholders (₺XX) — no real prices were
 * supplied — and are structured so real values can be dropped in per item
 * without touching any component code.
 */

export type MenuCategoryId = "cevapi" | "grill" | "sides" | "drinks";

export interface MenuItem {
  slug: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategoryId;
  image?: string;
  featured?: boolean;
  vegetarian?: boolean;
  spicy?: boolean;
  allergens?: string[];
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export const menuCategories: MenuCategory[] = [
  {
    id: "cevapi",
    label: "Ćevapi",
    shortLabel: "Ćevapi",
    description: "Elde şekillendirilir, Boşnak usulü ateşte pişer.",
  },
  {
    id: "grill",
    label: "Tabaklar & Izgara",
    shortLabel: "Izgara",
    description: "Paylaşmak için hazırlanmış bol porsiyonlar.",
  },
  {
    id: "sides",
    label: "Yan Lezzetler",
    shortLabel: "Yanlar",
    description: "Somun, kaymak ve tabağı tamamlayan klasikler.",
  },
  {
    id: "drinks",
    label: "İçecekler",
    shortLabel: "İçecekler",
    description: "Geleneksel ve ferahlatıcı, sıcak ya da soğuk.",
  },
];

export const menuItems: MenuItem[] = [
  {
    slug: "cevapi-5",
    name: "5 Ćevapi",
    description: "Elde şekillendirilmiş ızgara dana ćevapi; sıcak somun ve soğanla.",
    price: "₺XX",
    category: "cevapi",
    image: "/images/menu/cevapi-5.jpg",
    featured: true,
  },
  {
    slug: "cevapi-10",
    name: "10 Ćevapi",
    description: "Klasik porsiyon — ateşte pişer, kömürden sıcak sıcak gelir.",
    price: "₺XX",
    category: "cevapi",
    image: "/images/menu/cevapi-10.jpg",
    featured: true,
  },
  {
    slug: "cevapi-15",
    name: "15 Ćevapi",
    description: "Gerçekten aç olanlara. Ekstra somun ve kaymakla gelir.",
    price: "₺XX",
    category: "cevapi",
    image: "/images/menu/cevapi-15.jpg",
  },
  {
    slug: "cevapi-plate",
    name: "Ćevapi Tabağı",
    description: "Ćevapi, somun, soğan, kaymak ve taze salata.",
    price: "₺XX",
    category: "grill",
    image: "/images/menu/cevapi-plate.jpg",
    featured: true,
  },
  {
    slug: "mixed-grill",
    name: "Karışık Izgara",
    description: "Ćevapi, pljeskavica ve tavuk, sofra için birlikte ızgara edilir.",
    price: "₺XX",
    category: "grill",
    image: "/images/menu/mixed-grill.jpg",
  },
  {
    slug: "pljeskavica",
    name: "Pljeskavica",
    description: "Elde düzleştirilmiş, Balkan usulü ızgara köfte.",
    price: "₺XX",
    category: "grill",
  },
  {
    slug: "chicken-grill",
    name: "Tavuk Izgara",
    description: "Marine edilmiş tavuk, kömürde ızgara edilir, somunla servis edilir.",
    price: "₺XX",
    category: "grill",
  },
  {
    slug: "somun",
    name: "Somun",
    description: "Yumuşacık, sıcak Boşnak ekmeği, siparişe özel fırınlanır.",
    price: "₺XX",
    category: "sides",
    vegetarian: true,
    image: "/images/menu/somun.jpg",
  },
  {
    slug: "kajmak",
    name: "Kaymak",
    description: "Zengin, kremamsı kaymak — ćevapinin klasik yol arkadaşı.",
    price: "₺XX",
    category: "sides",
    vegetarian: true,
  },
  {
    slug: "grilled-vegetables",
    name: "Izgara Sebze",
    description: "Biber, soğan ve domates, ateşte közlenir.",
    price: "₺XX",
    category: "sides",
    vegetarian: true,
  },
  {
    slug: "fresh-salad",
    name: "Taze Salata",
    description: "Domates, salatalık ve soğan, hafif soslanmış.",
    price: "₺XX",
    category: "sides",
    vegetarian: true,
  },
  {
    slug: "fries",
    name: "Patates Kızartması",
    description: "Dışı çıtır, içi yumuşacık.",
    price: "₺XX",
    category: "sides",
    vegetarian: true,
  },
  {
    slug: "ayran",
    name: "Ayran",
    description: "Soğuk, tuzlu yoğurt içeceği — ćevapinin klasik eşlikçisi.",
    price: "₺XX",
    category: "drinks",
    vegetarian: true,
  },
  {
    slug: "bosnian-coffee",
    name: "Boşnak Usulü Kahve",
    description: "Cezvede yavaşça demlenir, lokumla servis edilir.",
    price: "₺XX",
    category: "drinks",
    vegetarian: true,
  },
  {
    slug: "soft-drinks",
    name: "Meşrubatlar",
    description: "Klasik meşrubatların geniş seçkisi.",
    price: "₺XX",
    category: "drinks",
    vegetarian: true,
  },
  {
    slug: "traditional-drinks",
    name: "Geleneksel İçecekler",
    description: "Mevsimlik Balkan usulü içecekler, garsonunuza sorun.",
    price: "₺XX",
    category: "drinks",
    vegetarian: true,
  },
];

export function getItemsByCategory(category: MenuCategoryId): MenuItem[] {
  return menuItems.filter((item) => item.category === category);
}

export function getFeaturedItems(): MenuItem[] {
  return menuItems.filter((item) => item.featured);
}
