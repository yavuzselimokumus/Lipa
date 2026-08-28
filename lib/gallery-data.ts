export interface GalleryImage {
  src: string;
  alt: string;
  span?: "wide" | "tall" | "normal";
}

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/grilled-sausages.jpg",
    alt: "Lipa'da taş tabakta servis edilen, eritilmiş peynirli sıcak ızgara sosisler",
    span: "wide",
  },
  {
    src: "/images/gallery/tuzlama-detail.jpg",
    alt: "Sofrada dilimlenen tavada pişmiş kuru etin yakın çekimi",
    span: "tall",
  },
  {
    src: "/images/gallery/wrap-filling.jpg",
    alt: "Bir misafirin sıcak lavaşı kavurma et ve yeşil biberle doldurması",
  },
  {
    src: "/images/gallery/plate-wrap.jpg",
    alt: "Kavurma et, bulgur pilavı ve ızgara yeşil biberle tabaklanmış sarma",
  },
  {
    src: "/images/gallery/cheese-pull.jpg",
    alt: "Sote mantarlı tavada uzayan eritilmiş peynir",
    span: "tall",
  },
  {
    src: "/images/gallery/table-spread.jpg",
    alt: "Kuru et, mezeler, sıcak ekmek ve saç tavadan oluşan paylaşımlı bir sofra",
    span: "wide",
  },
];
