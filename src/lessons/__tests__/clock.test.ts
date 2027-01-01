import { describe, expect, it } from "vitest";
import { conversation } from "@/packets/conversations";
import { elapsedMs, messageAt, playableStep, sentMessages, stepIndexAt, totalTime, visibleLayers } from "../clock";
import dns from "../data/dns.json";
import https from "../data/https.json";
import tcp from "../data/tcp.json";
import type { Lesson } from "../types";

const home = https as Lesson;
const asIs = { cached: false, plain: false };

describe.each([home, dns as Lesson, tcp as Lesson])("lesson $id", (lesson) => {
  it("has steps without gaps", () => {
    lesson.steps.slice(1).forEach((step, index) => expect(step.start).toBe(lesson.steps[index]!.end));
  });

  it("sends each message during its step, between the same two hosts as its packets", () => {
    const packets = conversation(lesson.id).messages;
    expect(lesson.messages).toHaveLength(packets.length);
    lesson.messages.forEach((message, index) => {
      expect(stepIndexAt(lesson, message.start)).toBe(message.step);
      expect([message.from, message.to]).toEqual([packets[index]!.from, packets[index]!.to]);
      expect(lesson.routes[message.route]).toBeDefined();
    });
  });

  it("takes as long as its waits say", () => {
    expect(elapsedMs(lesson, totalTime(lesson), asIs)).toBe(lesson.steps.reduce((sum, step) => sum + step.waitMs, 0));
  });
});

it("skips the lookup when the address is cached", () => {
  const cached = { ...asIs, cached: true };
  expect(playableStep(home, 1, 1, cached)).toBe(2);
  expect(playableStep(home, 1, -1, cached)).toBe(0);
  expect(sentMessages(home, cached)).toHaveLength(8);
  expect(elapsedMs(home, totalTime(home), cached)).toBe(112 - 24);
});

it("shows the last message once it has arrived", () => {
  const first = home.messages[0]!;
  expect(messageAt(home.messages, 0)).toBe(first);
  expect(messageAt(home.messages, first.end + 1)).toBe(first);
});

it("hides what is sealed from a spy, and seals nothing without HTTPS", () => {
  const request = home.messages[8]!;
  const names = (plain: boolean, spying: boolean) => visibleLayers(request, { plain, spying }).map(({ name }) => name);
  expect(names(false, false)).toEqual(["Ethernet", "IP", "TCP", "TLS", "HTTP"]);
  expect(names(false, true)).toEqual(["Ethernet", "IP", "TCP", "Sealed"]);
  expect(names(true, true)).toEqual(["Ethernet", "IP", "TCP", "HTTP"]);
});
