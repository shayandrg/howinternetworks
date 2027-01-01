/** Looks up how the world reaches an address right now, from the RIPE Routing Information Service. */
import { isTier1 } from "./directory";
import type { AddressBlock, Asn, GraphLink, GraphNode } from "./types";

const ENDPOINT = "https://stat.ripe.net/data";
const TIMEOUT = 15_000;
/** What fits in the graph. Routes keep all their networks when they play. */
const CARRIERS_PER_COLUMN = 7;
const CARRIER_COLUMNS = 2;
const TIER_1_PER_COLUMN = 7;
const GRAPH = { left: 95, width: 858, middle: 260, rowHeight: 62 };

export interface BgpState {
  timestamp: string;
  bgp_state: { path: number[]; source_id: string; target_prefix: string }[];
}

/** The network answered, and it knows no route. Other errors mean that the service did not answer. */
export class NoRouteError extends Error {}

interface Observation {
  collector: string;
  prefix: string;
  /** From the collector to the owner. */
  path: Asn[];
}

const countBy = <T, K>(items: T[], key: (item: T) => K) => items.reduce((counts, item) => counts.set(key(item), (counts.get(key(item)) ?? 0) + 1), new Map<K, number>());
const mostFrequent = <K>(counts: Map<K, number>) => [...counts].sort((a, b) => b[1] - a[1])[0]?.[0];

function readObservations({ bgp_state }: BgpState): Observation[] {
  return bgp_state
    .filter(({ path }) => path.length && path.every(Number.isSafeInteger))
    .map(({ path, source_id, target_prefix }) => ({
      collector: `RRC${source_id.split("-")[0]}`,
      prefix: target_prefix,
      // Networks repeat their own number to make a route less attractive
      path: path.filter((asn, index) => asn !== path[index - 1]),
    }));
}

/** Every network on the way, counted until the first Tier 1, with its distance from the owner. */
function rankNetworks(paths: Asn[][]) {
  const routes = new Map<Asn, number>();
  const distance = new Map<Asn, number>();
  for (const path of paths) {
    for (const [index, asn] of path.toReversed().entries()) {
      routes.set(asn, (routes.get(asn) ?? 0) + 1);
      distance.set(asn, Math.min(index, distance.get(asn) ?? Infinity));
      if (index && isTier1(asn)) break;
    }
  }
  return { routes, distance };
}

function arrangeColumns(owner: Asn, { routes, distance }: ReturnType<typeof rankNetworks>) {
  const ranked = [...routes.keys()].filter((asn) => asn !== owner).sort((a, b) => routes.get(b)! - routes.get(a)!);
  const carriers = Array.from({ length: CARRIER_COLUMNS }, (_, index) => ranked.filter((asn) => !isTier1(asn) && distance.get(asn) === index + 1).slice(0, CARRIERS_PER_COLUMN)).filter((column) => column.length);
  const tier1 = ranked.filter(isTier1);
  const tier1Columns = [tier1.slice(0, TIER_1_PER_COLUMN), tier1.slice(TIER_1_PER_COLUMN, 2 * TIER_1_PER_COLUMN)].filter((column, index) => !index || column.length);
  const columns = [[owner], ...carriers, ...tier1Columns];
  const columnX = columns.map((_, index) => GRAPH.left + (GRAPH.width * index) / (columns.length - 1));
  const nodes = columns.flatMap((column, index) => column.map((asn, row): GraphNode => ({ asn, column: index, y: GRAPH.middle + (row - (column.length - 1) / 2) * GRAPH.rowHeight, routes: routes.get(asn)! })));
  return { nodes, columnX, carrierColumns: carriers.length, tier1Count: tier1.length };
}

function connect(paths: Asn[][], owner: Asn, nodes: GraphNode[], columnX: number[]) {
  const nodeOf = new Map(nodes.map((node) => [node.asn, node]));
  const links = new Map<string, GraphLink>();
  const branches = paths.map((path) => {
    const branch = [owner];
    for (const next of path.slice(0, -1).reverse()) {
      const from = nodeOf.get(branch.at(-1)!)!;
      const to = nodeOf.get(next);
      if (!to || to.column <= from.column) break;
      const key = `${from.asn}-${to.asn}`;
      const [x1, x2] = [columnX[from.column]!, columnX[to.column]!];
      const middle = (x1 + x2) / 2;
      const link = links.get(key) ?? { from: from.asn, to: to.asn, routes: 0, path: `M${x1} ${from.y}C${middle} ${from.y} ${middle} ${to.y} ${x2} ${to.y}` };
      link.routes++;
      links.set(key, link);
      branch.push(next);
      if (isTier1(next)) break;
    }
    return branch;
  });
  return { links: [...links.values()], branches };
}

/** Turns raw observations into the graph. The prefix and owner seen most often win. */
export function blockFromState(state: BgpState): AddressBlock {
  const all = readObservations(state);
  const winner = mostFrequent(countBy(all, ({ prefix, path }) => `${prefix}|${path.at(-1)}`));
  if (!winner) throw new NoRouteError("No route to this address was seen.");
  const [prefix = "", origin] = winner.split("|");
  const owner = Number(origin);
  const observations = all.filter((seen) => seen.prefix === prefix && seen.path.at(-1) === owner);
  const paths = observations.map(({ path }) => path);
  const { nodes, columnX, carrierColumns, tier1Count } = arrangeColumns(owner, rankNetworks(paths));
  return {
    id: `live-${prefix}-${state.timestamp}`,
    name: "",
    address: "",
    prefix,
    owner,
    signature: "unknown",
    routeCount: observations.length,
    averageHops: paths.reduce((sum, path) => sum + path.length - 1, 0) / observations.length,
    neighbourCount: new Set(paths.flatMap((path) => path.at(-2) ?? [])).size,
    tier1Count,
    carrierColumns,
    columnX,
    hiddenCarriers: 0,
    directPeers: [],
    nodes,
    ...connect(paths, owner, nodes, columnX),
    viewpoints: [...new Set(observations.map(({ collector }) => collector))].map((city) => ({ city, routes: observations.filter(({ collector }) => collector === city).map(({ path }) => path) })),
    lookedUpAt: state.timestamp,
  };
}

async function query<T>(endpoint: string, resource: string): Promise<T> {
  const response = await fetch(`${ENDPOINT}/${endpoint}/data.json?resource=${encodeURIComponent(resource)}`, { signal: AbortSignal.timeout(TIMEOUT), referrerPolicy: "no-referrer" });
  if (!response.ok) throw new Error(`RIPEstat answered ${response.status}`);
  return ((await response.json()) as { data: T }).data;
}

/** `target` is an IPv4 address or prefix. */
export async function lookUpBlock(target: string): Promise<AddressBlock> {
  const prefix = target.includes("/") ? target : (await query<{ prefix: string | null }>("network-info", target)).prefix;
  if (!prefix) throw new NoRouteError("No route to this address was seen.");
  const state = await query<BgpState>("bgp-state", prefix);
  return blockFromState({ ...state, bgp_state: state.bgp_state.filter((row) => row.target_prefix === prefix) });
}
