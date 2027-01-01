import type { Cable } from "./atlas";
import type { CableRoute, CutId } from "./route";

export const COLORS = {
  page: "#0b0c0e",
  map: "#0e1013",
  globe: "#101317",
  rim: "#2c3138",
  land: "#1b1e23",
  coast: "#343a42",
  border: "#2b3037",
  sea: "#55c2d4",
  seaHover: "#c9f1f7",
  overland: "#f0ab4c",
  cut: "#ff6a5c",
  ink: "#eef0f2",
  inkSoft: "#b3b8c0",
};

/** What the map shows right now. */
export interface MapPicture {
  isVisible: (cable: Cable) => boolean;
  /** Cables that became ready in this year stand out while the years play. */
  highlightedYear: number | null;
  selected: number | null;
  hovered: number | null;
  /** The traced route, while tracing. */
  trace: { route: CableRoute | null; from: string; to: string; cuts: readonly CutId[]; /** How far the packet is, from 0 to 1. */ packet: number } | null;
  showTowns: boolean;
  isPhone: boolean;
}
