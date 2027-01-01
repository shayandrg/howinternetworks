<script setup lang="ts">
import { TIER_1_TOTAL } from "@/networks/types";

const { networks } = defineProps<{ networks: NetworksView }>();
const SIGNATURES = { valid: "Yes", "not-found": "No", unknown: "Unknown" };
</script>

<template>
  <AppFrame active="networks" @go="navigateTo('/')">
    <main class="networks">
      <section class="networks__find panel" aria-label="Addresses"><NetworkSearch class="networks__search" :networks="networks" /><NetworkResults class="networks__results" :networks="networks" /></section>
      <div class="networks__top">
        <section class="connections panel" aria-label="Connections">
          <div class="connections__head">
            <div class="connections__name">
              <h1>{{ networks.title }}</h1>
              <span class="connections__prefix mono">{{ networks.block.prefix }}</span>
            </div>
            <div class="connections__stats">
              <BaseStat :value="networks.block.neighbourCount" label="Neighbours" />
              <BaseStat :value="networks.block.tier1Count" :unit="`/${TIER_1_TOTAL}`" label="Tier 1 reached" />
              <BaseStat :value="networks.block.averageHops.toFixed(1)" unit="hops" label="Average route" />
              <BaseStat :value="SIGNATURES[networks.block.signature]" label="Signed route" />
            </div>
          </div>
          <div class="connections__graph scroll"><NetworkGraph :networks="networks" /></div>
        </section>
        <NetworkDetails :networks="networks" />
      </div>
      <section class="route panel" aria-label="Route">
        <div class="route__cities">
          <h2>Seen from</h2>
          <div class="route__grid"><button v-for="(city, index) in networks.cities" :key="city" type="button" class="chip route__city" :aria-pressed="index === networks.city" @click="networks.showCity(index)">{{ city }}</button></div>
        </div>
        <div class="route__way">
          <div class="route__head">
            <h2 class="ellipsis">{{ networks.cityName }} to {{ networks.title }} <span class="route__hops">{{ networks.hopText }}</span></h2>
            <NetworkRouteButtons :networks="networks" />
          </div>
          <NetworkStops :networks="networks" />
        </div>
      </section>
    </main>
  </AppFrame>
</template>

<style scoped>
.networks {
  display: flex;
  flex-direction: column;
  gap: 8px;
  --chip-height: 40px;
  --field-height: 40px;
}

.networks__find {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
}

.networks__search {
  flex: none;
}

.networks__search :deep(.search__field) {
  flex: none;
  width: 320px;
}

.networks__results {
  flex: 1;
  min-width: 0;
}

.networks__top {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.connections {
  flex: 1000 1 900px;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.connections__head {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 24px;
  min-height: 60px;
  padding: 8px 12px 6px 20px;
}

.connections__name {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.connections__name h1 {
  font-size: 22px;
  line-height: 28px;
}

.connections__prefix {
  color: var(--ink-soft);
  font-size: 14px;
}

.connections__stats {
  display: flex;
  gap: 24px;
}

.connections__graph {
  flex: 1;
  display: flex;
  align-items: center;
  min-height: 548px;
  overflow-y: hidden;
}

.route {
  display: flex;
  gap: 28px;
  padding: 10px 12px 12px 20px;
}

.route__cities {
  flex: none;
  width: 352px;
}

.route__cities h2 {
  line-height: 40px;
}

.route__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  margin-top: 4px;
  --chip-height: 32px;
}

.route__city {
  justify-content: center;
  padding: 0;
  border-radius: var(--radius-small);
  font-stretch: 94%;
}

.route__way {
  flex: 1;
  min-width: 0;
}

.route__head {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
}

.route__head h2 {
  flex: 1;
}

.route__hops {
  margin-left: 8px;
  color: var(--ink-soft);
  font-size: 14px;
  font-weight: 400;
}
</style>
