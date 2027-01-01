<script setup lang="ts">
import type { ScreenPoint } from "@/cables/camera";
import { clamp } from "@/lib/math";

/** The map itself: one finger or the mouse drags it, two fingers or the wheel zoom it. */
const { map } = defineProps<{ map: CableMap }>();

const TAP_TOLERANCE = 4;
const canvas = useTemplateRef("canvas");
const pointers = new Map<number, ScreenPoint>();
let travelled = 0;
let pinchGap = 0;

const pointOf = (event: PointerEvent | WheelEvent): ScreenPoint => {
  const { left, top } = canvas.value!.getBoundingClientRect();
  return [event.clientX - left, event.clientY - top];
};

function onPointerDown(event: PointerEvent) {
  canvas.value!.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, pointOf(event));
  travelled = pinchGap = 0;
  map.stopFlight();
}
function onPointerMove(event: PointerEvent) {
  const point = pointOf(event);
  const last = pointers.get(event.pointerId);
  if (!last) return map.hover(point);
  pointers.set(event.pointerId, point);
  if (pointers.size === 2) return pinch();
  travelled += Math.abs(point[0] - last[0]) + Math.abs(point[1] - last[1]);
  if (travelled > TAP_TOLERANCE) map.pan(point[0] - last[0], point[1] - last[1]);
}
function pinch() {
  const [a, b] = [...pointers.values()] as [ScreenPoint, ScreenPoint];
  const gap = Math.hypot(a[0] - b[0], a[1] - b[1]);
  if (pinchGap) map.zoomAt(gap / pinchGap, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
  pinchGap = gap;
  travelled = Infinity;
}
function onPointerUp(event: PointerEvent) {
  const point = pointers.get(event.pointerId);
  pointers.delete(event.pointerId);
  pinchGap = 0;
  if (point && travelled <= TAP_TOLERANCE && event.type === "pointerup") map.tap(point);
}
const onWheel = (event: WheelEvent) => map.zoomAt(Math.exp(-clamp(event.deltaY, -120, 120) * 0.0022), pointOf(event));
function onKeyDown(event: KeyboardEvent) {
  if (map.handleKey(event.key)) event.preventDefault();
}

let observer: ResizeObserver | undefined;
onMounted(() => {
  const element = canvas.value!;
  map.attach(element);
  observer = new ResizeObserver(() => map.resize(element.clientWidth, element.clientHeight));
  observer.observe(element);
});
onBeforeUnmount(() => {
  observer?.disconnect();
  map.detach();
});
</script>

<template>
  <canvas
    ref="canvas"
    class="map-canvas"
    :class="{ 'map-canvas--tracing': map.tab === 'path', 'map-canvas--on-cable': map.tooltip }"
    tabindex="0"
    role="img"
    aria-label="World map of submarine cables. Arrow keys move it, plus and minus zoom."
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @pointerleave="map.leave"
    @wheel.prevent="onWheel"
    @keydown="onKeyDown"
  />
</template>

<style scoped>
.map-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  cursor: grab;
  outline-offset: -3px;
  touch-action: none;
}

.map-canvas--tracing {
  cursor: crosshair;
}

.map-canvas--on-cable {
  cursor: pointer;
}
</style>
