/** Finds the quickest way between two cities through cables that are in use. */
import type { Atlas, Segment } from "./atlas";
import { distanceKm, nearestTurn, packLines, type LineSet, type LonLat } from "./geo";

/** Light in glass covers this distance in a millisecond. */
export const GLASS_KM_PER_MS = 204;

/** A stretch of cable that was cut, as "cable:segment". */
export type CutId = string;
export const cutId = ({ cable, index }: Pick<Segment, "cable" | "index">): CutId => `${cable}:${index}`;

export interface RouteLeg {
  /** Null on land, where the connection is an estimate. */
  cable: number | null;
  km: number;
  from: string;
  to: string;
  /** Its longest stretch, which is the one to cut. */
  cut: CutId | null;
}

export interface CableRoute {
  legs: RouteLeg[];
  line: LineSet;
  positions: LonLat[];
  /** For every point, whether the way to it goes through the sea. */
  isSea: boolean[];
  /** Distance from the start to every point of the line. */
  travelled: number[];
  seaKm: number;
  landKm: number;
  km: number;
  ms: number;
}

const CITY_TO_TOWN_KM = 110;
const TOWN_TO_TOWN_KM = 60;

interface Edge {
  a: number;
  b: number;
  km: number;
  /** What the search pays. Land links are dear, because they are guesses. */
  cost: number;
  segment?: Segment;
}

interface Graph {
  nodeCount: number;
  firstCity: number;
  edges: Edge[];
  edgesOf: number[][];
}

const graphs = new WeakMap<Atlas, Graph>();

/** Nodes are towns, then cities, then junctions in the sea. */
function buildGraph({ towns, cities, cables }: Atlas): Graph {
  const edges: Edge[] = [];
  const firstCity = towns.length;
  const linkByLand = (a: number, b: number, km: number) => edges.push({ a, b, km, cost: km * 2 + 2 });

  for (const city of cities) {
    for (const town of towns) {
      const km = distanceKm(city.position, town.position);
      if (km < CITY_TO_TOWN_KM && town.country === city.country) linkByLand(firstCity + city.id, town.id, km);
    }
  }
  towns.forEach((town, index) => {
    for (const other of towns.slice(index + 1)) {
      if (other.country !== town.country) continue;
      const km = distanceKm(town.position, other.position);
      if (km < TOWN_TO_TOWN_KM) linkByLand(town.id, other.id, km);
    }
  });

  let nodeCount = towns.length + cities.length;
  for (const cable of cables) {
    if (cable.isPlanned) continue;
    // Junctions have negative numbers, which mean something within one cable only
    const junctions = new Map<number, number>();
    const node = (end: number) => {
      if (end >= 0) return end;
      if (!junctions.has(end)) junctions.set(end, nodeCount++);
      return junctions.get(end)!;
    };
    for (const segment of cable.segments) edges.push({ a: node(segment.from), b: node(segment.to), km: segment.km, cost: segment.km + 25, segment });
    for (const [a, b] of cable.overland) {
      const km = distanceKm(towns[a]!.position, towns[b]!.position);
      edges.push({ a, b, km, cost: km + 1 });
    }
  }

  const edgesOf: number[][] = Array.from({ length: nodeCount }, () => []);
  edges.forEach(({ a, b }, index) => {
    edgesOf[a]!.push(index);
    edgesOf[b]!.push(index);
  });
  return { nodeCount, firstCity, edges, edgesOf };
}

interface Step {
  edge: Edge;
  from: number;
  to: number;
}

/** Dijkstra's algorithm. The graph has a few hundred nodes, so a plain scan beats a heap. */
function cheapestSteps({ nodeCount, edges, edgesOf }: Graph, start: number, end: number, cuts: ReadonlySet<CutId>): Step[] | null {
  const cost = new Array<number>(nodeCount).fill(Infinity);
  const arrival = new Array<Step | undefined>(nodeCount);
  const isDone = new Array<boolean>(nodeCount).fill(false);
  cost[start] = 0;
  for (;;) {
    let node = -1;
    for (let i = 0; i < nodeCount; i++) if (!isDone[i] && cost[i]! < Infinity && (node < 0 || cost[i]! < cost[node]!)) node = i;
    if (node < 0) return null;
    if (node === end) break;
    isDone[node] = true;
    for (const index of edgesOf[node]!) {
      const edge = edges[index]!;
      if (edge.segment && cuts.has(cutId(edge.segment))) continue;
      const to = edge.a === node ? edge.b : edge.a;
      const total = cost[node]! + edge.cost;
      if (total < cost[to]!) {
        cost[to] = total;
        arrival[to] = { edge, from: node, to };
      }
    }
  }
  const steps: Step[] = [];
  for (let node = end; node !== start; node = steps[0]!.from) steps.unshift(arrival[node]!);
  return steps;
}

export function findRoute(atlas: Atlas, from: number, to: number, cuts: readonly CutId[] = []): CableRoute | null {
  const graph = graphs.get(atlas) ?? buildGraph(atlas);
  graphs.set(atlas, graph);
  const steps = cheapestSteps(graph, graph.firstCity + from, graph.firstCity + to, new Set(cuts));
  if (!steps) return null;

  const placeAt = (node: number) => atlas.towns[node] ?? atlas.cities[node - graph.firstCity];
  const start = atlas.cities[from]!;
  const positions: LonLat[] = [start.position];
  const isSea = [false];
  const append = ([lon, lat]: LonLat, sea: boolean) => {
    positions.push([nearestTurn(lon, positions.at(-1)![0]), lat]);
    isSea.push(sea);
  };

  type DraftLeg = Omit<RouteLeg, "from" | "to"> & { from?: string; to?: string; longestKm: number };
  const drafts: DraftLeg[] = [];
  for (const { edge, from: origin, to: target } of steps) {
    const { segment } = edge;
    const cable = segment?.cable ?? null;
    let leg = drafts.at(-1);
    if (!leg || leg.cable !== cable) {
      leg = { cable, km: 0, from: placeAt(origin)?.name ?? leg?.to, cut: null, longestKm: 0 };
      drafts.push(leg);
    }
    leg.km += edge.km;
    leg.to = placeAt(target)?.name ?? leg.to;
    if (!segment) {
      append(placeAt(target)!.position, false);
      continue;
    }
    if (segment.km > leg.longestKm) Object.assign(leg, { longestKm: segment.km, cut: cutId(segment) });
    const line = atlas.seaLines[segment.line]!;
    for (const point of edge.a === origin ? line : line.toReversed()) append(point, true);
  }

  // A leg that starts or ends at a junction takes its name from the leg beside it
  const legs = drafts.map(({ cable, km, cut, ...ends }, index): RouteLeg => ({
    cable,
    km,
    cut,
    from: ends.from ?? drafts[index - 1]?.to ?? start.name,
    to: ends.to ?? drafts[index + 1]?.from ?? atlas.cities[to]!.name,
  }));
  const travelled = [0];
  for (let i = 1; i < positions.length; i++) travelled.push(travelled[i - 1]! + distanceKm(positions[i - 1]!, positions[i]!));
  const km = legs.reduce((sum, leg) => sum + leg.km, 0);
  const seaKm = legs.reduce((sum, leg) => sum + (leg.cable === null ? 0 : leg.km), 0);
  return { legs, line: packLines([positions]), positions, isSea, travelled, km, seaKm, landKm: km - seaKm, ms: km / GLASS_KM_PER_MS };
}
