import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PROTOCOLS } from "@/navigation";
import { TOPIC_CATALOG } from "../catalog";
import { loadTopic } from "../load";
import type { TopicScene } from "../types";

const readScene = (slug: string) => JSON.parse(readFileSync(`public/scenes/${slug}.json`, "utf8")) as TopicScene;
const lessons = PROTOCOLS.flatMap(({ to }) => /^\/explore\/(.+)\/$/.exec(to)?.[1] ?? []);
const slugs = [...TOPIC_CATALOG.map(({ slug }) => slug), ...lessons];

it("has a page for every drawing, and a drawing for every page", () => {
  expect(readdirSync("public/scenes").map((file) => file.replace(".json", "")).sort()).toEqual([...slugs].sort());
});

describe.each(slugs)("%s", (slug) => {
  it("moves along drawn roads and lights up drawn objects", async () => {
    const topic = (await loadTopic(slug))!;
    const { routes, svg } = readScene(slug);
    for (const { moves, glow } of topic.steps) {
      for (const { path } of moves) path.slice(1).forEach((stop, index) => expect(routes).toHaveProperty([`${path[index]}>${stop}`]));
      for (const object of glow) expect(svg).toContain(`data-object="${object}"`);
    }
  });
});

it("keeps captions short", async () => {
  for (const { slug } of TOPIC_CATALOG) {
    for (const { caption } of (await loadTopic(slug))!.steps) expect(caption.split(" ").length, caption).toBeLessThanOrEqual(10);
  }
});

it("knows no other topics", async () => {
  expect(await loadTopic("no-such-topic")).toBeNull();
  expect(await loadTopic("dns")).toBeNull();
});
