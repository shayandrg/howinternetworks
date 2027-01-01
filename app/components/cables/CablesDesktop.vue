<script setup lang="ts">
defineProps<{ map: CableMap }>();

const TABS = [
  { value: "cables", label: "Cables" },
  { value: "path", label: "Trace a path" },
] as const;
const openTab = (tab: string | null) => navigateTo(tab === "path" ? "/cables/path/" : "/cables/");
</script>

<template>
  <AppFrame active="cables" @go="navigateTo('/')">
    <main class="map">
      <CableCanvas :map="map" />
      <CableTooltip :map="map" />
      <section class="map__panel map__side" aria-label="Cables and paths">
        <h1 class="visually-hidden">World cable map</h1>
        <BaseSegments class="map__tabs" label="Cables or paths" :options="TABS" :model-value="map.tab === 'path' ? 'path' : 'cables'" @update:model-value="openTab" />
        <template v-if="map.tab === 'path'">
          <CablePath :map="map" />
          <p v-if="!map.picking" class="note">Sea routes with estimated local connections.</p>
        </template>
        <template v-else>
          <CableLayers class="map__layers" :map="map" />
          <CableSearch :map="map" />
        </template>
      </section>
      <CableViewControls class="map__controls" :map="map" />
      <CableDetails v-if="map.selected" class="map__panel map__details" :map="map" />
      <div v-else class="map__panel map__zoom" :class="{ 'map__zoom--low': map.tab === 'path' }">
        <button type="button" class="button button--icon map__zoom-button" aria-label="Zoom in" @click="map.zoomIn"><BaseIcon name="plus" /></button>
        <button type="button" class="button button--icon map__zoom-button" aria-label="Zoom out" @click="map.zoomOut"><BaseIcon name="minus" /></button>
      </div>
      <section class="map__panel map__years" aria-label="Years and sources">
        <CableYears v-if="map.tab !== 'path'" class="map__chart" :map="map" />
        <CableSources />
      </section>
    </main>
  </AppFrame>
</template>

<style scoped>
.map {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-panel);
  background: var(--map);
}

.map__panel {
  position: absolute;
  border: 1px solid var(--line);
  border-radius: var(--radius-panel);
  background: var(--panel);
}

.map__side {
  top: 8px;
  bottom: 8px;
  left: 8px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 280px;
  padding: 12px;
}

.map__tabs :deep(.segment) {
  flex: 1;
}

.map__layers {
  margin: 0 -6px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}

.map__controls {
  position: absolute;
  top: 8px;
  right: 8px;
  left: 296px;
}

.map__details {
  top: 8px;
  right: 8px;
  bottom: 116px;
  width: 304px;
}

.map__zoom {
  right: 8px;
  bottom: 116px;
  overflow: hidden;
  border-radius: 10px;
}

.map__zoom--low {
  bottom: 52px;
}

.map__zoom-button {
  background: var(--panel);
}

.map__zoom-button + .map__zoom-button {
  border-top: 1px solid var(--line);
  border-radius: 0;
}

.map__years {
  right: 8px;
  bottom: 8px;
  left: 296px;
  padding: 10px 16px 8px;
}

.map__chart {
  margin-bottom: 4px;
}
</style>
