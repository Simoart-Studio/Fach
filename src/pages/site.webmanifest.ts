import type { APIRoute } from "astro";
import { site } from "../content/site";

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: `${site.name} – ${site.tagline}`,
      short_name: site.name,
      lang: "pl",
      start_url: "/",
      display: "browser",
      background_color: "#f3f2ef",
      theme_color: "#16181b",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    }),
    { headers: { "Content-Type": "application/manifest+json" } },
  );
