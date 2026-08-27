import { restaurant } from "@/lib/restaurant";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.legalName,
    image: `${restaurant.siteUrl}/images/hero-cevapi.jpg`,
    url: restaurant.siteUrl,
    telephone: restaurant.phone,
    servesCuisine: restaurant.cuisine,
    priceRange: restaurant.priceRange.label,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${restaurant.address.line1} ${restaurant.address.line2}`,
      addressLocality: restaurant.address.city,
      addressRegion: restaurant.address.region,
      postalCode: restaurant.address.postalCode,
      addressCountry: restaurant.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: restaurant.geo.latitude,
      longitude: restaurant.geo.longitude,
    },
    openingHoursSpecification: restaurant.hours.map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.open,
      closes: entry.close,
    })),
    menu: `${restaurant.siteUrl}/menu`,
    acceptsReservations: "False",
    sameAs: [restaurant.social.instagram, restaurant.social.facebook],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: restaurant.rating.value,
      reviewCount: restaurant.rating.count,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
