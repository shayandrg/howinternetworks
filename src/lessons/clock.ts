import { clamp, easeInOut } from "@/lib/math";
import { pointAlong, measurePath, type Point } from "@/lib/svg-path";
import type { Lesson, LessonLayer, LessonMessage, LessonStep, WhatIf } from "./types";

export type WhatIfState = Record<WhatIf, boolean>;

/** A lost packet stops here, as a share of its way. */
const LOST_AT = 0.42;
const TRAIL_LENGTH = 96;

export const isSkipped = (step: LessonStep, whatIf: WhatIfState) => !!step.skippedWhen && whatIf[step.skippedWhen];

export const totalTime = (lesson: Lesson) => lesson.steps.at(-1)!.end;

export function stepIndexAt(lesson: Lesson, time: number): number {
  const index = lesson.steps.findIndex((step) => time < step.end);
  return index < 0 ? lesson.steps.length - 1 : index;
}

/** The nearest step that is not skipped, searching in one direction. */
export function playableStep(lesson: Lesson, index: number, direction: 1 | -1, whatIf: WhatIfState): number {
  let at = clamp(index, 0, lesson.steps.length - 1);
  while (isSkipped(lesson.steps[at]!, whatIf)) at += direction;
  return at;
}

export const sentMessages = (lesson: Lesson, whatIf: WhatIfState) =>
  lesson.messages.filter((message) => !isSkipped(lesson.steps[message.step]!, whatIf));

export const isTravelling = (message: LessonMessage, time: number) => time >= message.start && time < message.end;

/** The message on the wire now, or else the last one that arrived. */
export function messageAt(messages: LessonMessage[], time: number): LessonMessage {
  return (
    messages.findLast((message) => isTravelling(message, time)) ??
    messages.findLast((message) => message.end <= time) ??
    messages[0]!
  );
}

/** Real milliseconds since Enter was pressed, without the steps that were skipped. */
export function elapsedMs(lesson: Lesson, time: number, whatIf: WhatIfState): number {
  const marks = [{ start: 0, sentAtMs: 0 }, ...lesson.messages];
  const next = marks.findIndex((mark, index) => index > 0 && time <= mark.start);
  let real = marks.at(-1)!.sentAtMs;
  if (next > 0) {
    const [before, after] = [marks[next - 1]!, marks[next]!];
    real = before.sentAtMs + ((after.sentAtMs - before.sentAtMs) * (time - before.start)) / (after.start - before.start || 1);
  }
  const current = stepIndexAt(lesson, time);
  const saved = lesson.steps.reduce((sum, step, index) => sum + (index < current && isSkipped(step, whatIf) ? step.waitMs : 0), 0);
  return Math.max(0, Math.round(real - saved));
}

export interface TravellingPacket extends Point {
  /** 0 until the packet is lost, then up to 1 as it fades. */
  lostness: number;
  route: string;
  trailDash: string;
  trailOffset: number;
}

/** Where a message is on its route. Needs a browser to measure the path. */
export function locate(lesson: Lesson, message: LessonMessage, time: number): TravellingPacket {
  const progress = (time - message.start) / (message.end - message.start);
  const lostness = message.lost ? clamp((progress - LOST_AT) / (1 - LOST_AT), 0, 1) : 0;
  const route = lesson.routes[message.route]!;
  const travelled = easeInOut(message.lost ? Math.min(progress, LOST_AT) : progress);
  const { length } = measurePath(route);
  const distance = length * travelled;
  const tail = Math.min(distance, TRAIL_LENGTH);
  const point = pointAlong([route], travelled);
  return { x: point.x, y: point.y + lostness * 40, lostness, route, trailDash: `${tail} ${length * 2}`, trailOffset: tail - distance };
}

/** The layers a viewer may see: none of TLS without HTTPS, and nothing inside the seal for a spy. */
export function visibleLayers(message: LessonMessage, { plain, spying }: { plain: boolean; spying: boolean }): LessonLayer[] {
  let layers = message.layers;
  if (plain) {
    const open = (text: string) => text.replace("443", "80");
    layers = layers
      .filter((layer) => layer.family !== "security")
      .map((layer) => ({ ...layer, sealed: false, summary: open(layer.summary), fields: layer.fields.map((field) => ({ ...field, value: open(field.value) })) }));
  }
  const firstSealed = layers.findIndex((layer) => layer.sealed);
  if (!spying || firstSealed < 0) return layers;
  const visible = layers.slice(0, layers[firstSealed]!.family === "security" ? firstSealed : firstSealed - 1);
  const size = `${message.bytes.toLocaleString("en")} bytes`;
  return [...visible, { name: "Sealed", family: "sealed", summary: "no key", sealed: true, fields: [{ label: "Contents", value: "Unreadable" }, { label: "Size", value: size }] }];
}
