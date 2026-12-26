import { readFileSync } from "node:fs";

export function explorerPage(name: string, mobile?: string) {
  const view = (file: string) => readFileSync("server/views/" + file + ".html", "utf8");
  const desktop = view(name);
  if (!mobile) return desktop;

  // Choose the correct markup before the runtime boots, without navigating.
  const body = view(mobile).split("<body>")[1]!.split("</body>")[0];
  return desktop.replace("</body>", () => `
    <template id="mobile-view">${body}</template>
    <script src="/assets/explorers/viewport.js"></script>
  </body>`);
}
