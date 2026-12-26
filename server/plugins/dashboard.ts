import { readFileSync } from "node:fs";

// Keep the exported runtime out of Vue hydration in dev and static generation.
export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook("render:response", (response, { event }) => {
    if (event.path.split("?")[0] !== "/" || response.statusCode !== 200) return;
    if (typeof response.body !== "string" || !/^<!doctype html/i.test(response.body)) return;
    response.body = readFileSync("public/design/Main.dc.html", "utf8")
      .replaceAll('src="./', 'src="/design/')
      .replaceAll(/href="(?=[\w-]+\.dc\.html)/g, 'href="/design/');
  });
});
