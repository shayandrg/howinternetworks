<script setup lang="ts">
import { shortNetworkName } from "@/networks/directory";
import { DESKTOP, desktopBoxes } from "@/networks/layout";
import { DIRECT_LINKS } from "@/networks/types";

/** Owner on the left, carriers in the middle, Tier 1 on the right, and the start of the route below. */
const { networks } = defineProps<{ networks: NetworksView }>();

const percent = (x: number) => `${(x / DESKTOP.width) * 100}%`;
const boxes = computed(() => desktopBoxes(networks.block));
const owner = computed(() => boxes.value.get(networks.block.owner)!);
const others = computed(() => networks.block.nodes.filter(({ asn }) => asn !== networks.block.owner));
const carriers = computed(() => {
  const { carrierColumns, columnX, nodes } = networks.block;
  if (!carrierColumns) return null;
  const isDirectOnly = nodes.every(({ asn, column }) => column === 0 || column > carrierColumns || asn === DIRECT_LINKS);
  return { x: (columnX[1]! + columnX[carrierColumns]!) / 2, name: isDirectOnly ? "No carrier" : "Carriers" };
});
const tier1Edges = computed(() => {
  const { columnX, carrierColumns } = networks.block;
  const edge = (x: number) => `calc(${percent(x)} - ${DESKTOP.boxWidth / 2 + 12}px)`;
  return { left: edge(columnX[carrierColumns + 1]!), right: edge(DESKTOP.width - columnX.at(-1)!) };
});
const trail = computed(() => networks.trip.hops.map((hop) => (hop ? hop.path + (hop.then ?? "") : "")).join("") || "M0 0");
/** Columns appear one after the other while the graph grows. */
const opacity = (column: number) => Math.min(1, Math.max(0, networks.growth * 5 - column));
const isGrown = computed(() => networks.growth >= 1);
</script>

<template>
  <div class="graph" role="group" aria-label="Network graph">
    <div class="graph__tier1" aria-hidden="true" :style="tier1Edges">Tier 1</div>
    <p class="graph__heading" :style="{ left: percent(owner.x) }">Owner</p>
    <p v-if="carriers" class="graph__heading" :style="{ left: percent(carriers.x) }">{{ carriers.name }}</p>

    <svg class="graph__lines" aria-hidden="true" preserveAspectRatio="none" :viewBox="`0 0 ${DESKTOP.width} ${DESKTOP.height}`">
      <defs>
        <clipPath id="grown"><rect :width="DESKTOP.width * networks.growth" :height="DESKTOP.height" /></clipPath>
      </defs>
      <g clip-path="url(#grown)"><NetworkLines :networks="networks" /></g>
      <path v-if="isGrown" class="graph__route" :d="trail" />
    </svg>
    <div v-if="networks.packet" class="graph__packet" :style="{ left: percent(networks.packet.x), top: `${networks.packet.y}px` }"><BaseCube :size="22" /></div>

    <NetworkBox class="graph__owner" :networks="networks" :asn="networks.block.owner" :routes="networks.block.routeCount" :style="{ left: percent(owner.x), top: `${owner.y}px` }">
      <BaseCube :size="36" />
      <span class="graph__owner-name">{{ shortNetworkName(networks.block.owner) }}</span>
      <span class="graph__owner-number mono">AS{{ networks.block.owner }}</span>
    </NetworkBox>
    <NetworkBox v-for="node in others" :key="node.asn" class="graph__box" :networks="networks" :asn="node.asn" :routes="node.routes" :style="{ left: percent(boxes.get(node.asn)!.x), top: `${node.y}px`, opacity: isGrown ? 1 : opacity(node.column) }" />

    <template v-if="isGrown">
      <div v-for="{ asn, x } in networks.trip.lane" :key="asn ?? 'city'" class="graph__box stop" :class="{ 'stop--here': networks.restingAt === (asn ?? 'city') }" :style="{ left: percent(x), top: `${DESKTOP.laneY}px` }">
        <span class="ellipsis">{{ asn === null ? networks.cityName : shortNetworkName(asn) }}</span
        ><span v-if="asn !== null" class="stop__number mono">AS{{ asn }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.graph {
  position: relative;
  flex: 1;
  min-width: 900px;
  height: 540px;
}

.graph__tier1 {
  position: absolute;
  top: 0;
  height: 496px;
  border: 1px solid var(--progress);
  border-radius: var(--radius-panel);
  background: var(--raised);
  color: var(--ink-soft);
  font-size: 13px;
  font-weight: 500;
  line-height: 28px;
  text-align: center;
}

.graph__heading {
  position: absolute;
  top: 0;
  color: var(--ink-soft);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  transform: translateX(-50%);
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
  vector-effect: non-scaling-stroke;
}

.graph__packet {
  position: absolute;
  pointer-events: none;
  transform: translate(-50%, -13px);
}

.graph__box {
  position: absolute;
  width: 150px;
  height: 32px;
  transform: translate(-50%, -50%);
}

.graph__owner {
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  width: 150px;
  height: 96px;
  border-radius: 10px;
  transform: translate(-50%, -50%);
}

.graph__owner-name {
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
}

.graph__owner-number {
  font-size: 12px;
  line-height: 14px;
}

.stop {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  height: 30px;
  padding: 0 10px;
  border-radius: var(--radius);
  background: var(--line);
  box-shadow: inset 0 0 0 2px var(--ink);
  font-size: 13.5px;
  font-stretch: 92%;
  font-weight: 600;
}

.stop--here {
  background: var(--ink);
  color: var(--page);
}

.stop__number {
  flex: none;
  font-size: 11.5px;
  font-weight: 400;
}
</style>
