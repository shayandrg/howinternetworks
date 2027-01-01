import { describe, expect, it } from "vitest";
import type { LessonId } from "@/lessons/types";
import { checksum } from "../bytes";
import { dumpRows, groupChanges, viewLayers } from "../explain";
import { messageCount, openPacket, packetParts } from "../open";

const SIZES: Record<LessonId, number[]> = {
  home: [75, 91, 66, 66, 60, 571, 1514, 118, 136, 1514],
  dns: [75, 86, 137, 86, 154, 86, 102, 91],
  tcp: [66, 66, 60, 127, 60, 1514, 1514, 66, 1514, 60, 60, 60, 60, 60],
};
const LESSONS = Object.keys(SIZES) as LessonId[];
const indexes = (lesson: LessonId) => Array.from({ length: messageCount(lesson) }, (_, index) => index);

describe.each(LESSONS)("packets of the %s lesson", (lesson) => {
  it("have the right size", () => {
    expect(indexes(lesson).map((index) => openPacket(lesson, index).frame.length)).toEqual(SIZES[lesson]);
  });

  it("carry checksums that add up on every link", () => {
    for (const index of indexes(lesson)) {
      for (let part = 0; part < packetParts(lesson, index); part++) {
        for (let stop = 0; stop < openPacket(lesson, index, { part }).stops.length; stop++) {
          const { frame } = openPacket(lesson, index, { stop, part });
          expect(checksum(frame.slice(14, 34))).toBe(0);
          const segment = frame.slice(34, 14 + frame[16]! * 256 + frame[17]!);
          const pseudoHeader = [...frame.slice(26, 34), 0, frame[23]!, segment.length >> 8, segment.length & 255];
          if (!segment.includes(null)) expect(checksum([...pseudoHeader, ...segment])).toBe(0);
        }
      }
    }
  });

  it("give every byte to exactly one field", () => {
    for (const index of indexes(lesson)) {
      const { frame, layers } = openPacket(lesson, index);
      const owners = new Array<number>(frame.length).fill(0);
      for (const field of layers.flatMap((layer) => layer.rows.flat())) {
        if (field.inside || field.sharesByte) continue;
        for (let at = field.offset; at < field.offset + field.length; at++) owners[at]!++;
      }
      expect(owners.every((count) => count === 1)).toBe(true);
    }
  });
});

it("changes only what routers change", () => {
  const atSea = openPacket("home", 2, { stop: 2 });
  expect(atSea.changes.map(({ name }) => name).sort()).toEqual(["Ethernet destination", "Ethernet source", "IP checksum", "IP source", "IP ttl", "TCP checksum"]);
  expect(atSea.frame[22]).toBe(62);
  expect(groupChanges(atSea).map(({ name }) => name)).toEqual(["MAC addresses", "TTL", "Address", "Checksums"]);
});

it("hides everything inside a seal from a spy", () => {
  const packet = openPacket("home", 8);
  const visible = viewLayers(packet, true).flatMap((layer) => layer.rows.flat().map((field) => field.value));
  expect(visible.join()).not.toMatch(/GET|example/);
  expect(viewLayers(packet, false).at(-1)!.rows.flat()[0]!.value).toBe("GET / HTTP/1.1");
});

it("folds long runs of bytes without losing any", () => {
  const packet = openPacket("home", 9);
  const shown = dumpRows(packet.frame, viewLayers(packet, false)).reduce((sum, row) => sum + (row.kind === "bytes" ? row.cells.length : Number(row.text.replace(/\D/g, ""))), 0);
  expect(shown).toBe(packet.frame.length);
});
