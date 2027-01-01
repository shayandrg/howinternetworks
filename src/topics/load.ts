import type { Flow } from "@/content/schema";
import { isExploreLesson } from "@/navigation";
import { TOPIC_CATALOG, type TopicEntry } from "./catalog";
import { topicFromFlow } from "./from-flow";
import type { Topic, TopicContent } from "./types";

const CONTENT: Record<TopicEntry["subject"], () => Promise<{ default: Record<string, TopicContent> }>> = {
  journeys: () => import("./content/journeys"),
  hardware: () => import("./content/hardware"),
  addresses: () => import("./content/addresses"),
  security: () => import("./content/security"),
  web: () => import("./content/web"),
  history: () => import("./content/history"),
};
const FLOWS = import.meta.glob<Record<string, Flow>>("../content/flows/*.ts");

/** Loads a topic, or a protocol lesson in the shape of one. Null when there is none by that name. */
export async function loadTopic(slug: string): Promise<Topic | null> {
  const entry = TOPIC_CATALOG.find((topic) => topic.slug === slug);
  if (entry) {
    const content = (await CONTENT[entry.subject]()).default[slug];
    return content ? { ...entry, ...content } : null;
  }
  const loadFlow = FLOWS[`../content/flows/${slug}.ts`];
  if (!isExploreLesson(slug) || !loadFlow) return null;
  const flow = Object.values(await loadFlow())[0];
  return flow ? topicFromFlow(flow) : null;
}
