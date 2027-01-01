import { ALL_PAGES } from "@/navigation";

const SITE_URL = "https://howinternetworks.com";

export default defineEventHandler((event) => {
  setHeader(event, "content-type", "application/xml; charset=utf-8");
  const entries = ALL_PAGES.map((page) => `  <url><loc>${SITE_URL}${page}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
});
