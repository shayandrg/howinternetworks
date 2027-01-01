import type { Atlas, Cable } from "./atlas";
import type { MapCamera, ScreenPoint, Viewport } from "./camera";
import { COLORS, type MapPicture } from "./picture";
import type { CableRoute, CutId } from "./route";

const FONT = '"Instrument Sans", system-ui, sans-serif';

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Dots and names for one copy of the map. Names never cover each other, and the first ones win. */
export class LabelPass {
  private readonly taken: Box[] = [];

  constructor(
    private readonly context: CanvasRenderingContext2D,
    private readonly atlas: Atlas,
    private readonly camera: MapCamera,
    private readonly picture: MapPicture,
    private readonly size: { width: number; height: number },
    private readonly viewport: Viewport,
    private readonly turn: number,
  ) {}

  draw() {
    const { atlas, picture } = this;
    const route = picture.trace?.route;
    const cable = picture.selected === null ? null : atlas.cables[picture.selected]!;
    if (picture.trace && route) {
      this.drawEnds(picture.trace.from, picture.trace.to);
      this.drawCuts(picture.trace.cuts);
      this.drawRouteLandings(route);
    }
    if (cable) this.drawLandings(cable);
    if (!cable && !route && picture.showTowns && this.camera.view.scale > 11) this.drawTowns();
    this.drawCities(cable);
  }

  private drawEnds(...names: string[]) {
    for (const name of names) {
      const city = this.atlas.cities.findIndex((candidate) => candidate.name === name);
      const point = this.camera.place(this.atlas.cityPoints, city, this.turn);
      if (!point) continue;
      this.reserve(point, 7);
      this.dot(point, 5, COLORS.ink);
      this.label(point, name, 5, true);
    }
  }

  private drawCuts(cuts: readonly CutId[]) {
    const { context, atlas } = this;
    for (const cut of cuts) {
      const [cableId, segment] = cut.split(":").map(Number) as [number, number];
      const cable = atlas.cables[cableId]!;
      const { line } = cable.segments[segment]!;
      const point = this.camera.place(atlas.sea, (atlas.sea.starts[line]! + atlas.sea.starts[line + 1]!) >> 1, this.turn);
      if (!point) continue;
      const [x, y] = point;
      this.reserve(point, 9);
      this.dot(point, 8, COLORS.cut);
      context.strokeStyle = COLORS.page;
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(x - 3.5, y - 3.5);
      context.lineTo(x + 3.5, y + 3.5);
      context.moveTo(x + 3.5, y - 3.5);
      context.lineTo(x - 3.5, y + 3.5);
      context.stroke();
      this.label(point, `${cable.name} cut`, 9, true);
    }
  }

  private drawRouteLandings({ legs }: CableRoute) {
    for (const name of legs.flatMap((leg) => (leg.cable === null ? [] : [leg.from, leg.to]))) {
      const town = this.atlas.towns.findIndex((candidate) => candidate.name === name);
      const point = town < 0 ? null : this.camera.place(this.atlas.townPoints, town, this.turn);
      if (!point) continue;
      this.dot(point, 3, COLORS.ink);
      this.label(point, name, 3);
    }
  }

  private drawLandings({ landings }: Cable) {
    const places = landings.flatMap((town) => {
      const point = this.camera.place(this.atlas.townPoints, town, this.turn);
      return point ? [{ point, name: this.atlas.towns[town]!.name }] : [];
    });
    for (const { point } of places) {
      this.dot(point, 3.5, COLORS.ink);
      this.reserve(point, 5);
    }
    for (const { point, name } of places) this.label(point, name, 3.5, true);
  }

  private drawTowns() {
    for (const { id } of this.atlas.towns) {
      const point = this.camera.place(this.atlas.townPoints, id, this.turn);
      if (point && this.isOnCanvas(point)) this.dot(point, 2, COLORS.sea);
    }
  }

  private drawCities(cable: Cable | null) {
    const named = new Set(cable?.landings.map((town) => this.atlas.towns[town]!.name));
    for (const { id, name } of this.atlas.citiesByImportance.slice(0, this.cityLimit())) {
      if (named.has(name)) continue;
      const point = this.camera.place(this.atlas.cityPoints, id, this.turn);
      if (!point || !this.isOnCanvas(point) || !this.label(point, name, 1.5)) continue;
      this.context.beginPath();
      this.context.arc(...point, 1.8, 0, 7);
      this.context.fillStyle = COLORS.ink;
      this.context.fill();
    }
  }

  /** The closer you look, the more cities have room. */
  private cityLimit(): number {
    const { scale } = this.camera.view;
    if (this.picture.selected !== null || this.picture.trace?.route) return scale < 6 ? 0 : 14;
    if (this.picture.isPhone) return scale < 3 ? 9 : 30;
    return scale < 4 ? 22 : scale < 8 ? 60 : 200;
  }

  private isOnCanvas([x, y]: ScreenPoint) {
    return x > 0 && x < this.size.width && y > 0 && y < this.size.height;
  }

  private reserve([x, y]: ScreenPoint, radius: number) {
    this.taken.push({ x: x - radius, y: y - radius, width: 2 * radius, height: 2 * radius });
  }

  private dot([x, y]: ScreenPoint, radius: number, color: string) {
    const { context } = this;
    for (const [size, fill] of [[radius + 1.5, COLORS.page], [radius, color]] as const) {
      context.beginPath();
      context.arc(x, y, size, 0, 7);
      context.fillStyle = fill;
      context.fill();
    }
  }

  /** Writes a name beside its dot: right, left, below or above, wherever there is room. */
  private label([x, y]: ScreenPoint, text: string, dotRadius: number, isStrong = false): boolean {
    const { context, viewport, taken } = this;
    if (x < viewport.left || x > viewport.right || y < viewport.top || y > viewport.bottom) return false;
    context.font = `${isStrong ? "600 13px" : "500 12px"} ${FONT}`;
    const textWidth = context.measureText(text).width;
    const centered = -textWidth / 2 - dotRadius - 6;
    const box = [[0, 0], [-textWidth - 2 * dotRadius - 12, 0], [centered, 15], [centered, -15]]
      .map(([dx, dy]): Box => ({ x: x + dotRadius + 5 + dx!, y: y - 8 + dy!, width: textWidth + 4, height: 16 }))
      .find((candidate) => !taken.some((other) => candidate.x < other.x + other.width && other.x < candidate.x + candidate.width && candidate.y < other.y + other.height && other.y < candidate.y + candidate.height));
    if (!box) return false;
    taken.push(box);
    context.lineWidth = 3.5;
    context.strokeStyle = "rgba(11, 12, 14, .85)";
    context.strokeText(text, box.x, box.y + 12);
    context.fillStyle = isStrong ? COLORS.ink : COLORS.inkSoft;
    context.fillText(text, box.x, box.y + 12);
    return true;
  }
}
