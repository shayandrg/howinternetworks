/** Autonomous system number. 0 stands for all networks that plug straight into the owner. */
export type Asn = number;
export const DIRECT_LINKS: Asn = 0;

export interface GraphNode {
  asn: Asn;
  /** 0 is the owner, then carriers, then one or two columns of Tier 1 networks. */
  column: number;
  y: number;
  /** How many of the seen routes pass through it. */
  routes: number;
}

export interface GraphLink {
  from: Asn;
  to: Asn;
  routes: number;
  /** SVG path data on the desktop graph. */
  path: string;
}

/** Everything known about how the world reaches one block of addresses. */
export interface AddressBlock {
  id: string;
  name: string;
  /** An address people know from this block, if any. */
  address: string;
  prefix: string;
  owner: Asn;
  signature: "valid" | "not-found" | "unknown";
  routeCount: number;
  averageHops: number;
  neighbourCount: number;
  tier1Count: number;
  carrierColumns: number;
  columnX: number[];
  hiddenCarriers: number;
  directPeers: Asn[];
  nodes: GraphNode[];
  links: GraphLink[];
  /** Every drawn way, from the owner outwards. */
  branches: Asn[][];
  /** Routes as they are seen from different cities, from the city to the owner. */
  viewpoints: { city: string; routes: Asn[][] }[];
  /** When a live lookup was made. Saved examples have none. */
  lookedUpAt?: string;
}

export interface NetworkName {
  name: string;
  country: string;
}

export const TIER_1_TOTAL = 15;
