import { site } from "../config/site";
import { partyPackages } from "../data/pricing";

const areas = [
  "Killeen",
  "Copperas Cove",
  "Harker Heights",
  "Nolanville",
  "Fort Hood",
  "Belton",
  "Temple",
];

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "EntertainmentBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: ["Team Battle Ready", "TBR", "B4TTL3", "Battle Ready Gaming Trailer"],
    description: site.description,
    url: site.url,
    telephone: "+1-254-251-5219",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Killeen",
      addressRegion: "TX",
      addressCountry: "US",
    },
    parentOrganization: {
      "@type": "Organization",
      "@id": "https://leadthewaylogistics.info/#organization",
      name: site.parent.name,
      url: site.parent.href,
    },
    sameAs: site.instagram.map((account) => account.href),
    image: `${site.url}${site.logo.chrome}`,
    slogan: site.slogan,
    areaServed: areas.map((name) => ({
      "@type": name === "Fort Hood" ? "AdministrativeArea" : "City",
      name,
    })),
    priceRange: "$349–$949",
    makesOffer: partyPackages.map((pkg) => ({
      "@type": "Offer",
      name: `${pkg.name} — ${pkg.timeLabel} gaming trailer package`,
      description: pkg.summary,
      price: pkg.weekdayPrice.toFixed(2),
      priceCurrency: "USD",
      url: `${site.url}/book?pkg=${pkg.id}`,
    })),
  };
}

/** Service + breadcrumb markup for a city landing page. */
export function citySchema(cityName: string, path: string) {
  const url = `${site.url}${path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Video game truck and gaming trailer rental in ${cityName}, TX`,
      serviceType: "Mobile gaming trailer party rental",
      url,
      provider: { "@id": `${site.url}/#business` },
      areaServed: { "@type": "City", name: `${cityName}, TX` },
      offers: partyPackages.map((pkg) => ({
        "@type": "Offer",
        name: pkg.name,
        price: pkg.weekdayPrice.toFixed(2),
        priceCurrency: "USD",
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Areas", item: `${site.url}/areas` },
        { "@type": "ListItem", position: 3, name: cityName, item: url },
      ],
    },
  ];
}
