import type { Flow } from "@/content/schema";
import type { StageEvent, Tone as FlowTone } from "@/content/types";
import type { Tone } from "@/lib/tone";
import type { Topic, TopicMove } from "./types";

const TONES: Record<FlowTone, Tone> = {
  lookup: "names",
  handshake: "transport",
  request: "apps",
  response: "apps",
  secure: "security",
  control: "routing",
  data: "apps",
  error: "lost",
};
const FACT_LIMIT = 3;

const flatten = (event: StageEvent): StageEvent[] => (event.type === "together" ? event.events.flatMap(flatten) : [event]);

/** Finds the shortest way between two actors along the links that are drawn. */
function pathFinder(links: Flow["scene"]["links"]) {
  const neighbours = new Map<string, string[]>();
  const connect = (from: string, to: string) => neighbours.set(from, [...(neighbours.get(from) ?? []), to]);
  for (const { from, to } of links) {
    connect(from, to);
    connect(to, from);
  }
  return (start: string, end: string): string[] => {
    const cameFrom = new Map<string, string | null>([[start, null]]);
    const queue = [start];
    for (const actor of queue) {
      if (actor === end) break;
      for (const next of neighbours.get(actor) ?? []) {
        if (cameFrom.has(next)) continue;
        cameFrom.set(next, actor);
        queue.push(next);
      }
    }
    if (!cameFrom.has(end)) return [];
    const path: string[] = [];
    for (let actor: string | null | undefined = end; actor; actor = cameFrom.get(actor)) path.unshift(actor);
    return path;
  };
}

/** Shows a protocol lesson the way topics are shown. */
export function topicFromFlow({ meta, facts, scene, steps }: Flow): Topic {
  const findPath = pathFinder(scene.links);
  const toMove = (event: StageEvent): TopicMove[] => {
    if (event.type !== "packet" && event.type !== "stream") return [];
    const stops = [event.from, ...(event.via ?? []), event.to];
    const path = stops.slice(1).reduce((way, stop) => [...way, ...findPath(way.at(-1)!, stop).slice(1)], [stops[0]!]);
    const isLost = event.type === "packet" && event.lost;
    return path.length > 1 ? [{ label: event.label, tone: isLost ? "lost" : TONES[event.tone], path }] : [];
  };
  return {
    slug: meta.slug,
    subject: "protocols",
    title: meta.title,
    line: meta.tagline,
    facts: facts.slice(0, FACT_LIMIT),
    sources: meta.sources.map(({ label, url }) => ({ label: label.split(":")[0]!, url })),
    steps: steps.map(({ title, events }) => {
      const all = events.flatMap(flatten);
      const moves = all.flatMap(toMove);
      const glow = moves.length ? [] : [...new Set(all.flatMap((event) => (event.type === "highlight" ? event.actors : [])))];
      return { name: title, caption: title, moves, glow };
    }),
  };
}
