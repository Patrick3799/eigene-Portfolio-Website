import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

// TODO: Vor dem Live-Gang durch die echte Domain ersetzen (wird für Sitemap & SEO-Tags gebraucht).
const SITE_URL = "https://www.deine-domain-hier.de";

export default defineConfig({
  site: SITE_URL,
  integrations: [tailwind(), sitemap()],
  // "static" ist der Standard-Output-Modus in Astro und passt zu Vercel/Netlify als statisches Hosting.
  output: "static",
});
