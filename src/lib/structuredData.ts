import type { FaqItem } from "../content/faq";
import { services, type Service } from "../content/services";
import { site } from "../content/site";

type Schema = Record<string, unknown>;

export const toJsonLd = (schema: Schema) => JSON.stringify(schema).replace(/</g, "\\u003c");

const businessId = (base: URL) => new URL("/#firma", base).href;

export function businessSchema(base: URL): Schema {
  return {
    "@context": "https://schema.org",
    "@type": ["Plumber", "LocalBusiness"],
    "@id": businessId(base),
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: new URL("/", base).href,
    image: new URL("/og-image.jpg", base).href,
    logo: new URL("/icon-512.png", base).href,
    telephone: site.phone,
    foundingDate: site.foundedIso,
    founder: { "@type": "Person", name: site.owner },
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
    areaServed: site.areas.map((name) => ({ "@type": "City", name })),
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

export function serviceSchema(base: URL, service: Service): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: new URL(`/uslugi/${service.slug}`, base).href,
    provider: { "@id": businessId(base) },
    areaServed: site.areas.map((name) => ({ "@type": "City", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.items.map((i) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: i.title, description: i.text },
      })),
    },
  };
}

export function faqSchema(items: FaqItem[]): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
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
