import type { Family, Tone } from "@/lib/tone";

export type LessonId = "home" | "dns" | "tcp";
/** "What if" switches: the address is already cached, or the site has no HTTPS. */
export type WhatIf = "cached" | "plain";

export interface LessonStep {
  name: string;
  caption: string;
  /** Text on the laptop screen. Empty while typing, "page" when the page has loaded. */
  screen: string;
  /** Animation time, in milliseconds. */
  start: number;
  end: number;
  /** Real time this step takes, in milliseconds. */
  waitMs: number;
  activeObjects: string[];
  skippedWhen?: WhatIf;
  cost?: { label: string; tone: Tone };
}

export interface LessonLayer {
  name: string;
  family: Tone;
  summary: string;
  sealed: boolean;
  fields: { label: string; value: string }[];
}

export interface LessonMessage {
  name: string;
  family: Family;
  lane: number;
  step: number;
  start: number;
  end: number;
  sentAtMs: number;
  sealed: boolean;
  lost: boolean;
  bytes: number;
  from: string;
  to: string;
  route: number;
  layers: LessonLayer[];
}

export interface Lesson {
  id: LessonId;
  title: string;
  /** Code of the protocol tile this lesson belongs to. */
  tile: string;
  initialTime: number;
  whatIf: { key: WhatIf; label: string }[];
  lanes: { name: string; family: Family }[];
  steps: LessonStep[];
  messages: LessonMessage[];
  /** SVG path data, from sender to receiver. */
  routes: string[];
}

export interface SceneLabel {
  left: number;
  top: number;
  width: number;
  align: "left" | "center" | "right";
  name: string;
  detail: string;
}

export interface LessonScene {
  objects: { id: string | null; svg: string }[];
  labels: SceneLabel[];
  /** Phones show part of the scene at a time, so some labels sit elsewhere. */
  mobileLabels?: SceneLabel[];
  /** The laptop screen, which is real HTML on top of the drawing. */
  screen: { left: number; top: number; width: number; height: number };
}
