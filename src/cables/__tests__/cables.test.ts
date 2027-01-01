import { expect, it } from "vitest";
import { cablesPerYear, loadAtlas } from "../atlas";
import { MapCamera } from "../camera";
import cablestatus from "../data/cablestatus.json";
import { distanceKm, latitude, mercator, wrapLongitude } from "../geo";
import { cableAt } from "../hit-test";
import { findRoute } from "../route";

const atlas = loadAtlas();
const city = (name: string) => atlas.cities.findIndex((candidate) => candidate.name === name);

it("reads the whole atlas", () => {
  expect(atlas.cables).toHaveLength(99);
  expect(atlas.cables.filter(({ isPlanned }) => isPlanned)).toHaveLength(4);
  expect(cablesPerYear(atlas).reduce((sum, count) => sum + count, 0)).toBe(atlas.cables.filter(({ isPlanned, year }) => !isPlanned && year).length);
  expect(atlas.citiesByImportance.slice(0, 6).map(({ name }) => name)).toEqual(["London", "New York", "Tokyo", "Singapore", "Sydney", "São Paulo"]);
});

it("links only to cables it shows", () => {
  const names = new Set(atlas.cables.map(({ name }) => name));
  expect(Object.keys(cablestatus).filter((name) => !names.has(name))).toEqual([]);
});

it("converts between degrees and the map", () => {
  expect(latitude(mercator(51.5))).toBeCloseTo(51.5);
  expect(wrapLongitude(190)).toBe(-170);
  expect(distanceKm([0, 0], [180, 0])).toBeCloseTo(20015, 0);
});

it("finds a way, and another one when a cable is cut", () => {
  const first = findRoute(atlas, city("Singapore"), city("Chennai"))!;
  const cut = first.legs.find((leg) => leg.cut)!.cut!;
  const second = findRoute(atlas, city("Singapore"), city("Chennai"), [cut])!;
  expect(first.legs.map(({ cable }) => cable !== null && atlas.cables[cable]!.name)).toContain("Tata TIC");
  expect(second.legs.map(({ cable }) => cable !== null && atlas.cables[cable]!.name)).toContain("i2i");
  expect(second.ms).toBeGreaterThan(first.ms);
  expect(first.seaKm + first.landKm).toBeCloseTo(first.km);
  expect(first.positions).toHaveLength(first.isSea.length);
});

it("finds no way when every cable is cut", () => {
  const cuts = atlas.cables.flatMap(({ segments }) => segments.map(({ cable, index }) => `${cable}:${index}`));
  expect(findRoute(atlas, city("London"), city("New York"), cuts)).toBeNull();
});

it.each([0, 1])("points at the same place it draws, flat or round (%d)", (globe) => {
  const camera = new MapCamera({ isPhone: false, viewport: () => ({ left: 0, right: 1000, top: 0, bottom: 600 }), reducedMotion: () => true });
  camera.moveTo({ lon: -30, height: mercator(40), scale: 8, globe });
  const place = camera.unproject([560, 260])!;
  expect(camera.unproject([500, 300])).toMatchObject({ lon: expect.closeTo(-30), height: expect.closeTo(mercator(40)) });
  expect(place.lon).toBeGreaterThan(-30);
  expect(place.height).toBeGreaterThan(mercator(40));
});

it("finds the cable under the pointer", () => {
  const dunant = atlas.cables.find(({ name }) => name === "Dunant")!;
  const line = atlas.seaLines[dunant.segments[0]!.line]!;
  const [lon, lat] = line[line.length >> 1]!;
  expect(cableAt(atlas, { lon, height: mercator(lat) }, 0.5, (cable) => cable === dunant)).toBe(dunant);
  expect(cableAt(atlas, { lon, height: mercator(lat) }, 0.5, () => false)).toBeNull();
});
