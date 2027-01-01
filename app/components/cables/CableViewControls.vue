<script setup lang="ts">
import { REGIONS, type RegionId } from "@/cables/camera";

/** Where to look, and whether the earth is flat. */
const { map } = defineProps<{ map: CableMap }>();

const regions = (Object.keys(REGIONS) as RegionId[]).map((value) => ({ value, label: REGIONS[value].name }));
const SHAPES = [
  { value: "flat", label: "Flat" },
  { value: "globe", label: "Globe" },
] as const;
</script>

<template>
  <div class="controls">
    <div class="controls__regions scroll-row"><BaseSegments floating label="Region" :options="regions" :model-value="map.region" @update:model-value="map.showRegion($event!)" /></div>
    <BaseSegments v-if="!map.selected" class="controls__shape" floating label="Shape" :options="SHAPES" :model-value="map.isGlobe ? 'globe' : 'flat'" @update:model-value="map.setGlobe($event === 'globe')" />
  </div>
</template>

<style scoped>
.controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  pointer-events: none;
}

.controls > * {
  pointer-events: auto;
}

.controls__regions {
  max-width: 100%;
}

.controls__shape {
  margin-left: auto;
}
</style>
