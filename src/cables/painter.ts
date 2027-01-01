/** Draws the cable map on a canvas. */
import { clamp, easeOut } from "@/lib/math";
import type { Atlas, Cable } from "./atlas";
import type { MapCamera, Viewport } from "./camera";
import { degreesToRadians, latitude, mercator, wrapLongitude, type LineSet } from "./geo";
import { LabelPass } from "./labels";
import { COLORS, type MapPicture } from "./picture";
import type { CableRoute } from "./route";

const CUBE_FACES: [color: string, corners: number[]][] = [
  ["#ffffff", [0, -10, 11, -4.5, 0, 1, -11, -4.5]],
  ["#b3b8c0", [-11, -4.5, 0, 1, 0, 13, -11, 7.5]],
  ["#6f7681", [11, -4.5, 0, 1, 0, 13, 11, 7.5]],
];
/** Antarctica ends at the edge of the data, which is not a coast. */
const DATA_EDGE = -160;

type Sketch = (path: Path2D) => void;

export class MapPainter {
  /** Paths on the flat map never change, so the browser can keep them. */
  private readonly flatPaths = new Map<string, Path2D>();

  constructor(
    private readonly context: CanvasRenderingContext2D,
    private readonly atlas: Atlas,
    private readonly camera: MapCamera,
  ) {}

  draw(picture: MapPicture, size: { width: number; height: number; pixelRatio: number }, viewport: Viewport) {
    const { context, atlas, camera } = this;
    const { view, isFlat } = camera;
    const { trace, selected } = picture;
    if (!isFlat) camera.project([atlas.coast, atlas.borders, atlas.sea, atlas.townPoints, atlas.cityPoints, ...(trace?.route ? [trace.route.line] : [])]);

    this.resetTransform(size.pixelRatio);
    context.globalAlpha = 1;
    context.fillStyle = isFlat ? COLORS.map : COLORS.page;
    context.fillRect(0, 0, size.width, size.height);
    context.lineJoin = context.lineCap = "round";
    const turns = this.visibleTurns(size.width);

    if (!isFlat) this.drawGlobe();
    this.drawLand(turns, size.pixelRatio);
    this.stroke("coast", (path) => this.sketchCoast(path), turns, size.pixelRatio, { color: COLORS.coast, width: 0.8 });
    this.stroke("borders", (path) => this.sketchAll(path, atlas.borders), turns, size.pixelRatio, { color: COLORS.border, width: 0.8 });

    const width = clamp(1.05 + view.scale / 16, 1.1, 2.2);
    const quiet = trace?.route ? 0.3 : selected !== null ? 0.26 : 0.82;
    const strokeCable = (cable: Cable, style: StrokeStyle) => this.stroke(`cable-${cable.id}`, (path) => this.sketchCable(path, cable), turns, size.pixelRatio, style);
    for (const cable of atlas.cables) {
      if (!picture.isVisible(cable)) continue;
      const isNew = cable.year === picture.highlightedYear;
      strokeCable(cable, { color: isNew ? COLORS.ink : COLORS.sea, width: isNew ? width + 0.8 : width, alpha: quiet, dash: cable.isPlanned ? [5, 5] : undefined });
    }
    if (selected !== null) {
      const cable = atlas.cables[selected]!;
      strokeCable(cable, { color: COLORS.page, width: width + 5, alpha: 0.8 });
      strokeCable(cable, { color: COLORS.sea, width: width + 1.8, dash: cable.isPlanned ? [7, 6] : undefined });
    }
    if (picture.hovered !== null && picture.hovered !== selected) strokeCable(atlas.cables[picture.hovered]!, { color: COLORS.seaHover, width: width + 1 });
    if (trace?.route) this.drawRoute(trace.route, turns, size.pixelRatio);

    this.resetTransform(size.pixelRatio);
    context.setLineDash([]);
    context.globalAlpha = 1;
    for (const turn of turns) new LabelPass(context, atlas, camera, picture, size, viewport, turn).draw();
    if (trace?.route) for (const turn of turns) this.drawPacket(trace.route, trace.packet, turn);
  }

  private resetTransform(pixelRatio: number) {
    this.context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  /** The flat map repeats to the left and right. */
  private visibleTurns(width: number): number[] {
    const { view, middle, isFlat } = this.camera;
    if (!isFlat) return [0];
    return [-720, -360, 0, 360, 720].filter((turn) => middle.x + (turn + 200 - view.lon) * view.scale > 0 && middle.x + (turn - 200 - view.lon) * view.scale < width);
  }

  /** Runs once for every copy of the flat map, in map units. */
  private eachTurn(turns: number[], pixelRatio: number, paint: () => void) {
    const { view, middle, isFlat } = this.camera;
    for (const turn of turns) {
      if (isFlat) this.context.setTransform(view.scale * pixelRatio, 0, 0, -view.scale * pixelRatio, (middle.x + (turn - view.lon) * view.scale) * pixelRatio, (middle.y + view.height * view.scale) * pixelRatio);
      paint();
    }
  }

  private pathFor(key: string | null, sketch: Sketch): Path2D {
    const kept = this.camera.isFlat && key ? this.flatPaths.get(key) : undefined;
    if (kept) return kept;
    const path = new Path2D();
    sketch(path);
    if (this.camera.isFlat && key) this.flatPaths.set(key, path);
    return path;
  }

  private stroke(key: string | null, sketch: Sketch, turns: number[], pixelRatio: number, { color, width, alpha = 1, dash }: StrokeStyle) {
    const { context, camera } = this;
    const path = this.pathFor(key, sketch);
    const pixel = camera.isFlat ? 1 / camera.view.scale : 1;
    context.strokeStyle = color;
    context.lineWidth = width * pixel;
    context.globalAlpha = alpha;
    context.setLineDash(dash?.map((length) => length * pixel) ?? []);
    this.eachTurn(turns, pixelRatio, () => context.stroke(path));
  }

  /** A line through points of a set: in map units when flat, in pixels on the globe. */
  private sketchLine(path: Path2D, { lon, height, screen }: LineSet, from: number, to: number) {
    const { view, isFlat } = this.camera;
    if (isFlat) {
      for (let i = from; i < to; i++) {
        if (i === from) path.moveTo(lon[i]!, height[i]!);
        else path.lineTo(lon[i]!, height[i]!);
      }
      return;
    }
    const longestStep = 180 * view.scale * (1 - view.globe);
    let isPenDown = false;
    for (let i = from; i < to; i++) {
      const isInFront = screen.depth[i]! > 0 || view.globe < 0.5;
      const jumps = longestStep > 0 && i > from && Math.abs(screen.x[i]! - screen.x[i - 1]!) > longestStep;
      if (isInFront && isPenDown && !jumps) path.lineTo(screen.x[i]!, screen.y[i]!);
      else if (isInFront) path.moveTo(screen.x[i]!, screen.y[i]!);
      isPenDown = isInFront;
    }
  }

  private sketchAll(path: Path2D, lines: LineSet, close = false) {
    for (let line = 0; line < lines.starts.length - 1; line++) {
      this.sketchLine(path, lines, lines.starts[line]!, lines.starts[line + 1]!);
      if (close) path.closePath();
    }
  }

  private sketchCoast(path: Path2D) {
    const { coast } = this.atlas;
    if (!this.camera.isFlat) return this.sketchAll(path, coast);
    for (let line = 0; line < coast.starts.length - 1; line++) {
      for (let i = coast.starts[line]!; i < coast.starts[line + 1]!; i++) {
        const isFirst = i === coast.starts[line];
        const isDataEdge = !isFirst && coast.height[i]! < DATA_EDGE && coast.height[i - 1]! < DATA_EDGE;
        if (isFirst || isDataEdge) path.moveTo(coast.lon[i]!, coast.height[i]!);
        else path.lineTo(coast.lon[i]!, coast.height[i]!);
      }
    }
  }

  private sketchCable(path: Path2D, { segments }: Cable) {
    const { sea } = this.atlas;
    for (const { line } of segments) this.sketchLine(path, sea, sea.starts[line]!, sea.starts[line + 1]!);
  }

  private drawGlobe() {
    const { context, camera } = this;
    context.globalAlpha = camera.view.globe;
    context.fillStyle = COLORS.globe;
    context.beginPath();
    context.arc(camera.middle.x, camera.middle.y, camera.view.scale / degreesToRadians(1), 0, 7);
    context.fill();
    context.strokeStyle = COLORS.rim;
    context.lineWidth = 1;
    context.stroke();
  }

  private drawLand(turns: number[], pixelRatio: number) {
    const { context, camera, atlas } = this;
    const { globe } = camera.view;
    context.fillStyle = COLORS.land;
    context.globalAlpha = 1;
    if (camera.isFlat) {
      const land = this.pathFor("land", (path) => this.sketchAll(path, atlas.coast, true));
      this.eachTurn(turns, pixelRatio, () => context.fill(land, "evenodd"));
    } else if (globe === 1) this.fillLandOnGlobe();
  }

  /** Points behind the rim are pushed onto it, so that the shape stays closed. */
  private fillLandOnGlobe() {
    const { context, camera } = this;
    const { lon, height, screen, starts } = this.atlas.coast;
    const { x: centerX, y: centerY } = camera.middle;
    const radius = camera.view.scale / degreesToRadians(1);
    const farSide = { lon: wrapLongitude(camera.view.lon + 180), height: mercator(-latitude(camera.view.height)) };
    context.beginPath();
    for (let line = 0; line < starts.length - 1; line++) {
      const [first, end] = [starts[line]!, starts[line + 1]!];
      let isInFront = false;
      let holdsFarSide = false;
      for (let i = first, before = end - 1; i < end; before = i++) {
        if (screen.depth[i]! > 0) isInFront = true;
        if (height[i]! > farSide.height === height[before]! > farSide.height) continue;
        const crossing = ((lon[before]! - lon[i]!) * (farSide.height - height[i]!)) / (height[before]! - height[i]!) + lon[i]!;
        for (const turn of [-360, 0, 360]) if (farSide.lon + turn < crossing) holdsFarSide = !holdsFarSide;
      }
      if (!isInFront && !holdsFarSide) continue;
      for (let i = first; i < end; i++) {
        let [x, y] = [screen.x[i]!, screen.y[i]!];
        if (screen.depth[i]! < 0) {
          const stretch = radius / (Math.hypot(x - centerX, y - centerY) || 1);
          x = centerX + (x - centerX) * stretch;
          y = centerY + (y - centerY) * stretch;
        }
        if (i === first) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.closePath();
      if (holdsFarSide) {
        context.moveTo(centerX + radius, centerY);
        context.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        context.closePath();
      }
    }
    context.fill("evenodd");
  }

  private drawRoute({ line, isSea }: CableRoute, turns: number[], pixelRatio: number) {
    const sketchKind = (sea: boolean): Sketch => (path) => {
      for (let i = 1; i < line.count; i++) if (isSea[i] === sea) this.sketchLine(path, line, i - 1, i + 1);
    };
    this.stroke(null, (path) => this.sketchLine(path, line, 0, line.count), turns, pixelRatio, { color: COLORS.page, width: 8, alpha: 0.85 });
    this.stroke(null, sketchKind(false), turns, pixelRatio, { color: COLORS.overland, width: 3.2 });
    this.stroke(null, sketchKind(true), turns, pixelRatio, { color: COLORS.sea, width: 3.2 });
  }

  private drawPacket({ line, travelled }: CableRoute, progress: number, turn: number) {
    const { context, camera } = this;
    const distance = easeOut(progress) * travelled.at(-1)!;
    const next = Math.max(1, travelled.findIndex((km) => km >= distance));
    const share = (distance - travelled[next - 1]!) / (travelled[next]! - travelled[next - 1]! || 1);
    const from = camera.place(line, next - 1, turn);
    const to = camera.place(line, next, turn);
    if (!from || !to) return;
    const x = from[0] + (to[0] - from[0]) * share;
    const y = from[1] + (to[1] - from[1]) * share - 6;
    for (const [color, corners] of CUBE_FACES) {
      context.beginPath();
      for (let i = 0; i < corners.length; i += 2) context.lineTo(x + corners[i]!, y + corners[i + 1]!);
      context.closePath();
      context.fillStyle = color;
      context.fill();
    }
  }
}

interface StrokeStyle {
  color: string;
  width: number;
  alpha?: number;
  dash?: number[];
}
