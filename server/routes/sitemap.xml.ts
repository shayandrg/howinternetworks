import { defineEventHandler, setHeader } from "h3";
import { topics } from "@/content";
import explore from "@/content/topics";

const BASE_URL = "https://howinternetworks.com";

export default defineEventHandler((event) => {
  setHeader(event, "content-type", "application/xml; charset=utf-8");

  const urls = [
    `${BASE_URL}/`,
    `${BASE_URL}/cables/`,
    `${BASE_URL}/cables/path/`,
    `${BASE_URL}/networks/`,
    `${BASE_URL}/dns/`,
    `${BASE_URL}/tcp/`,
    `${BASE_URL}/submarine-cables/`,
    `${BASE_URL}/library/`,
    `${BASE_URL}/topics/`,
    `${BASE_URL}/glossary/`,
    `${BASE_URL}/about/`,
    ...explore.map((t) => `${BASE_URL}/explore/${t.slug}/`),
    ...topics.filter((t) => !["dns", "tcp", "https"].includes(t.meta.slug)).map((t) => `${BASE_URL}/explore/${t.meta.slug}/`),
    ...topics.map((t) => `${BASE_URL}/learn/${t.meta.slug}/`),
  ];

  const entries = urls
    .map((loc) => `  <url><loc>${loc}</loc></url>`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
});
