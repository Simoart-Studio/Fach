import type { APIRoute } from "astro";
import { site } from "../content/site";

/** Wizytówka vCard – „Zapisz kontakt” jednym dotknięciem na telefonie. */
export const GET: APIRoute = ({ site: base }) => {
  const url = base ? new URL("/", base).href : "";
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:Stando;Adam;;;`,
    `FN:${site.owner}`,
    `ORG:${site.legalName}`,
    `TITLE:${site.tagline}`,
    `TEL;TYPE=CELL,VOICE:${site.phone}`,
    `ADR;TYPE=WORK:;;${site.address.street};${site.address.city};${site.address.region};${site.address.postalCode};Polska`,
    url && `URL:${url}`,
    "END:VCARD",
  ].filter(Boolean);
  return new Response(lines.join("\r\n") + "\r\n", { headers: { "Content-Type": "text/vcard; charset=utf-8" } });
};
