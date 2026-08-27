export interface GalleryImage {
  src: string;
  alt: string;
  span?: "wide" | "tall" | "normal";
}

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/cevapi-closeup.jpg",
    alt: "Close-up of hand-formed ćevapi fresh off the grill",
    span: "wide",
  },
  { src: "/images/gallery/somun-opening.jpg", alt: "Warm somun bread being torn open" },
  { src: "/images/gallery/grill-flames.jpg", alt: "Open flame grill with ćevapi cooking over charcoal" },
  {
    src: "/images/gallery/mixed-grill-table.jpg",
    alt: "Mixed grill platter shared at the table",
    span: "tall",
  },
  { src: "/images/gallery/onions-prep.jpg", alt: "Freshly chopped onions ready to serve" },
  { src: "/images/gallery/interior.jpg", alt: "Warm interior dining room at Lipa", span: "wide" },
  { src: "/images/gallery/guests-sharing.jpg", alt: "Guests sharing a meal together at Lipa" },
  { src: "/images/gallery/exterior.jpg", alt: "Lipa restaurant exterior at dusk" },
];
