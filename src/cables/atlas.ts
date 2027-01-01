import { plainText } from "@/lib/format";
import { nearestTurn, packLines, type LineSet, type LonLat } from "./geo";
import data from "./data/atlas.json";

/** One stretch of cable between two landings or junctions. */
export interface Segment {
  cable: number;
  index: number;
  from: number;
  to: number;
  km: number;
  /** Its place in `seaLines`. */
  line: number;
}

export interface Cable {
  id: number;
  name: string;
  year: number | null;
  km: number;
  /** False when the length is measured from the drawing. */
  isLengthKnown: boolean;
  isPlanned: boolean;
  segments: Segment[];
  /** Short hops over land that belong to the cable, as pairs of towns. */
  overland: [number, number][];
  landings: number[];
  searchText: string;
}

export interface Place {
  id: number;
  name: string;
  country: string;
  position: LonLat;
  searchText: string;
}

export interface Atlas {
  coast: LineSet;
  borders: LineSet;
  sea: LineSet;
  seaLines: LonLat[][];
  cables: Cable[];
  towns: Place[];
  cities: Place[];
  /** City names to draw first when there is room for only a few. */
  citiesByImportance: Place[];
  townPoints: LineSet;
  cityPoints: LineSet;
}

type RawCable = [name: string, year: number | null, km: number | null, planned: number, segments: number[], overland: [number, number][], trunks: number[][], branches: number[]];
type RawPlace = [name: string, country: string, lon: number, lat: number];

// prettier-ignore
const FIRST_CITIES = ["London", "New York", "Tokyo", "Singapore", "Sydney", "São Paulo", "Lagos", "Mumbai", "Dubai", "Los Angeles", "Cape Town", "Moscow", "Hong Kong", "Nairobi", "Miami", "Marseille", "Honolulu", "Buenos Aires", "Lima", "Cairo", "Seattle", "Beijing", "Perth", "Auckland", "Fortaleza", "Dakar", "Lisbon", "Reykjavik", "Jakarta", "Johannesburg", "Mexico City", "Seoul", "Suva", "Santiago", "Hagåtña"];

/** Cables do not run straight, so they are a little longer than their drawing. */
const SLACK = 1.06;

/** Reads lines stored as base64: variable-length integers, each one relative to the last. */
function lineReader(encoded: string) {
  const bytes = atob(encoded);
  let at = 0;
  const unsigned = () => {
    let value = 0;
    let factor = 1;
    let byte: number;
    do {
      byte = bytes.charCodeAt(at++);
      value += (byte & 127) * factor;
      factor *= 128;
    } while (byte > 127);
    return value;
  };
  const signed = () => {
    const value = unsigned();
    return value & 1 ? -(value + 1) / 2 : value / 2;
  };
  const line = (precision: number): LonLat[] => {
    let [x, y] = [0, 0];
    return Array.from({ length: unsigned() }, () => {
      x += signed();
      y += signed();
      return [x / precision, y / precision];
    });
  };
  const lines = (precision: number) => Array.from({ length: unsigned() }, () => line(precision));
  return { line, lines };
}

const toPlace = ([name, country, lon, lat]: RawPlace, id: number): Place => ({ id, name, country, position: [lon / 100, lat / 100], searchText: plainText(`${name} ${country}`) });

function readCables(towns: Place[]): { cables: Cable[]; seaLines: LonLat[][] } {
  const reader = lineReader(data.sea);
  const seaLines: LonLat[][] = [];
  const cables = (data.cables as unknown as RawCable[]).map(([name, year, km, planned, raw, overland, trunks, branches], id): Cable => {
    const segments: Segment[] = [];
    let reference: number | undefined;
    for (let i = 0; i < raw.length; i += 3) {
      const line = reader.line(50);
      // All parts of a cable stay on the same turn of the globe
      const middle = line[line.length >> 1]![0];
      reference ??= middle;
      const shift = nearestTurn(middle, reference) - middle;
      segments.push({ cable: id, index: segments.length, from: raw[i]!, to: raw[i + 1]!, km: raw[i + 2]!, line: seaLines.length });
      seaLines.push(shift ? line.map(([lon, lat]) => [lon + shift, lat]) : line);
    }
    const drawn = segments.reduce((sum, segment) => sum + segment.km, 0);
    const ratio = km ? km / drawn : 0;
    const stretch = ratio > 0.85 && ratio < 1.35 ? ratio : SLACK;
    for (const segment of segments) segment.km *= stretch;
    const landings = [...new Set([...trunks.flat(), ...branches])];
    return {
      id,
      name,
      year,
      km: km || Math.round((drawn * SLACK) / 100) * 100,
      isLengthKnown: !!km,
      isPlanned: !!planned,
      segments,
      overland,
      landings,
      searchText: plainText([name, ...landings.flatMap((town) => [towns[town]!.name, towns[town]!.country])].join(" ")),
    };
  });
  return { cables, seaLines };
}

function readAtlas(): Atlas {
  const towns = (data.towns as unknown as RawPlace[]).map(toPlace);
  const cities = (data.cities as unknown as RawPlace[]).map(toPlace);
  const first = FIRST_CITIES.flatMap((name) => cities.find((city) => city.name === name) ?? []);
  const { cables, seaLines } = readCables(towns);
  return {
    coast: packLines(lineReader(data.outline).lines(40)),
    borders: packLines(lineReader(data.borders).lines(40)),
    sea: packLines(seaLines),
    seaLines,
    cables,
    towns,
    cities,
    citiesByImportance: [...first, ...cities.filter((city) => !first.includes(city))],
    townPoints: packLines([towns.map(({ position }) => position)]),
    cityPoints: packLines([cities.map(({ position }) => position)]),
  };
}

let atlas: Atlas | undefined;

/** The map data, unpacked once. */
export const loadAtlas = () => (atlas ??= readAtlas());

/** The year the cable list was made. */
export const LATEST_YEAR = 2026;
export const FIRST_YEAR = 1997;

/** How many cables became ready in each year, from FIRST_YEAR on. */
export const cablesPerYear = ({ cables }: Atlas) =>
  Array.from({ length: LATEST_YEAR - FIRST_YEAR + 1 }, (_, index) => cables.filter(({ isPlanned, year }) => !isPlanned && year === FIRST_YEAR + index).length);
