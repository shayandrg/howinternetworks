<script setup lang="ts">
defineProps<{ networks: NetworksView }>();
</script>

<template>
  <div class="networks">
    <AppMobileHeader title="Networks" />
    <NetworkSearch class="networks__search" :networks="networks" />
    <NetworkResults class="networks__results" :networks="networks" />
    <section class="summary" aria-label="Selected network">
      <div class="summary__row">
        <h2 class="ellipsis">{{ networks.details.name }}</h2>
        <span class="summary__number mono">{{ networks.details.number }}</span>
      </div>
      <p class="summary__row summary__meta" role="status"><span>{{ networks.details.role }}</span><span>{{ networks.details.routes }} of {{ networks.block.routeCount }} routes</span></p>
      <div class="summary__bar" aria-hidden="true"><div :style="{ width: `${networks.details.share * 100}%` }" /></div>
    </section>
    <main class="networks__graph"><NetworkGraphPhone v-if="networks.phone" :networks="networks" /></main>
    <section class="route" aria-label="Route">
      <div class="route__head">
        <h2>Seen from <span class="route__hops">{{ networks.hopText }}</span></h2>
        <NetworkRouteButtons :networks="networks" />
      </div>
      <div class="route__cities scroll-row"><button v-for="(city, index) in networks.cities" :key="city" type="button" class="chip" :aria-pressed="index === networks.city" @click="networks.showCity(index)">{{ city }}</button></div>
      <NetworkStops class="route__stops" :networks="networks" />
      <NetworkCredit class="route__credit" />
    </section>
  </div>
</template>

<style scoped>
.networks {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  --button-height: 44px;
  --chip-height: 44px;
  --field-height: 48px;
  --field-text: 16px;
  --stop-gap: 12px;
  --stop-height: 48px;
  --stop-width: 126px;
}

.networks > * {
  flex: none;
}

.networks__search {
  flex-wrap: wrap;
  padding: 0 16px 8px;
}

.networks__results {
  gap: 6px;
  padding: 0 16px 10px;
}

.networks__graph {
  flex: 1;
  padding: 14px 16px 12px;
  background: var(--panel);
}

.summary {
  padding: 10px 16px 12px;
  border-top: 1px solid var(--line);
  background: var(--panel);
}

.summary__row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.summary__row h2 {
  font-size: 18px;
  line-height: 24px;
}

.summary__number {
  flex: none;
  color: var(--ink-soft);
  font-size: 13px;
}

.summary__meta {
  margin-bottom: 6px;
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 20px;
}

.summary__bar {
  height: 6px;
  overflow: hidden;
  border-radius: 3px;
  background: var(--selected);
}

.summary__bar div {
  height: 100%;
  border-radius: 3px;
  background: var(--tone-routing);
}

.route {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 0 10px;
  border-top: 1px solid var(--line);
}

.route__head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
}

.route__head h2 {
  flex: 1;
  min-width: 0;
  font-size: 15px;
  line-height: 20px;
}

.route__hops {
  display: block;
  color: var(--ink-soft);
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
}

.route__cities {
  gap: 6px;
  padding: 0 16px;
}

.route__stops {
  padding: 2px 16px;
  scrollbar-width: none;
}

.route__credit {
  padding: 0 16px;
  font-size: 11px;
  line-height: 14px;
}
</style>
