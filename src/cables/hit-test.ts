import { clamp } from "@/lib/math";
import type { Atlas, Cable } from "./atlas";
import { nearestTurn } from "./geo";

function distanceToStretch(x: number, y: number, ax: number, ay: number, bx: number, by: number): number {
  const [dx, dy] = [bx - ax, by - ay];
  const along = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return Math.hypot(ax + dx * along - x, ay + dy * along - y);
}

/** The cable nearest to a point on the map, within a distance in map units. */
export function cableAt({ cables, sea }: Atlas, { lon, height }: { lon: number; height: number }, reach: number, isVisible: (cable: Cable) => boolean): Cable | null {
  let nearest: Cable | null = null;
  let best = reach;
  for (const cable of cables) {
    if (!isVisible(cable)) continue;
    for (const { line } of cable.segments) {
      for (let i = sea.starts[line]!; i < sea.starts[line + 1]! - 1; i++) {
        const distance = distanceToStretch(nearestTurn(lon, sea.lon[i]!), height, sea.lon[i]!, sea.height[i]!, sea.lon[i + 1]!, sea.height[i + 1]!);
        if (distance < best) {
          best = distance;
          nearest = cable;
        }
      }
    }
  }
  return nearest;
}
