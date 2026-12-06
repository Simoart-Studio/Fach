import { mapsHref, site } from "../content/site";
import { services, type Service } from "../content/services";

type Schema = Record<string, unknown>;

const businessId = (base: URL) => new URL("/#firma", base).href;

const areaServed = () => [
  ...site.cities.map((name) => ({ "@type": "City", name })),
  { "@type": "AdministrativeArea", name: `województwo ${site.address.region}` },
];

export const toJsonLd = (schema: Schema) => JSON.stringify(schema).replace(/</g, "\\u003c");

export function businessSchema(base: URL): Schema {
  return {
    "@context": "https://schema.org",
    "@type": ["Plumber", "LocalBusiness"],
    "@id": businessId(base),
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: new URL("/", base).href,
    telephone: site.phone,
    image: new URL("/og.jpg", base).href,
    foundingDate: site.foundingYear,
    knowsAbout: services.map((s) => s.title),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: "PL",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lon },
    hasMap: mapsHref,
    areaServed: areaServed(),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Usługi",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: new URL(`/uslugi/${s.slug}`, base).href },
      })),
    },
  };
}

export function serviceSchema(base: URL, service: Service): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    url: new URL(`/uslugi/${service.slug}`, base).href,
    serviceType: service.title,
    provider: { "@id": businessId(base) },
    areaServed: areaServed(),
  };
}

export function websiteSchema(base: URL): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": new URL("/#witryna", base).href,
    name: site.name,
    url: new URL("/", base).href,
    inLanguage: "pl-PL",
    publisher: { "@id": businessId(base) },
  };
}

export function breadcrumbSchema(base: URL, trail: { name: string; path: string }[]): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Strona główna", path: "/" }, ...trail].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: new URL(item.path, base).href,
    })),
  };
}
