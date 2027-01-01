import { describe, expect, it } from "vitest";
import { isIpv4, isIpv4OrPrefix, prefixContains } from "../address";
import { EXAMPLES } from "../directory";
import { desktopTrip, phoneLayout, phoneTrip } from "../layout";
import { blockFromState, NoRouteError } from "../ripe";

describe("addresses", () => {
  it("tells addresses from other text", () => {
    expect(["1.1.1.1", "255.255.255.255"].every(isIpv4)).toBe(true);
    expect(["1.1.1", "1.1.1.256", "one"].some(isIpv4)).toBe(false);
    expect(["8.8.8.8", "8.8.8.0/24", "0.0.0.0/0"].every(isIpv4OrPrefix)).toBe(true);
    expect(["8.8.8.0/33", "8.8.8.0/", "8.8.8.0/24/1"].some(isIpv4OrPrefix)).toBe(false);
  });

  it("knows which block an address is in", () => {
    expect(prefixContains("37.252.6.0/23", "37.252.7.255")).toBe(true);
    expect(prefixContains("37.252.6.0/23", "37.252.8.0")).toBe(false);
  });
});

describe.each(EXAMPLES)("$name", (block) => {
  it("draws every route, on a desktop and on a phone", () => {
    const layout = phoneLayout(block);
    for (const { routes } of block.viewpoints) {
      for (const route of routes) {
        for (const trip of [desktopTrip(block, route), phoneTrip(block, route, layout)]) {
          expect(trip.hops).toHaveLength(route.length);
          expect(trip.drawn.has(block.owner)).toBe(true);
          for (const hop of trip.hops) if (hop) expect(hop.path).not.toMatch(/NaN|undefined/);
        }
      }
    }
  });

  it("gives every network on a phone its own place", () => {
    const boxes = [...phoneLayout(block).boxes.values()];
    boxes.forEach((a, index) => {
      for (const b of boxes.slice(index + 1)) expect(Math.abs(a.x - b.x) * 2 >= a.width + b.width || Math.abs(a.y - b.y) * 2 >= a.height + b.height).toBe(true);
    });
  });
});

describe("live lookups", () => {
  const seen = (path: number[], collector = "00") => ({ path, source_id: `${collector}-1`, target_prefix: "192.0.2.0/24" });

  it("turn observations into a graph", () => {
    const block = blockFromState({ timestamp: "2026-12-24T00:00:00", bgp_state: [seen([64500, 3356, 64496]), seen([64501, 64501, 1299, 64499, 64496], "01"), seen([1299, 64499, 64496])] });
    expect(block).toMatchObject({ owner: 64496, prefix: "192.0.2.0/24", routeCount: 3, neighbourCount: 2, tier1Count: 2, averageHops: (2 + 3 + 2) / 3 });
    expect(block.links.map(({ from, to, routes }) => [from, to, routes])).toEqual([[64496, 3356, 1], [64496, 64499, 2], [64499, 1299, 2]]);
    expect(block.viewpoints.map(({ city, routes }) => [city, routes.length])).toEqual([["RRC00", 2], ["RRC01", 1]]);
  });

  it("say when nothing was seen", () => {
    expect(() => blockFromState({ timestamp: "", bgp_state: [] })).toThrow(NoRouteError);
  });
});
