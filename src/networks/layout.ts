/** Places the boxes of the graph and draws the lines between them, on a wide screen and on a phone. */
import { isTier1 } from "./directory";
import { DIRECT_LINKS, type AddressBlock, type Asn } from "./types";

export const DESKTOP = { width: 1060, height: 540, boxWidth: 150, boxHeight: 32, laneY: 520 };
const PHONE = { width: 358, cell: 84, columns: 4 };

type Point = [x: number, y: number];

/** A box on the graph. x and y are its middle. */
export interface PlacedBox {
  x: number;
  y: number;
  width: number;
  height: number;
  /** Rows on a phone and columns on a desktop, in the order they appear. */
  order: number;
}

/** A right-angled line with rounded corners. */
export function roundedLine(points: Point[], radius: number): string {
  const [first, ...others] = points;
  let path = `M${first![0]} ${first![1]}`;
  others.slice(0, -1).forEach((corner, index) => {
    const [before, after] = [points[index]!, points[index + 2]!];
    const lengthIn = Math.hypot(corner[0] - before[0], corner[1] - before[1]);
    const lengthOut = Math.hypot(after[0] - corner[0], after[1] - corner[1]);
    const size = Math.min(radius, lengthIn / 2, lengthOut / 2);
    if (size < 0.5) {
      path += `L${corner[0]} ${corner[1]}`;
      return;
    }
    const toward = (end: Point, length: number) => `${corner[0] + ((end[0] - corner[0]) / length) * size} ${corner[1] + ((end[1] - corner[1]) / length) * size}`;
    path += `L${toward(before, lengthIn)}Q${corner[0]} ${corner[1]} ${toward(after, lengthOut)}`;
  });
  const last = points.at(-1)!;
  return `${path}L${last[0]} ${last[1]}`;
}

export function desktopBoxes({ nodes, columnX }: AddressBlock): Map<Asn, PlacedBox> {
  return new Map(nodes.map(({ asn, column, y }) => [asn, { x: columnX[column]!, y, width: DESKTOP.boxWidth, height: DESKTOP.boxHeight, order: column }]));
}

interface PhoneRow {
  top: number;
  bottom: number;
  asns: Asn[];
}

export interface PhoneLayout {
  height: number;
  boxes: Map<Asn, PlacedBox>;
  tier1Box: { top: number; height: number };
  /** From one box up to another, always through the gaps. Null when the other one is not above it. */
  lineUp: (from: Asn, to: Asn) => string | null;
  /** From one box down to the next, or to the top of the Tier 1 box. */
  lineDown: (from: Asn, to: Asn | null) => string;
}

/** Which cells of a row its boxes take: [first cell, number of cells]. */
const ROW_SPANS: Record<number, [number, number][]> = {
  1: [[1, 2]],
  2: [[0, 2], [2, 2]],
  3: [[0, 1], [1, 2], [3, 1]],
  4: [[0, 1], [1, 1], [2, 1], [3, 1]],
};

/** Owner on top, carriers in rows below it, and a grid of Tier 1 networks at the bottom. */
export function phoneLayout(block: AddressBlock): PhoneLayout {
  const gap = (PHONE.width - PHONE.columns * PHONE.cell) / (PHONE.columns - 1);
  const boxes = new Map<Asn, PlacedBox>();
  const rows: PhoneRow[] = [];
  let y = 0;
  const addRow = (asns: Asn[], spans: [number, number][], height: number) => {
    asns.forEach((asn, index) => {
      const [cell, count] = spans[index]!;
      const width = count * PHONE.cell + (count - 1) * gap;
      boxes.set(asn, { x: cell * (PHONE.cell + gap) + width / 2, y: y + height / 2, width, height, order: rows.length });
    });
    rows.push({ top: y, bottom: y + height, asns });
    y += height;
  };
  const byRoutes = (isWanted: (node: AddressBlock["nodes"][number]) => boolean) => block.nodes.filter(isWanted).sort((a, b) => b.routes - a.routes).map(({ asn }) => asn);

  addRow([block.owner], ROW_SPANS[1]!, 52);
  for (let column = 1; column <= block.carrierColumns; column++) {
    const waiting = byRoutes((node) => node.column === column);
    for (let isFirst = true; waiting.length; isFirst = false) {
      y += isFirst ? 28 : 8;
      // Five in two rows look better as three and two
      const row = waiting.splice(0, waiting.length === 5 ? 3 : PHONE.columns);
      // The busiest of three takes the wide middle
      addRow(row.length === 3 ? [row[1]!, row[0]!, row[2]!] : row, ROW_SPANS[row.length]!, 44);
    }
  }
  y += 28;
  const tier1Top = y;
  const firstTier1Row = rows.length;
  y += 26;
  const tier1 = byRoutes(({ asn }) => asn !== block.owner && isTier1(asn));
  for (let index = 0; index < tier1.length; index += PHONE.columns) {
    if (index) y += 7;
    addRow(tier1.slice(index, index + PHONE.columns), ROW_SPANS[4]!, 44);
  }
  y += 8;

  const gaps = [-5, ...[1, 2, 3].map((cell) => cell * PHONE.cell + (cell - 0.5) * gap), PHONE.width + 5];
  const isInTier1Box = (box: PlacedBox) => box.order >= firstTier1Row;
  const freeGap = (between: PhoneRow[], distance: (x: number) => number) => {
    const obstacles = between.flatMap(({ asns }) => asns).map((asn) => boxes.get(asn)!);
    return gaps.filter((x) => !obstacles.some((box) => x > box.x - box.width / 2 && x < box.x + box.width / 2)).sort((a, b) => distance(a) - distance(b))[0]!;
  };

  const lineUp = (from: Asn, to: Asn) => {
    const [a, b] = [boxes.get(from)!, boxes.get(to)!];
    const [rowA, rowB] = [rows[a.order]!, rows[b.order]!];
    if (a.order < b.order) return null;
    if (a.order === b.order) return roundedLine([[a.x, a.y], [a.x, rowA.top - 3.5], [b.x, rowA.top - 3.5], [b.x, b.y]], 4);
    const isNextRow = a.order - b.order === 1;
    const exit = isNextRow && !isInTier1Box(a) ? (rowA.top + rowB.bottom) / 2 : rowA.top - 3.5;
    if (isNextRow) return roundedLine([[a.x, a.y], [a.x, exit], [b.x, exit], [b.x, b.y]], 8);
    const entry = rowB.bottom + (isInTier1Box(b) ? 3.5 : 14);
    const free = freeGap(rows.slice(b.order + 1, a.order), (x) => Math.abs(x - a.x) + Math.abs(x - b.x));
    return roundedLine([[a.x, a.y], [a.x, exit], [free, exit], [free, entry], [b.x, entry], [b.x, b.y]], 4);
  };

  const lineDown = (from: Asn, to: Asn | null) => {
    const a = boxes.get(from)!;
    const b = to === null ? null : boxes.get(to)!;
    const start = a.y + a.height / 2;
    const end = b ? b.y - b.height / 2 : tier1Top;
    const between = rows.slice(a.order + 1, b ? b.order : firstTier1Row);
    if (!between.length) {
      const x = b?.x ?? a.x;
      const bend = (end - start) / 2;
      return `M${a.x} ${start}C${a.x} ${start + bend} ${x} ${end - bend} ${x} ${end}`;
    }
    const turn = (start + between[0]!.top) / 2;
    const free = freeGap(between, (x) => Math.abs(x - a.x));
    return roundedLine([[a.x, start], [a.x, turn], [free, turn], ...(b ? ([[free, end - 10], [b.x, end - 10], [b.x, end]] as Point[]) : ([[free, end]] as Point[]))], 5);
  };

  return { height: y, boxes, tier1Box: { top: tier1Top, height: y - tier1Top }, lineUp, lineDown };
}

/** One hop of a route as a drawn line. Some are drawn from the other end, or of two lines. */
export interface Hop {
  path: string;
  isReversed?: boolean;
  /** A second line to follow backwards after the first. */
  then?: string;
}

export interface Trip {
  /** One for every hop. Null where nothing is drawn. */
  hops: (Hop | null)[];
  /** Stops outside the graph, drawn below it. The first one is the city. */
  lane: { asn: Asn | null; x: number }[];
  /** Networks of the route that are in the graph. */
  drawn: ReadonlySet<Asn>;
}

/** Splits a route into the part that the graph draws and the part before it. */
function splitRoute(block: AddressBlock, route: Asn[]) {
  const outwards = route.toReversed();
  const hasLink = (from: Asn, to: Asn) => block.links.some((link) => link.from === from && link.to === to);
  let last = 0;
  while (last + 1 < outwards.length && hasLink(outwards[last]!, outwards[last + 1]!)) last++;
  const isDirect = last === 0 && outwards.length === 2 && block.nodes.some(({ asn }) => asn === DIRECT_LINKS);
  return { inside: isDirect ? [block.owner, DIRECT_LINKS] : outwards.slice(0, last + 1), outside: outwards.slice(last + 1).reverse(), isDirect };
}

const LANE_STEP = 170;
const LANE_RIGHT = 953;

export function desktopTrip(block: AddressBlock, route: Asn[]): Trip {
  const { inside, outside, isDirect } = splitRoute(block, route);
  const boxes = desktopBoxes(block);
  const linkPath = (from: Asn, to: Asn) => block.links.find((link) => link.from === from && link.to === to)!.path;
  const entry = boxes.get(inside.at(-1)!)!;
  const nextColumn = block.columnX[entry.order + 1];
  const riser = nextColumn ? (entry.x + nextColumn) / 2 : 1049;
  const count = 1 + outside.length;
  const fitsRight = LANE_RIGHT - LANE_STEP * (count - 1) - DESKTOP.boxWidth / 2 > riser + 8;
  const xs = Array.from({ length: count }, (_, index) => (fitsRight ? LANE_RIGHT - LANE_STEP * index : riser - 97 - LANE_STEP * (count - 1 - index)));

  const hops: Hop[] = xs.slice(1).map((x, index) => ({ path: `M${xs[index]} ${DESKTOP.laneY}H${x}` }));
  const join = roundedLine([[xs.at(-1)!, DESKTOP.laneY], [riser, DESKTOP.laneY], [riser, entry.y], [entry.x, entry.y]], 10);
  if (isDirect) hops.push({ path: join, then: linkPath(block.owner, DIRECT_LINKS) });
  else {
    hops.push({ path: join });
    for (let index = inside.length - 1; index > 0; index--) hops.push({ path: linkPath(inside[index - 1]!, inside[index]!), isReversed: true });
  }
  return { hops, lane: [null, ...outside].map((asn, index) => ({ asn, x: xs[index]! })), drawn: new Set(inside) };
}

export function phoneTrip(block: AddressBlock, route: Asn[], { lineUp }: PhoneLayout): Trip {
  const { inside, outside, isDirect } = splitRoute(block, route);
  const hops: (Hop | null)[] = [null, ...outside.map(() => null)];
  if (isDirect) hops[hops.length - 1] = { path: lineUp(DIRECT_LINKS, block.owner)! };
  else {
    for (let index = inside.length - 1; index > 0; index--) {
      const [from, to] = [inside[index]!, inside[index - 1]!];
      const up = lineUp(from, to);
      hops.push(up ? { path: up } : { path: lineUp(to, from)!, isReversed: true });
    }
  }
  return { hops, lane: [], drawn: new Set(inside) };
}
