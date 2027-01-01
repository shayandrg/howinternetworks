<script setup lang="ts">
/** The same graph from top to bottom. */
const { networks } = defineProps<{ networks: NetworksView }>();

const layout = computed(() => networks.phone!);
const trail = computed(() => networks.trip.hops.map((hop) => hop?.path ?? "").join("") || "M0 0");
const isGrown = computed(() => networks.growth >= 1);
const opacity = (row: number) => (isGrown.value ? 1 : Math.min(1, Math.max(0, networks.growth * 5 - row)));
</script>

<template>
  <div class="graph" role="group" aria-label="Network graph" :style="{ height: `${layout.height}px` }">
    <div class="graph__tier1" aria-hidden="true" :style="{ top: `${layout.tier1Box.top}px`, height: `${layout.tier1Box.height}px` }">Tier 1</div>
    <svg class="graph__lines" aria-hidden="true">
      <NetworkLines :networks="networks" compact />
      <path v-if="isGrown" class="graph__route" :d="trail" />
    </svg>
    <div v-if="networks.packet" class="graph__packet" :style="{ left: `${networks.packet.x}px`, top: `${networks.packet.y}px` }"><BaseCube :size="22" /></div>
    <template v-for="node in networks.block.nodes" :key="node.asn">
      <NetworkBox
        v-if="layout.boxes.get(node.asn)"
        class="graph__box"
        compact
        :networks="networks"
        :asn="node.asn"
        :routes="node.routes"
        :style="{ left: `${layout.boxes.get(node.asn)!.x}px`, top: `${layout.boxes.get(node.asn)!.y}px`, width: `${layout.boxes.get(node.asn)!.width}px`, height: `${layout.boxes.get(node.asn)!.height}px`, opacity: opacity(layout.boxes.get(node.asn)!.order) }"
      />
    </template>
  </div>
</template>

<style scoped>
.graph {
  position: relative;
  width: 358px;
  margin: 0 auto;
}

.graph__tier1 {
  position: absolute;
  right: -8px;
  left: -8px;
  padding-left: 12px;
  border: 1px solid var(--progress);
  border-radius: var(--radius-panel);
  background: var(--raised);
  color: var(--ink-soft);
  font-size: 13px;
  font-weight: 500;
  line-height: 25px;
}

.graph__lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.graph__route {
  fill: none;
  stroke: var(--ink);
  stroke-linejoin: round;
  stroke-width: 2.5;
}

.graph__packet {
  position: absolute;
  pointer-events: none;
  transform: translate(-50%, -13px);
}

.graph__box {
  transform: translate(-50%, -50%);
}
</style>
