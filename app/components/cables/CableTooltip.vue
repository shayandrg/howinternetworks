<script setup lang="ts">
import { rounded } from "@/lib/format";

const { map } = defineProps<{ map: CableMap }>();

const details = computed(() => {
  const cable = map.tooltip?.cable;
  if (!cable) return "";
  return `${rounded(cable.km)} km${cable.isPlanned ? ", planned" : cable.year ? `, since ${cable.year}` : ""}`;
});
</script>

<template>
  <div v-if="map.tooltip" class="tooltip" :class="{ 'tooltip--left': map.tooltip.isNearRightEdge }" :style="{ left: `${map.tooltip.x}px`, top: `${map.tooltip.y + 14}px` }">
    <p class="tooltip__name">{{ map.tooltip.cable.name }}</p>
    <p class="tooltip__details">{{ details }}</p>
  </div>
</template>

<style scoped>
.tooltip {
  position: absolute;
  padding: 8px 12px;
  border-radius: var(--radius);
  background: var(--ink);
  color: var(--ink-inverse);
  pointer-events: none;
  transform: translateX(14px);
  white-space: nowrap;
}

.tooltip--left {
  transform: translateX(calc(-100% - 14px));
}

.tooltip__name {
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.tooltip__details {
  color: var(--line-strong);
  font-size: 12px;
  line-height: 16px;
}
</style>
