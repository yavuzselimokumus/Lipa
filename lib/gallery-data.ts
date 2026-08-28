export interface GalleryImage {
  src: string;
  alt: string;
  span?: "wide" | "tall" | "normal";
}

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/grilled-sausages.jpg",
    alt: "Grilled sausages drizzled with melted cheese, served sizzling on a stone plate at Lipa",
    span: "wide",
  },
  {
    src: "/images/gallery/tuzlama-detail.jpg",
    alt: "Close-up of pan-seared cured beef being cut at the table",
    span: "tall",
  },
  {
    src: "/images/gallery/wrap-filling.jpg",
    alt: "A guest filling warm lavash with pulled beef and a green pepper",
  },
  {
    src: "/images/gallery/plate-wrap.jpg",
    alt: "Plated wrap with pulled beef, bulgur pilaf and grilled green pepper",
  },
  {
    src: "/images/gallery/cheese-pull.jpg",
    alt: "Melted cheese pulling over a skillet of sautéed mushrooms",
    span: "tall",
  },
  {
    src: "/images/gallery/table-spread.jpg",
    alt: "A shared table spread of cured beef, dips, warm bread and a saç tava skillet",
    span: "wide",
  },
];
