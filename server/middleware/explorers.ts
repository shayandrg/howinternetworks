import { defineEventHandler, setHeader } from "h3";
import { explorerPage } from "../utils/explorer";

const routes = new Map<string, [string, string?]>([
  ["/cables", ["cables", "cables-mobile"]],
  ["/cables/path", ["cables-path", "cables-mobile"]],
  ["/networks", ["networks", "networks-mobile"]],
  ["/dns", ["dns"]],
  ["/tcp", ["tcp"]],
  ["/submarine-cables", ["submarine-cables"]],
]);

export default defineEventHandler((event) => {
  const page = routes.get(event.path.split("?")[0]!.replace(/\/$/, ""));
  if (!page) return;
  setHeader(event, "content-type", "text/html; charset=utf-8");
  return explorerPage(...page);
});
