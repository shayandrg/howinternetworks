<script setup lang="ts">
import { networkName, shortNetworkName } from "@/networks/directory";
import { DIRECT_LINKS, type Asn } from "@/networks/types";

/** One network in the graph. */
const { networks, asn, routes } = defineProps<{ networks: NetworksView; asn: Asn; routes: number; compact?: boolean }>();

const number = computed(() => (asn === DIRECT_LINKS ? String(routes) : `AS${asn}`));
const description = computed(() => `${networkName(asn)}${asn === DIRECT_LINKS ? "" : `, AS${asn}`}, on ${routes} of ${networks.block.routeCount} routes`);
</script>

<template>
  <button
    type="button"
    class="network"
    :class="{
      'network--lit': networks.lit.networks.has(asn),
      'network--on-route': networks.trip.drawn.has(asn),
      'network--selected': networks.focus === asn,
      'network--here': networks.restingAt === asn,
      'network--compact': compact,
    }"
    :aria-label="description"
    :aria-pressed="networks.focus === asn"
    @click="networks.select(asn)"
  >
    <slot>
      <template v-if="compact">{{ networkName(asn) }}</template>
      <template v-else
        ><span class="network__name ellipsis">{{ shortNetworkName(asn) }}</span
        ><span class="network__number mono">{{ number }}</span></template
      >
    </slot>
  </button>
</template>

<style scoped>
.network {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 0 10px;
  border-radius: var(--radius);
  background: #191b1f;
  box-shadow: inset 0 0 0 1px var(--progress);
  color: var(--ink-muted);
  font-size: 13.5px;
  font-weight: 500;
  line-height: 18px;
}

.network--lit {
  background: var(--line);
  box-shadow: inset 0 0 0 1px #3f8d9b;
  color: var(--ink);
}

.network--on-route {
  box-shadow: inset 0 0 0 2px var(--ink);
}

.network--selected {
  background: var(--tone-routing);
  box-shadow: none;
  color: var(--page);
}

.network--selected.network--on-route {
  box-shadow: inset 0 0 0 2px var(--page);
}

/* The packet is here */
.network--here.network {
  background: var(--ink);
  box-shadow: none;
  color: var(--page);
}

.network__name {
  font-stretch: 92%;
}

.network__number {
  flex: none;
  font-size: 11.5px;
  font-weight: 400;
}

.network--lit .network__number {
  color: var(--ink-soft);
}

.network--selected .network__number,
.network--here .network__number {
  color: inherit;
}

.network--compact {
  justify-content: center;
  padding: 0 4px;
  font-size: 13px;
  font-stretch: 84%;
  line-height: 15px;
  text-align: center;
}
</style>
