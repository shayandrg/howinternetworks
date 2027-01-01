<script setup lang="ts">
/** The links between networks. The more routes use one, the thicker it is. */
defineProps<{ networks: NetworksView; compact?: boolean }>();
const WIDTHS = { wide: [1.5, 2.5, 4, 5.5], compact: [1.2, 2, 3.2, 4.4] };
</script>

<template>
  <g v-for="state in ['plain', 'bright'] as const" :key="state" class="lines" :class="`lines--${state}`">
    <path v-for="(path, weight) in networks.lines[state]" :key="weight" :d="path || 'M0 0'" :stroke-width="(compact ? WIDTHS.compact : WIDTHS.wide)[weight]" />
  </g>
</template>

<style scoped>
.lines {
  fill: none;
}

.lines path {
  vector-effect: non-scaling-stroke;
}

.lines--plain {
  stroke: #5a616b;
}

.lines--bright {
  stroke: var(--tone-routing);
}
</style>
