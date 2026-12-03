import { site } from "../content/site";
import { services } from "../content/services";

type Schema = Record<string, unknown>;

const businessId = (base: URL) => new URL("/#firma", base).href;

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
    foundingDate: "2019-07-04",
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
    areaServed: [
      ...site.cities.map((name) => ({ "@type": "City", name })),
      { "@type": "AdministrativeArea", name: `województwo ${site.address.region}` },
    ],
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
