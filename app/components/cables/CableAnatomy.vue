<script setup lang="ts">
import { CABLE_LAYERS } from "@/cables/anatomy";

/** A cable with its layers peeled back, one for every step. */
const { peeled, time } = defineProps<{ peeled: number; /** Moves the light through the glass. */ time: number }>();

const CENTER = 212;
const UNPEELED = 660;
/** From the outside in: where each tube ends once it is peeled, its colours, and where its label points. */
const TUBES = [
  { end: 175, side: "#24272c", face: "#3a3f48", label: 100 },
  { end: 325, side: "#b9bfc4", face: "#e3e6ea", label: 250, isWire: true },
  { end: 450, side: "#d08345", face: "#eba974", label: 388 },
  { end: 555, side: "#e2d7a6", face: "#f6f0d4", label: 502 },
];
const GLASS = { label: 690, step: 4 };
const FIBRES = ["#4a8df0", "#f0923a", "#45b36e", "#a3714e", "#9aa4b0", "#ffffff", "#e2574c", "#565d69"];

const fibrePath = (index: number) => {
  const offset = index - (FIBRES.length - 1) / 2;
  const [near, far] = [CENTER + offset * 8, CENTER + offset * 23];
  return `M545 ${near}C635 ${near} 672 ${far} 756 ${far}`;
};
/** Every second fibre carries light the other way. */
const lightOffset = (index: number) => {
  const cycle = (time / 900 + index * 0.37) % 1;
  return -200 * (index % 2 ? 1 - cycle : cycle);
};
const labels = [...TUBES.map(({ label }, index) => ({ x: label, layer: CABLE_LAYERS[index]!, step: index })), { x: GLASS.label, layer: CABLE_LAYERS[4]!, step: GLASS.step - 1 }];
</script>

<template>
  <div class="anatomy" aria-hidden="true">
    <svg v-if="peeled >= GLASS.step" class="anatomy__glass" viewBox="0 0 784 424">
      <template v-for="(color, index) in FIBRES" :key="color">
        <path :d="fibrePath(index)" stroke="#08090a" stroke-width="9" />
        <path :d="fibrePath(index)" :stroke="color" stroke-width="6" />
        <path v-if="peeled > GLASS.step" :d="fibrePath(index)" stroke="#fff6c2" stroke-width="6" stroke-dasharray="22 400" :stroke-dashoffset="lightOffset(index)" />
      </template>
    </svg>
    <div
      v-for="(tube, index) in TUBES.toReversed()"
      :key="tube.end"
      class="tube"
      :class="{ 'tube--wire': tube.isWire }"
      :style="{ '--side': tube.side, '--face': tube.face, '--radius': `${CABLE_LAYERS[TUBES.length - 1 - index]!.radius}px`, width: `${(peeled >= TUBES.length - index ? tube.end : UNPEELED) + 40}px` }"
    />
    <template v-for="{ x, layer, step } in labels" :key="layer.name">
      <div v-if="peeled > step" class="anatomy__label" :style="{ left: `${x}px`, '--line-height': `${142 - layer.radius}px` }">{{ layer.name }}</div>
    </template>
    <div v-if="peeled === 0" class="anatomy__width mono"><span>25 mm</span></div>
  </div>
</template>

<style scoped>
.anatomy {
  position: relative;
  width: 784px;
  height: 424px;
}

.anatomy__glass {
  position: absolute;
  inset: 0;
  fill: none;
  stroke-linecap: round;
}

.tube {
  position: absolute;
  top: calc(212px - var(--radius));
  left: -40px;
  height: calc(var(--radius) * 2);
  background: linear-gradient(rgb(255 255 255 / 0.34), rgb(255 255 255 / 0.06) 30%, rgb(0 0 0 / 0.05) 52%, rgb(0 0 0 / 0.55));
  background-color: var(--side);
  transition: width 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

.tube--wire {
  background:
    linear-gradient(rgb(255 255 255 / 0.34), rgb(255 255 255 / 0.06) 30%, rgb(0 0 0 / 0.05) 52%, rgb(0 0 0 / 0.55)),
    repeating-linear-gradient(172deg, #d3d8df 0 9px, #878e9a 9px 11px);
}

/* The cut end */
.tube::after {
  content: "";
  position: absolute;
  top: 0;
  right: calc(var(--radius) * -0.26);
  width: calc(var(--radius) * 0.52);
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(120deg, var(--face), color-mix(in srgb, var(--face) 72%, #000));
}

.anatomy__label {
  position: absolute;
  top: 40px;
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
  transform: translateX(-50%);
}

.anatomy__label::after {
  content: "";
  position: absolute;
  top: 24px;
  left: 50%;
  width: 1px;
  height: var(--line-height);
  background: var(--ink-muted);
}

.anatomy__width {
  position: absolute;
  top: 100px;
  left: 716px;
  width: 14px;
  height: 224px;
  border: solid var(--ink);
  border-width: 1px 1px 1px 0;
}

.anatomy__width span {
  position: absolute;
  top: 234px;
  right: -40px;
  white-space: nowrap;
}
</style>
