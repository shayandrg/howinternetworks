import { explorerPage } from "../utils/explorer";

export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook("render:response", (response, { event }) => {
    if (event.path.split("?")[0] !== "/" || response.statusCode !== 200) return;
    if (typeof response.body !== "string" || !/^<!doctype html/i.test(response.body)) return;
    response.body = explorerPage("home", "home-mobile");
  });
});
