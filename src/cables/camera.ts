import { clamp, easeOut } from "@/lib/math";
import { degreesToRadians, latitude, mercator, wrapLongitude, type LineSet, type LonLat } from "./geo";

/** Places to look at. Without a scale, the whole world fits. */
export const REGIONS = {
  world: { name: "World", center: [12, 20], scale: null },
  atlantic: { name: "Atlantic", center: [-38, 32], scale: 7 },
  americas: { name: "Americas", center: [-78, 4], scale: 5.2 },
  europe: { name: "Europe", center: [12, 50], scale: 17 },
  africa: { name: "Africa", center: [18, 2], scale: 7.6 },
  gulf: { name: "Middle East", center: [52, 24], scale: 17 },
  asia: { name: "Asia", center: [112, 20], scale: 9 },
  pacific: { name: "Pacific", center: [-172, 6], scale: 6 },
} as const satisfies Record<string, { name: string; center: LonLat; scale: number | null }>;

export type RegionId = keyof typeof REGIONS;
export type ScreenPoint = [x: number, y: number];

/** The part of the map that panels leave free, in pixels. */
export interface Viewport {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

interface View {
  lon: number;
  /** In Mercator units. */
  height: number;
  /** Pixels per degree of longitude. */
  scale: number;
  /** 0 is flat and 1 is round. In between, the map folds. */
  globe: number;
}

interface Flight {
  from: View;
  to: Partial<View>;
  start: number;
}

const FLIGHT_TIME = 620;
const MAX_SCALE = 90;
const LOWEST = -88;
const HIGHEST = 128;
const PIXELS_PER_DEGREE_OF_RADIUS = degreesToRadians(1);

interface CameraOptions {
  isPhone: boolean;
  viewport: () => Viewport;
  reducedMotion: () => boolean;
}

/** Turns degrees into pixels and back, on a flat map or a globe. */
export class MapCamera {
  view: View = { lon: 12, height: 20, scale: 3, globe: 0 };
  private flight: Flight | null = null;

  constructor(private readonly options: CameraOptions) {}

  get isFlat() {
    return this.view.globe === 0;
  }

  get middle() {
    const { left, right, top, bottom } = this.options.viewport();
    return { x: (left + right) / 2, y: (top + bottom) / 2, width: right - left, height: bottom - top };
  }

  /** Scale at which the whole globe fits. */
  private get globeScale() {
    const { width, height } = this.middle;
    return Math.min(width, height) * 0.47 * PIXELS_PER_DEGREE_OF_RADIUS;
  }

  /** True when the view changed and another frame is needed. */
  tick(now: number): boolean {
    if (!this.flight) return false;
    const { from, to, start } = this.flight;
    const progress = clamp((now - start) / FLIGHT_TIME, 0, 1);
    const eased = easeOut(progress);
    for (const key of Object.keys(to) as (keyof View)[]) {
      const [a, b] = [from[key], to[key]!];
      this.view[key] = key === "scale" ? Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * eased) : a + (b - a) * eased;
    }
    if (progress === 1) {
      this.flight = null;
      this.view.lon = wrapLongitude(this.view.lon);
    }
    return progress < 1;
  }

  stop() {
    this.flight = null;
  }

  moveTo(target: Partial<View>, instantly = false) {
    const to = { ...target };
    if (to.lon !== undefined) to.lon = this.view.lon + wrapLongitude(to.lon - this.view.lon);
    // A flight that is folding the map goes on folding it
    if (to.globe === undefined && this.flight?.to.globe !== undefined) to.globe = this.flight.to.globe;
    if (instantly || this.options.reducedMotion()) {
      Object.assign(this.view, to);
      this.flight = null;
      return;
    }
    this.flight = { from: { ...this.view }, to, start: performance.now() };
  }

  showRegion(id: RegionId, { asGlobe, instantly = false }: { asGlobe: boolean; instantly?: boolean }) {
    const { width, height } = this.middle;
    const { center, scale } = REGIONS[id];
    const [lon, lat] = center;
    if (asGlobe) {
      this.moveTo({ lon, height: mercator(id === "world" ? 22 : lat), scale: scale ? Math.max(this.globeScale, scale * 0.9) : this.globeScale, globe: 1 }, instantly);
      return;
    }
    const { isPhone } = this.options;
    if (scale) this.moveTo({ lon, height: mercator(lat), scale: scale * (isPhone ? 0.5 : Math.min(1.15, width / 1060)), globe: 0 }, instantly);
    else this.moveTo({ lon: isPhone ? -10 : lon, height: 24, scale: isPhone ? height / 190 : Math.min(width / 352, height / 176), globe: 0 }, instantly);
  }

  /** Shows all of these points. */
  fit(points: LonLat[], { asGlobe, instantly = false }: { asGlobe: boolean; instantly?: boolean }) {
    const { width, height } = this.middle;
    const lons = points.map(([lon]) => lon);
    const heights = points.map(([, lat]) => mercator(lat));
    const [west, east, south, north] = [Math.min(...lons), Math.max(...lons), Math.min(...heights), Math.max(...heights)];
    const wanted = Math.min((width - 90) / Math.max(1, east - west), (height - 70) / Math.max(1, north - south));
    const scale = clamp(wanted, this.options.isPhone ? 1 : 2.2, 26);
    this.moveTo({ lon: (west + east) / 2, height: (south + north) / 2, scale: asGlobe ? clamp(scale, this.globeScale, 26) : scale, globe: asGlobe ? 1 : 0 }, instantly);
  }

  pan(dx: number, dy: number) {
    const { view } = this;
    const narrowing = this.isFlat ? 1 : Math.max(0.3, Math.cos(degreesToRadians(latitude(view.height))));
    view.lon = wrapLongitude(view.lon - dx / view.scale / narrowing);
    view.height = clamp(view.height + dy / view.scale, LOWEST, HIGHEST);
  }

  /** Zooms in or out while the point under the pointer stays in place. */
  zoomAt(factor: number, [x, y]: ScreenPoint) {
    const { view, middle } = this;
    const smallest = this.isFlat ? Math.min(middle.width / 380, 2.4) : Math.min(middle.width, middle.height) * 0.3 * PIXELS_PER_DEGREE_OF_RADIUS;
    const scale = clamp(view.scale * factor, smallest, MAX_SCALE);
    if (this.isFlat) {
      const ratio = 1 / view.scale - 1 / scale;
      view.lon = wrapLongitude(view.lon + (x - middle.x) * ratio);
      view.height = clamp(view.height - (y - middle.y) * ratio, LOWEST, HIGHEST);
    }
    view.scale = scale;
  }

  zoomBy(factor: number) {
    this.moveTo({ scale: clamp(this.view.scale * factor, 1, MAX_SCALE) });
  }

  /** Longitude and Mercator height under a point, or null beside the globe. */
  unproject([x, y]: ScreenPoint): { lon: number; height: number } | null {
    const { view, middle } = this;
    if (this.isFlat) return { lon: wrapLongitude(view.lon + (x - middle.x) / view.scale), height: view.height - (y - middle.y) / view.scale };
    const radius = view.scale / PIXELS_PER_DEGREE_OF_RADIUS;
    const [right, up] = [(x - middle.x) / radius, (middle.y - y) / radius];
    const beside = right * right + up * up;
    if (beside > 1) return null;
    const toward = Math.sqrt(1 - beside);
    const tilt = degreesToRadians(latitude(view.height));
    const sine = toward * Math.sin(tilt) + up * Math.cos(tilt);
    const forward = toward * Math.cos(tilt) - up * Math.sin(tilt);
    return { lon: wrapLongitude(view.lon + Math.atan2(right, forward) / PIXELS_PER_DEGREE_OF_RADIUS), height: mercator(Math.asin(clamp(sine, -1, 1)) / PIXELS_PER_DEGREE_OF_RADIUS) };
  }

  /** Writes the screen position of every point, for the globe and for the folding map. */
  project(sets: LineSet[]) {
    const { view, middle } = this;
    const radius = view.scale / PIXELS_PER_DEGREE_OF_RADIUS;
    const turn = degreesToRadians(view.lon);
    const tilt = degreesToRadians(latitude(view.height));
    const [cosTurn, sinTurn, cosTilt, sinTilt] = [Math.cos(turn), Math.sin(turn), Math.cos(tilt), Math.sin(tilt)];
    for (const { count, lon, height, globe, screen } of sets) {
      for (let i = 0; i < count; i++) {
        const toward = globe.x[i]! * cosTurn + globe.y[i]! * sinTurn;
        let x = middle.x + radius * (globe.y[i]! * cosTurn - globe.x[i]! * sinTurn);
        let y = middle.y - radius * (cosTilt * globe.z[i]! - sinTilt * toward);
        if (view.globe < 1) {
          x = x * view.globe + (middle.x + wrapLongitude(lon[i]! - view.lon) * view.scale) * (1 - view.globe);
          y = y * view.globe + (middle.y - (height[i]! - view.height) * view.scale) * (1 - view.globe);
        }
        screen.x[i] = x;
        screen.y[i] = y;
        screen.depth[i] = sinTilt * globe.z[i]! + cosTilt * toward;
      }
    }
  }

  /** Where one point of a set is on screen. `turn` picks a copy of the flat map, which repeats. */
  place({ lon, height, screen }: LineSet, index: number, turn = 0): ScreenPoint | null {
    const { view, middle } = this;
    if (this.isFlat) return [middle.x + (lon[index]! + turn - view.lon) * view.scale, middle.y - (height[index]! - view.height) * view.scale];
    return screen.depth[index]! > 0.02 || view.globe < 0.5 ? [screen.x[index]!, screen.y[index]!] : null;
  }
}
