<script setup lang="ts">
defineProps<{ map: CableMap }>();
</script>

<template>
  <BaseField label="Find a cable, country or town" placeholder="Cable, country or town" :model-value="map.query" @update:model-value="map.setQuery" />
  <div class="cables scroll">
    <button v-for="cable in map.cableRows" :key="cable.id" type="button" class="list-row" :aria-pressed="map.selected === cable" @click="map.selectCable(cable.id)">
      <span class="cables__line" :class="{ 'cables__line--planned': cable.isPlanned }" aria-hidden="true" /><span class="cables__name ellipsis">{{ cable.name }}</span><span class="cables__year mono">{{ cable.isPlanned ? "Planned" : cable.year }}</span>
    </button>
    <p v-if="!map.cableRows.length" class="cables__empty">Nothing matches. Try a country or a town.</p>
  </div>
</template>

<style scoped>
.cables {
  flex: 1;
  min-height: 0;
  margin: 0 -8px 0 -6px;
}

.cables .list-row {
  padding-left: 6px;
}

.cables__line {
  flex: none;
  width: 14px;
  border-top: 3px solid var(--tone-routing);
}

.cables__line--planned {
  border-top-style: dashed;
}

.cables__name {
  flex: 1;
  font-weight: 500;
}

.cables__year {
  flex: none;
  color: var(--ink-muted);
  font-size: 12px;
}

[aria-pressed="true"] .cables__year {
  color: var(--ink);
}

.cables__empty {
  margin: 12px 6px;
  color: var(--ink-soft);
  font-size: 14px;
}
</style>
