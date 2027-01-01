<script setup lang="ts">
import type { RouteLeg } from "@/cables/route";
import { rounded } from "@/lib/format";

/** Traces the quickest way between two cities, and lets you cut it. */
const { map } = defineProps<{ map: CableMap }>();

const SHORTEST_LEG_KM = 8;
const ENDS = [
  { id: "from", label: "From" },
  { id: "to", label: "To" },
] as const;

const legs = computed(() => map.route?.legs.filter(({ km }) => km > SHORTEST_LEG_KM) ?? []);
const cableName = ({ cable }: RouteLeg) => (cable === null ? null : map.atlas.cables[cable]!.name);
</script>

<template>
  <div class="ends">
    <div class="ends__cities">
      <button v-for="{ id, label } in ENDS" :key="id" type="button" class="end" :aria-expanded="map.picking === id" @click="map.setPicking(id)">
        <span class="end__label">{{ label }}</span
        ><span class="end__city ellipsis">{{ map.ends[id] }}</span>
      </button>
    </div>
    <button type="button" class="ends__swap" aria-label="Swap the two cities" @click="map.swapEnds"><BaseIcon name="swap" /></button>
  </div>

  <template v-if="map.picking">
    <BaseField :label="map.picking === 'to' ? 'Where to' : 'Where from'" placeholder="City or country" :model-value="map.query" @update:model-value="map.setQuery" />
    <div class="cities scroll">
      <button v-for="city in map.cityRows" :key="city.id" type="button" class="list-row city" @click="map.pickCity(city.name, map.picking!)">
        <span class="city__name">{{ city.name }}</span
        ><span class="city__country ellipsis">{{ city.country }}</span>
      </button>
      <p v-if="!map.cityRows.length" class="cities__empty">No city by that name here.</p>
    </div>
  </template>

  <template v-else>
    <p v-if="!map.route" class="no-route">{{ map.hasCuts ? "No path is left between these cities. Repair a cable to join them again." : "No mapped path joins these cities." }}</p>
    <div v-else>
      <div class="result">
        <div>
          <p class="result__time mono">{{ rounded(map.route.ms) }}<small> ms</small></p>
          <p class="result__label">Light, one way</p>
        </div>
        <div class="result__more mono">
          <p v-if="map.delay >= 0.5" class="result__delay">+{{ rounded(map.delay) }} ms</p>
          <p>{{ rounded(map.route.km) }} km</p>
          <p class="result__return">{{ rounded(map.route.ms * 2) }} ms return</p>
        </div>
      </div>
      <div class="split" aria-hidden="true"><span class="split__sea" :style="{ flexGrow: Math.max(1, map.route.seaKm) }" /><span class="split__land" :style="{ flexGrow: Math.max(1, map.route.landKm) }" /></div>
      <p class="split__text">
        <span>Sea <small class="mono">{{ rounded(map.route.seaKm) }} km</small></span>
        <span>Local <small class="mono">{{ rounded(map.route.landKm) }} km</small></span>
      </p>
    </div>
    <ol class="legs scroll">
      <li v-for="(leg, index) in legs" :key="index" class="leg">
        <span class="leg__line" :class="{ 'leg__line--sea': leg.cable !== null }" aria-hidden="true" />
        <div class="leg__text">
          <p class="leg__name"><span class="ellipsis">{{ cableName(leg) ?? "Local estimate" }}</span><span class="leg__km mono">{{ rounded(leg.km) }} km</span></p>
          <p class="leg__ends ellipsis">{{ leg.from === leg.to ? leg.to : `${leg.from} to ${leg.to}` }}</p>
        </div>
        <button v-if="leg.cut" type="button" class="leg__cut" :aria-label="`Cut ${cableName(leg)}`" @click="map.cut(leg.cut)"><BaseIcon name="cut" :size="16" />Cut</button>
      </li>
    </ol>
    <div class="actions">
      <button type="button" class="button button--primary actions__send" @click="map.sendPacket"><BaseIcon name="play" :size="18" />Send a packet</button>
      <button v-if="map.hasCuts" type="button" class="button" @click="map.repair">Repair</button>
    </div>
  </template>
</template>

<style scoped>
.ends {
  display: flex;
  align-items: center;
  border-radius: 10px;
  background: var(--raised);
}

.ends__cities {
  flex: 1;
  min-width: 0;
}

.end {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 44px;
  padding: 0 12px;
}

.end + .end::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  left: 12px;
  height: 1px;
  background: var(--line-strong);
}

.end__label {
  flex: none;
  width: 34px;
  color: var(--ink-muted);
  font-size: 13px;
}

.end__city {
  font-weight: 600;
}

.ends__swap {
  display: grid;
  place-items: center;
  width: 44px;
  height: 88px;
  color: var(--ink-soft);
}

.cities {
  flex: 1;
  min-height: 0;
  margin: 0 -8px;
}

.city {
  justify-content: space-between;
}

.city__name {
  font-weight: 500;
  white-space: nowrap;
}

.city__country {
  color: var(--ink-muted);
  font-size: 12px;
}

.cities__empty,
.no-route {
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 20px;
}

.cities__empty {
  margin: 12px 8px;
}

.result {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.result__time {
  font-size: var(--result-size, 40px);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 44px;
}

.result__time small {
  color: var(--ink-muted);
  font-size: 16px;
  letter-spacing: 0;
}

.result__label {
  color: var(--ink-muted);
  font-size: 13px;
  line-height: 18px;
}

.result__more {
  font-size: 14px;
  line-height: 20px;
  text-align: right;
}

.result__delay {
  color: var(--tone-lost);
}

.result__return {
  color: var(--ink-muted);
}

.split {
  display: flex;
  gap: 2px;
  height: 8px;
  margin-top: 10px;
  overflow: hidden;
  border-radius: 4px;
}

.split span {
  flex-basis: 0;
}

.split__sea {
  background: var(--tone-routing);
}

.split__land {
  background: var(--tone-transport);
}

.split__text {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 18px;
}

.split__text small {
  font-size: 12px;
}

.legs {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 0;
  margin-right: -8px;
  padding: 10px 8px 0 0;
  border-top: 1px solid var(--line);
}

.leg {
  display: flex;
  align-items: stretch;
  gap: 12px;
  min-height: 48px;
}

.leg__line {
  flex: none;
  width: 2px;
  margin: 1px;
  border-radius: 2px;
  background: var(--tone-transport);
}

.leg__line--sea {
  width: 4px;
  margin: 1px 0;
  background: var(--tone-routing);
}

.leg__text {
  flex: 1;
  min-width: 0;
  padding: 4px 0;
}

.leg__name {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.leg__km {
  flex: none;
  color: var(--ink-soft);
  font-size: 12px;
  font-weight: 400;
}

.leg__ends {
  color: var(--ink-muted);
  font-size: 13px;
  line-height: 18px;
}

.leg__cut {
  flex: none;
  align-self: center;
  display: flex;
  align-items: center;
  gap: 4px;
  height: var(--cut-height, 32px);
  padding: 0 9px 0 7px;
  border-radius: var(--radius);
  background: var(--raised);
  color: var(--tone-lost);
  font-size: 13px;
  font-weight: 500;
}

.actions {
  display: flex;
  gap: 8px;
}

.actions__send {
  flex: 1;
}
</style>
