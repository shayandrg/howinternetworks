<script setup lang="ts">
import cablestatus from "@/cables/data/cablestatus.json";
import { rounded } from "@/lib/format";

const { map } = defineProps<{ map: CableMap }>();

const STATUS_PAGES: Record<string, string> = cablestatus;
const cable = computed(() => map.selected!);
const statusUrl = computed(() => {
  const page = STATUS_PAGES[cable.value.name];
  return page && `https://cablestatus.com/cables/${page}`;
});
const figures = computed(() => [
  { label: "Cable", value: `${cable.value.isLengthKnown ? "" : "~"}${rounded(cable.value.km)}`, unit: "km" },
  { label: "Light, full length", value: map.lightTime(cable.value.km), unit: "ms" },
  { label: "Ready", value: cable.value.isPlanned ? "Planned" : (cable.value.year ?? "Not listed") },
  { label: "Landings", value: cable.value.landings.length },
]);
const landings = computed(() => cable.value.landings.map((id) => map.atlas.towns[id]!));
</script>

<template>
  <section class="details" aria-label="Cable">
    <div class="details__head">
      <h2 class="details__name"><span class="details__line" aria-hidden="true" />{{ cable.name }}</h2>
      <a v-if="statusUrl" class="details__status" :href="statusUrl" target="_blank" rel="noopener noreferrer">CableStatus ↗</a>
      <button type="button" class="button button--bare button--icon" aria-label="Close" @click="map.selectCable(null)"><BaseIcon name="close" /></button>
    </div>
    <dl class="figures">
      <div v-for="{ label, value, unit } in figures" :key="label" class="figure">
        <dt>{{ label }}</dt>
        <dd class="mono">{{ value }} <small v-if="unit">{{ unit }}</small></dd>
      </div>
    </dl>
    <div class="landings scroll">
      <button v-for="town in landings" :key="town.id" type="button" class="list-row landing" @click="map.showLanding(town.id)">
        <span class="landing__dot" aria-hidden="true" /><span class="landing__name">{{ town.name }}</span><span class="landing__country ellipsis">{{ town.country === town.name ? "" : town.country }}</span>
      </button>
    </div>
    <NuxtLink to="/submarine-cables/" class="button button--primary details__inside">See inside a cable</NuxtLink>
  </section>
</template>

<style scoped>
.details {
  display: flex;
  flex-direction: column;
  padding: 10px 16px 12px;
}

.details__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-right: -8px;
}

.details__name {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  font-size: 20px;
  line-height: 26px;
}

.details__line {
  flex: none;
  width: 14px;
  height: 4px;
  border-radius: 2px;
  background: var(--tone-routing);
}

.details__status {
  flex: none;
  color: var(--tone-routing);
  font-size: 12px;
}

.figures {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px 12px;
  margin-top: 8px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--line);
}

.figure {
  display: flex;
  flex-direction: column-reverse;
}

.figure dt {
  color: var(--ink-muted);
  font-size: 12px;
  line-height: 16px;
}

.figure dd {
  font-size: 18px;
  font-weight: 500;
  line-height: 24px;
}

.figure small {
  color: var(--ink-muted);
  font-size: 13px;
}

.landings {
  flex: 1;
  min-height: 0;
  margin: 8px -8px 0 -6px;
}

.landing {
  padding: 0 6px;
}

.landing__dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 4px;
  background: var(--ink);
}

.landing__name {
  flex: 1;
  font-weight: 500;
  white-space: nowrap;
}

.landing__country {
  color: var(--ink-muted);
  font-size: 13px;
}

.details__inside {
  margin-top: 10px;
}
</style>
