import { description, shop } from "./shop";

// Schema.org facts about the shop. Everything here must also be visible on the page.
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ClothingStore",
      "@id": `${shop.url}/#store`,
      name: shop.name,
      alternateName: shop.alternateName,
      description,
      url: shop.url,
      foundingDate: "2021",
      logo: `${shop.url}/logo.png`,
      image: `${shop.url}/shop-front.jpg`,
      telephone: shop.phone,
      email: shop.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: shop.street,
        addressLocality: shop.city,
        addressRegion: shop.region,
        postalCode: shop.postalCode,
        addressCountry: "IN",
      },
      hasMap: shop.maps,
      geo: { "@type": "GeoCoordinates", latitude: shop.latitude, longitude: shop.longitude },
      openingHoursSpecification: shop.hours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
      sameAs: [shop.facebook, shop.instagram],
    },
    {
      "@type": "WebSite",
      "@id": `${shop.url}/#website`,
      name: shop.name,
      url: shop.url,
      inLanguage: "en-IN",
      publisher: { "@id": `${shop.url}/#store` },
    },
  ],
};
