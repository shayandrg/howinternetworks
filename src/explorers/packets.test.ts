import { describe, expect, it } from "vitest";
import { TALKS, checksum, openPacket, parts } from "@/explorers/packets";

const SIZES = {
  home: [75, 91, 66, 66, 60, 571, 1514, 118, 136, 1514],
  dns: [75, 86, 137, 86, 154, 86, 102, 91],
  tcp: [66, 66, 60, 127, 60, 1514, 1514, 66, 1514, 60, 60, 60, 60, 60],
};

describe.each(Object.keys(SIZES))("packets of the %s lesson", (lesson) => {
  it("have the right size", () => {
    expect(TALKS[lesson](false).list.map((_, k) => openPacket(lesson, k).frame.length)).toEqual(SIZES[lesson]);
  });

  it("carry checksums that add up on every link", () => {
    TALKS[lesson](false).list.forEach((_, k) => {
      for (let part = 0; part < parts(lesson, k); part++)
        for (let stop = 0; stop < openPacket(lesson, k, { part }).stops.length; stop++) {
          const f = openPacket(lesson, k, { stop, part }).frame;
          expect(checksum(f.slice(14, 34))).toBe(0);
          const seg = f.slice(34, 14 + f[16] * 256 + f[17]);
          if (!seg.includes(null)) expect(checksum([...f.slice(26, 34), 0, f[23], seg.length >> 8, seg.length & 255, ...seg])).toBe(0);
        }
    });
  });

  it("give every byte to exactly one field", () => {
    TALKS[lesson](false).list.forEach((_, k) => {
      const p = openPacket(lesson, k), hits = new Array(p.frame.length).fill(0);
      p.layers.forEach((l) => l.rows.flat().forEach((f) => { if (!f.inside && f.half !== 1) for (let i = f.at; i < f.at + f.n; i++) hits[i]++; }));
      expect(hits.every((h) => h === 1)).toBe(true);
    });
  });
});

it("changes only what routers change", () => {
  const sea = openPacket("home", 2, { stop: 2 });
  expect(sea.changed.map((c) => c.name).sort()).toEqual(["Ethernet destination", "Ethernet source", "IP checksum", "IP source", "IP ttl", "TCP checksum"]);
  expect(sea.frame[22]).toBe(62);
});
