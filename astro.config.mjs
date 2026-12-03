import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import { pruneUnusedImages } from "./src/integrations/pruneUnusedImages";

const env = { ...loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), ""), ...process.env };

const vercelUrl = env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : "";

export default defineConfig({
  site: env.PUBLIC_SITE_URL || vercelUrl || "http://localhost:4321",
  scopedStyleStrategy: "class",
  trailingSlash: "never",
  build: { format: "file" },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap(), pruneUnusedImages()],
});
