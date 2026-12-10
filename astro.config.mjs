// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import partytown from "@astrojs/partytown";

/**
 * The canonical origin of the deployed site.
 *
 * Change `DEFAULT_SITE` (or set a `SITE_URL` environment variable at build time)
 * before deploying — it is used for canonical URLs, Open Graph tags, the
 * sitemap, the RSS feed and robots.txt.
 */
const DEFAULT_SITE = "https://swp-freelancer-portfolio.vercel.app";

export default defineConfig({
  site: process.env.SITE_URL ?? DEFAULT_SITE,

  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },

  compressHTML: true,

  integrations: [sitemap(), react(), partytown()],

  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
});
