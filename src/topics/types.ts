import type { Tone } from "@/lib/tone";
import type { SubjectId } from "@/navigation";

/** Something that travels along the roads of a scene. A lost one stops on the way. */
export interface TopicMove {
  label: string;
  tone: Tone;
  path: string[];
}

export interface TopicStep {
  name: string;
  caption: string;
  moves: TopicMove[];
  /** Objects to light up, besides those on a path. Everything else fades. */
  glow: string[];
}

export interface TopicContent {
  /** The whole topic in one sentence. */
  line: string;
  facts: { label: string; value: string }[];
  sources: { label: string; url: string }[];
  steps: TopicStep[];
}

export interface Topic extends TopicContent {
  slug: string;
  subject: SubjectId;
  title: string;
}

/** A drawing from public/scenes. */
export interface TopicScene {
  id: string;
  svg: string;
  /** SVG path data for every road, keyed "from>to". */
  routes: Record<string, string>;
  labels: { id: string; text: string }[];
}
