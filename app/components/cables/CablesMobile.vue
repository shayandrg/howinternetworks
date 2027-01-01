<script setup lang="ts">
import type { CableTab } from "~/composables/useCableMap";

const { map } = defineProps<{ map: CableMap }>();

const TABS = [
  { value: "map", label: "Map", icon: "cables" },
  { value: "path", label: "Path", icon: "journeys" },
  { value: "cables", label: "Cables", icon: "search" },
] as const;

function openTab(tab: CableTab) {
  if (tab === "path") return navigateTo("/cables/path/");
  map.setPhoneTab(tab);
  return navigateTo("/cables/");
}
</script>

<template>
  <div class="map">
    <AppMobileHeader title="World cables" />
    <main class="map__main">
      <CableCanvas :map="map" />
      <CableDetails v-if="map.selected" class="sheet sheet--details" :map="map" />
      <section v-else-if="map.tab === 'path'" class="sheet sheet--path" aria-label="Trace a path"><CablePath :map="map" /></section>
      <section v-else-if="map.tab === 'cables'" class="sheet sheet--cables" aria-label="Cables"><CableSearch :map="map" /></section>
      <template v-else>
        <CableViewControls class="map__controls" :map="map" />
        <section class="sheet sheet--layers" aria-label="Layers">
          <CableLayers :map="map" />
          <CableYears :map="map" compact />
        </section>
      </template>
    </main>
    <AppTabBar :tabs="TABS" :model-value="map.tab" @update:model-value="openTab"><CableSources class="map__sources" /></AppTabBar>
  </div>
</template>

<style scoped>
.map {
  display: flex;
  flex-direction: column;
  height: 100dvh;
  min-height: 640px;
  --button-height: 44px;
  --cut-height: 44px;
  --field-height: 48px;
  --field-text: 16px;
  --result-size: 34px;
  --row-height: 44px;
  --segment-height: 44px;
}

.map__main {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  background: var(--map);
}

.map__controls {
  position: absolute;
  top: 8px;
  right: 8px;
  left: 8px;
}

.map__sources {
  margin-top: 6px;
  font-size: 11px;
  line-height: 14px;
  text-align: center;
}

.sheet {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-top: 1px solid var(--line);
  border-radius: 14px 14px 0 0;
  background: var(--panel);
}

.sheet--layers {
  height: 184px;
  padding: 8px 12px 10px;
}

.sheet--cables {
  height: 396px;
  padding-bottom: 0;
}

.sheet--path {
  gap: 10px;
  height: 430px;
  padding-bottom: 10px;
}

.sheet--details {
  gap: 0;
  height: 400px;
  padding: 8px 16px 10px;
}
</style>
