export interface Point {
  x: number;
  y: number;
}

interface MeasuredPath {
  length: number;
  pointAt: (distance: number) => Point;
}

const measured = new Map<string, MeasuredPath>();

/** Measures SVG path data in the browser. Each path is measured once. */
export function measurePath(data: string): MeasuredPath {
  let path = measured.get(data);
  if (!path) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", "path");
    element.setAttribute("d", data);
    path = {
      length: element.getTotalLength(),
      // A copy, because the coordinates of an SVGPoint get lost when it is spread
      pointAt: (distance) => {
        const { x, y } = element.getPointAtLength(distance);
        return { x, y };
      },
    };
    measured.set(data, path);
  }
  return path;
}

/** The point a fraction of the way along several paths laid end to end. */
export function pointAlong(paths: string[], fraction: number): Point {
  const parts = paths.map(measurePath);
  let distance = parts.reduce((sum, part) => sum + part.length, 0) * fraction;
  for (const [index, part] of parts.entries()) {
    if (distance <= part.length || index === parts.length - 1) return part.pointAt(distance);
    distance -= part.length;
  }
  return { x: 0, y: 0 };
}
