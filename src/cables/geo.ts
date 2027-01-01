import { clamp } from "@/lib/math";

export type LonLat = [lon: number, lat: number];

const RADIANS = Math.PI / 180;
const EARTH_DIAMETER_KM = 12742;
const LAST_LATITUDE = 84;

export const degreesToRadians = (degrees: number) => degrees * RADIANS;
/** Height on a Mercator map, in the same unit as degrees of longitude. */
export const mercator = (lat: number) => Math.log(Math.tan(Math.PI / 4 + degreesToRadians(clamp(lat, -LAST_LATITUDE, LAST_LATITUDE)) / 2)) / RADIANS;
export const latitude = (height: number) => (2 * Math.atan(Math.exp(height * RADIANS)) - Math.PI / 2) / RADIANS;
/** Brings a longitude back to -180 to 180. */
export const wrapLongitude = (lon: number) => ((((lon + 180) % 360) + 360) % 360) - 180;
/** The copy of a longitude that is nearest to another one, so that lines do not jump across the map. */
export const nearestTurn = (lon: number, reference: number) => lon + 360 * Math.round((reference - lon) / 360);

export function distanceKm([lonA, latA]: LonLat, [lonB, latB]: LonLat): number {
  const chord =
    Math.sin(degreesToRadians(latB - latA) / 2) ** 2 +
    Math.cos(degreesToRadians(latA)) * Math.cos(degreesToRadians(latB)) * Math.sin(degreesToRadians(lonB - lonA) / 2) ** 2;
  return EARTH_DIAMETER_KM * Math.asin(Math.sqrt(chord));
}

/** Many lines in flat arrays, which a canvas can walk quickly. */
export interface LineSet {
  count: number;
  /** Index of the first point of every line, plus the end of the last one. */
  starts: number[];
  lon: Float32Array;
  height: Float32Array;
  /** The same points on a unit globe. */
  globe: { x: Float32Array; y: Float32Array; z: Float32Array };
  /** Where they are on screen, written by the camera. A negative depth is behind the globe. */
  screen: { x: Float32Array; y: Float32Array; depth: Float32Array };
}

export function packLines(lines: LonLat[][]): LineSet {
  const count = lines.reduce((sum, line) => sum + line.length, 0);
  const array = () => new Float32Array(count);
  const set: LineSet = {
    count,
    starts: [0],
    lon: array(),
    height: array(),
    globe: { x: array(), y: array(), z: array() },
    screen: { x: array(), y: array(), depth: array() },
  };
  let at = 0;
  for (const line of lines) {
    for (const [lon, lat] of line) {
      const [lambda, phi] = [degreesToRadians(lon), degreesToRadians(lat)];
      set.lon[at] = lon;
      set.height[at] = mercator(lat);
      set.globe.x[at] = Math.cos(phi) * Math.cos(lambda);
      set.globe.y[at] = Math.cos(phi) * Math.sin(lambda);
      set.globe.z[at] = Math.sin(phi);
      at++;
    }
    set.starts.push(at);
  }
  return set;
}
