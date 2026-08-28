/**
 * Central restaurant configuration.
 * Real, verified fields are marked REAL. Everything marked PLACEHOLDER
 * must be replaced with the restaurant's actual information before launch.
 * Nothing here is invented and presented as fact on the live site —
 * placeholders render clearly as placeholders in the UI.
 */

export const restaurant = {
  // REAL — from Google Business listing
  name: "Lipa",
  legalName: "Lipa Köfte & Ćevapi",
  tagline: "Otantik Boşnak Mangalı",
  cuisine: "Boşnak Ćevapi ve Balkan Mangalı",
  city: "Kartal",
  region: "İstanbul",
  neighborhood: "Kordonboyu",
  country: "TR",

  // REAL
  phone: "+905455972577",
  phoneDisplay: "0545 597 25 77",

  // PLACEHOLDER — no public email on the source listing
  email: "info@lipacevapi.com",

  // REAL
  address: {
    line1: "Kordonboyu Mahallesi, Sandalcı Sk. & Akdeniz Cad.",
    line2: "Niyazi Kervan Apt.",
    postalCode: "34860",
    city: "Kartal",
    region: "İstanbul",
    country: "Türkiye",
    plusCode: "V5X8+24 Kartal, İstanbul",
    full: "Kordonboyu Mahallesi Sandalcı Sk. & Akdeniz Cad. Niyazi Kervan Apt, 34860 Kartal/İstanbul",
  },

  // PLACEHOLDER — exact coordinates to be confirmed and dropped in
  geo: {
    latitude: 40.9042,
    longitude: 29.1903,
  },

  // REAL — functional Google Maps search link built from verified name + address
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Lipa+K%C3%B6fte+%26+Cevapi+Kordonboyu+Mahallesi+Kartal+Istanbul",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Lipa+K%C3%B6fte+%26+Cevapi+Kordonboyu+Kartal+Istanbul&output=embed",

  // REAL — Google rating shown on the business listing
  rating: {
    value: 4.7,
    count: 2492,
    source: "Google",
  },

  // REAL — from listing ("₺400–800 per person", 238 respondents)
  priceRange: {
    label: "₺400–800",
    unit: "kişi başı",
    respondents: 238,
  },

  // PLACEHOLDER — only today's closing time (22:30) is confirmed on the listing;
  // full week schedule below is a placeholder using that closing time as a guide.
  // `day` stays in English — required as-is for the schema.org OpeningHoursSpecification
  // URIs in StructuredData.tsx; translate only for display, in OpeningHours.tsx.
  hours: [
    { day: "Monday", open: "09:00", close: "22:30" },
    { day: "Tuesday", open: "09:00", close: "22:30" },
    { day: "Wednesday", open: "09:00", close: "22:30" },
    { day: "Thursday", open: "09:00", close: "22:30" },
    { day: "Friday", open: "09:00", close: "22:30" },
    { day: "Saturday", open: "09:00", close: "22:30" },
    { day: "Sunday", open: "09:00", close: "22:30" },
  ],
  hoursArePlaceholder: true,

  // REAL — Instagram confirmed by the restaurant; Facebook still a placeholder
  social: {
    instagram: "https://www.instagram.com/liparestaurantcevapi/",
    facebook: "https://facebook.com/lipacevapi",
  },

  // PLACEHOLDER — wire up a real ordering platform link when available
  orderingUrl: null as string | null,
  // PLACEHOLDER — wire up a reservation platform link when available
  reservationUrl: null as string | null,

  // REAL — accessibility + service flags shown on the listing
  amenities: {
    wheelchairAccessible: true,
    dineIn: true,
    contactlessDelivery: true,
  },

  seoKeywords: [
    "yakınımda boşnak restoranı",
    "boşnak ćevapi",
    "yakınımda cevapi",
    "otantik boşnak yemekleri",
    "istanbul balkan restoranı",
    "saraybosna ćevapi",
    "kartal'da en iyi ćevapi",
    "kartal boşnak mangalı",
  ],

  siteUrl: "https://www.lipacevapi.com",
};

export type Restaurant = typeof restaurant;
