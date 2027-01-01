<script setup lang="ts">
/** The small cube that travels through a scene, with its name above it. */
defineProps<{ x: number; y: number; label: string; color: string; locked?: boolean }>();
</script>

<template>
  <div class="marker" :style="{ '--tone': color, transform: `translate(${x}px, ${y}px)` }">
    <svg class="marker__cube" aria-hidden="true" width="28" height="30" viewBox="0 0 28 30">
      <path class="marker__top" d="M14 1 27 7.5 14 14 1 7.5z" />
      <path class="marker__left" d="M1 7.5 14 14v15L1 22.5z" />
      <path class="marker__right" d="M27 7.5 14 14v15l13-6.5z" />
    </svg>
    <div class="marker__label"><BaseIcon v-if="locked" name="locked" :size="15" />{{ label }}</div>
  </div>
</template>

<style scoped>
.marker {
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}

.marker__cube {
  position: absolute;
  top: -19px;
  left: -14px;
}

.marker__top {
  fill: color-mix(in srgb, var(--tone) 55%, #fff);
}

.marker__left {
  fill: var(--tone);
}

.marker__right {
  fill: color-mix(in srgb, var(--tone) 62%, #000);
}

.marker__label {
  position: absolute;
  top: -52px;
  left: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 9px;
  border-radius: var(--radius-small);
  background: var(--ink);
  color: var(--ink-inverse);
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  transform: translateX(-50%);
}
</style>
