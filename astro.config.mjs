// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import partytown from "@astrojs/partytown";

/**
 * The canonical origin of the deployed site.
 *
 * Change `DEFAULT_SITE` (or set a `SITE_URL` environment variable at build time)
 * before deploying — it is used for canonical URLs, Open Graph tags, the
 * sitemap, the RSS feed and robots.txt.
 */
const DEFAULT_SITE = "https://netcraftstudio.com";

export default defineConfig({
  site: process.env.SITE_URL ?? DEFAULT_SITE,

  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },

  compressHTML: true,

  integrations: [
    sitemap(),
    partytown({ config: { forward: ["dataLayer.push"] } }),
  ],

  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
});
