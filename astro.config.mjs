import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

const env = { ...loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), ""), ...process.env };

export default defineConfig({
  site: env.PUBLIC_SITE_URL || "http://localhost:4321",
  scopedStyleStrategy: "class",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [sitemap()],
});
