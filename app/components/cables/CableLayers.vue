<script setup lang="ts">
defineProps<{ map: CableMap }>();
</script>

<template>
  <div>
    <button type="button" class="layer list-row" role="switch" :aria-checked="map.showSea" @click="map.setShowSea(!map.showSea)">
      <span class="layer__line" aria-hidden="true" /><span class="layer__name">Sea cables</span><span class="layer__total mono">{{ map.totals.sea }}</span><BaseToggle :on="map.showSea" />
    </button>
    <button type="button" class="layer list-row" role="switch" :aria-checked="map.showPlanned" @click="map.setShowPlanned(!map.showPlanned)">
      <span class="layer__line layer__line--planned" aria-hidden="true" /><span class="layer__name">Planned</span><span class="layer__total mono">{{ map.totals.planned }}</span><BaseToggle :on="map.showPlanned" />
    </button>
  </div>
</template>

<style scoped>
.layer {
  padding: 0 6px;
}

.layer__line {
  flex: none;
  width: 20px;
  border-top: 3px solid var(--tone-routing);
}

.layer__line--planned {
  border-top: 2px dashed var(--ink-soft);
}

.layer__name {
  flex: 1;
  font-weight: 500;
}

.layer__total {
  color: var(--ink-muted);
  font-size: 12px;
}
</style>
