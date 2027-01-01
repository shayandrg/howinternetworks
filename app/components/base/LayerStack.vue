<script setup lang="ts">
/** Layers drawn as slabs on top of each other, the first one at the bottom. */
export interface StackLayer {
  name: string;
  summary: string;
  color: string;
  /** Slabs that were passed or still have to come stand back. */
  state?: "passed" | "ahead";
}

const { layers, rowHeight = 50, reserve = 0 } = defineProps<{
  layers: StackLayer[];
  selected: number;
  rowHeight?: number;
  /** Room for at least this many layers, so that the page does not jump. */
  reserve?: number;
}>();
defineEmits<{ select: [index: number] }>();

const rows = computed(() => Math.max(reserve, layers.length));
const top = (index: number) => (rows.value - 1 - index - (rows.value - layers.length) / 2) * rowHeight;
</script>

<template>
  <div class="stack" :style="{ height: `${(rows - 1) * rowHeight + 82}px` }">
    <button
      v-for="(layer, index) in layers"
      :key="index"
      type="button"
      class="slab"
      :class="[{ 'slab--selected': index === selected }, layer.state && `slab--${layer.state}`]"
      :style="{ '--tone': layer.color, top: `${top(index)}px`, height: `${rowHeight}px`, zIndex: index + 1 }"
      :aria-pressed="index === selected"
      @click="$emit('select', index)"
    >
      <svg class="slab__art" aria-hidden="true" width="132" height="82" viewBox="0 0 132 82">
        <path class="slab__top" d="M66 1 131 33.5 66 66 1 33.5z" />
        <path class="slab__left" d="M1 33.5 66 66v15L1 48.5z" />
        <path class="slab__right" d="M131 33.5 66 66v15l65-32.5z" />
      </svg>
      <span class="slab__name">{{ layer.name }}</span>
      <span class="slab__summary mono ellipsis">{{ layer.summary }}</span>
    </button>
  </div>
</template>

<style scoped>
.stack {
  position: relative;
}

.slab {
  --light: 90%;
  --middle: 55%;
  --dark: 36%;

  position: absolute;
  left: 0;
  width: 100%;
  padding: 2px 0 0 142px;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.slab--passed {
  --light: 80%;
  --middle: 50%;
  --dark: 34%;
}

.slab--ahead {
  --light: 45%;
  --middle: 28%;
  --dark: 20%;
}

.slab--selected {
  --middle: 85%;
  --dark: 60%;

  transform: translateX(10px);
}

.slab__art {
  position: absolute;
  top: -14px;
  left: 0;
  pointer-events: none;
}

.slab__top {
  fill: color-mix(in srgb, var(--tone) var(--light), #000);
}

.slab--selected .slab__top {
  fill: color-mix(in srgb, var(--tone) 75%, #fff);
}

.slab__left {
  fill: color-mix(in srgb, var(--tone) var(--middle), #000);
}

.slab__right {
  fill: color-mix(in srgb, var(--tone) var(--dark), #000);
}

.slab__name {
  display: block;
  color: var(--ink-soft);
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
}

.slab--selected .slab__name {
  color: var(--ink);
}

.slab--ahead .slab__name {
  color: var(--ink-muted);
}

.slab__summary {
  display: block;
  color: var(--ink-muted);
  font-size: 12px;
  line-height: 16px;
}
</style>
