// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";
import robotsTxt from "astro-robots-txt";

export default defineConfig({
  // TODO: reemplazar por el dominio definitivo (lo usan SEO, sitemap y robots.txt).
  site: "https://valeriayala.netlify.app",

  // Todo el sitio se prerenderiza; solo /api/contact corre en el servidor.
  adapter: netlify({ imageCDN: false }),

  integrations: [
    react(),
    robotsTxt(),
    sitemap({
      i18n: {
        defaultLocale: "es",
        locales: { es: "es-MX", en: "en-US" },
      },
    }),
  ],

  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: { prefixDefaultLocale: false },
  },

  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Bodoni Moda",
      cssVariable: "--font-bodoni",
      weights: ["400 900"],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["Didot", "Bodoni 72", "serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "EB Garamond",
      cssVariable: "--font-garamond",
      weights: ["400 700"],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["Garamond", "Georgia", "serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Pinyon Script",
      cssVariable: "--font-pinyon",
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["cursive"],
    },
  ],

  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: "server", access: "secret", optional: true }),
      CONTACT_TO_EMAIL: envField.string({ context: "server", access: "secret", optional: true }),
      CONTACT_FROM_EMAIL: envField.string({ context: "server", access: "secret", optional: true }),
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
