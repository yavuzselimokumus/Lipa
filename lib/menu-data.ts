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
    description: "Hand-formed and fire-grilled, the Bosnian way.",
  },
  {
    id: "grill",
    label: "Plates & Grill",
    shortLabel: "Grill",
    description: "Generous plates built for sharing.",
  },
  {
    id: "sides",
    label: "Sides",
    shortLabel: "Sides",
    description: "Somun, kajmak, and the classics that complete the plate.",
  },
  {
    id: "drinks",
    label: "Drinks",
    shortLabel: "Drinks",
    description: "Traditional and refreshing, hot or cold.",
  },
];

export const menuItems: MenuItem[] = [
  {
    slug: "cevapi-5",
    name: "5 Ćevapi",
    description: "Hand-shaped grilled beef ćevapi with warm somun and onions.",
    price: "₺XX",
    category: "cevapi",
    image: "/images/menu/cevapi-5.jpg",
    featured: true,
  },
  {
    slug: "cevapi-10",
    name: "10 Ćevapi",
    description: "The classic portion — fire-grilled and served hot off the coals.",
    price: "₺XX",
    category: "cevapi",
    image: "/images/menu/cevapi-10.jpg",
    featured: true,
  },
  {
    slug: "cevapi-15",
    name: "15 Ćevapi",
    description: "For the properly hungry. Comes with extra somun and kajmak.",
    price: "₺XX",
    category: "cevapi",
    image: "/images/menu/cevapi-15.jpg",
  },
  {
    slug: "cevapi-plate",
    name: "Ćevapi Plate",
    description: "Ćevapi, somun, onions, kajmak and a fresh side salad.",
    price: "₺XX",
    category: "grill",
    image: "/images/menu/cevapi-plate.jpg",
    featured: true,
  },
  {
    slug: "mixed-grill",
    name: "Mixed Grill",
    description: "Ćevapi, pljeskavica and chicken, grilled together for the table.",
    price: "₺XX",
    category: "grill",
    image: "/images/menu/mixed-grill.jpg",
  },
  {
    slug: "pljeskavica",
    name: "Pljeskavica",
    description: "A hand-flattened grilled beef patty, Balkan-style.",
    price: "₺XX",
    category: "grill",
  },
  {
    slug: "chicken-grill",
    name: "Chicken Grill",
    description: "Marinated chicken, char-grilled and served with somun.",
    price: "₺XX",
    category: "grill",
  },
  {
    slug: "somun",
    name: "Somun",
    description: "Soft, warm Bosnian flatbread, baked to order.",
    price: "₺XX",
    category: "sides",
    vegetarian: true,
    image: "/images/menu/somun.jpg",
  },
  {
    slug: "kajmak",
    name: "Kajmak",
    description: "Rich, creamy clotted cream — the classic ćevapi companion.",
    price: "₺XX",
    category: "sides",
    vegetarian: true,
  },
  {
    slug: "grilled-vegetables",
    name: "Grilled Vegetables",
    description: "Peppers, onions and tomato, charred over the fire.",
    price: "₺XX",
    category: "sides",
    vegetarian: true,
  },
  {
    slug: "fresh-salad",
    name: "Fresh Salad",
    description: "Tomato, cucumber and onion, lightly dressed.",
    price: "₺XX",
    category: "sides",
    vegetarian: true,
  },
  {
    slug: "fries",
    name: "Fries",
    description: "Crisp on the outside, soft in the middle.",
    price: "₺XX",
    category: "sides",
    vegetarian: true,
  },
  {
    slug: "ayran",
    name: "Ayran",
    description: "Cold, salted yoghurt drink — the classic ćevapi pairing.",
    price: "₺XX",
    category: "drinks",
    vegetarian: true,
  },
  {
    slug: "bosnian-coffee",
    name: "Bosnian-Style Coffee",
    description: "Slow-brewed in a džezva, served with rahat lokum.",
    price: "₺XX",
    category: "drinks",
    vegetarian: true,
  },
  {
    slug: "soft-drinks",
    name: "Soft Drinks",
    description: "A full selection of classic soft drinks.",
    price: "₺XX",
    category: "drinks",
    vegetarian: true,
  },
  {
    slug: "traditional-drinks",
    name: "Traditional Drinks",
    description: "Seasonal Balkan-style drinks, ask your server.",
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
