import { fileURLToPath } from "node:url";
import { ALL_PAGES } from "./src/navigation";

const FONTS = "https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=IBM+Plex+Mono:wght@400;500&display=swap";
const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2 22 7 12 12 2 7z' fill='%23fff'/%3E%3Cpath d='M2 7l10 5v10L2 17z' fill='%23b3b8c0'/%3E%3Cpath d='M22 7 12 12v10l10-5z' fill='%236f7681'/%3E%3C/svg%3E";

export default defineNuxtConfig({
  compatibilityDate: "2026-11-25",
  modules: ["@nuxt/eslint"],
  alias: {
    "@": fileURLToPath(new URL("./src", import.meta.url)),
  },
  css: ["~/assets/css/tokens.css", "~/assets/css/base.css", "~/assets/css/controls.css"],
  components: [{ path: "~/components", pathPrefix: false }],
  experimental: { typedPages: true },
  typescript: { strict: true },
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      titleTemplate: "%s · How the Internet Works",
      meta: [{ name: "theme-color", content: "#0b0c0e" }],
      link: [
        { rel: "icon", type: "image/svg+xml", href: FAVICON },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        { rel: "stylesheet", href: FONTS },
      ],
    },
  },
  nitro: {
    preset: "static",
    cloudflare: { deployConfig: false },
    prerender: {
      crawlLinks: true,
      autoSubfolderIndex: true,
      failOnError: true,
      routes: [...ALL_PAGES, "/sitemap.xml", "/robots.txt"],
    },
  },
});
