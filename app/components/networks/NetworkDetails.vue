<script setup lang="ts">
import { networkName } from "@/networks/directory";

defineProps<{ networks: NetworksView }>();
</script>

<template>
  <section class="details panel" aria-label="Selected network">
    <div class="details__head">
      <h2 class="ellipsis">{{ networks.details.name }}</h2>
      <span class="details__number mono">{{ networks.details.number }}</span>
    </div>
    <p class="details__meta"><span>{{ networks.details.role }}</span><span>{{ networks.details.country }}</span></p>
    <p class="details__seen" role="status">On <span class="mono">{{ networks.details.routes }}</span> of <span class="mono">{{ networks.block.routeCount }}</span> routes seen</p>
    <div class="details__bar" aria-hidden="true"><div :style="{ width: `${networks.details.share * 100}%` }" /></div>
    <div class="details__lists scroll">
      <NetworkShares :title="`Towards ${networks.title}`" :shares="networks.details.towardsOwner" @select="networks.select" />
      <NetworkShares title="Towards the world" :shares="networks.details.towardsWorld" @select="networks.select" />
      <NetworkShares title="Tier 1 networks reached" :shares="networks.details.tier1" @select="networks.select" />
      <template v-if="networks.details.directPeers.length">
        <h3>Plugged straight in</h3>
        <ul>
          <li v-for="asn in networks.details.directPeers" :key="asn" class="peer"><span class="ellipsis">{{ networkName(asn) }}</span><span class="peer__number mono">AS{{ asn }}</span></li>
        </ul>
      </template>
      <p v-if="networks.details.hiddenCarriers" class="details__hidden">{{ networks.details.hiddenCarriers }} small carriers hidden</p>
    </div>
    <NetworkCredit />
  </section>
</template>

<style scoped>
.details {
  flex: 1 0 280px;
  display: flex;
  flex-direction: column;
  min-height: 340px;
  padding: 14px 16px 12px;
}

.details__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.details__head h2 {
  font-size: 20px;
  line-height: 28px;
}

.details__number {
  flex: none;
  color: var(--ink-soft);
  font-size: 13px;
}

.details__meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  min-height: 20px;
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 20px;
}

.details__seen {
  margin: 14px 0 6px;
  font-size: 14px;
  line-height: 20px;
}

.details__bar {
  flex: none;
  height: 6px;
  overflow: hidden;
  border-radius: 3px;
  background: var(--selected);
}

.details__bar div {
  height: 100%;
  border-radius: 3px;
  background: var(--tone-routing);
}

.details__lists {
  flex: 1 1 0;
  min-height: 0;
  margin: 16px -8px 8px;
  padding: 0 8px;
}

.details__lists h3 {
  margin-bottom: 4px;
  color: var(--ink-muted);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
}

.details__hidden {
  color: var(--ink-muted);
  font-size: 13px;
  line-height: 18px;
}

.peer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 28px;
  font-size: 14px;
}

.peer__number {
  flex: none;
  color: var(--ink-muted);
  font-size: 12px;
}
</style>
