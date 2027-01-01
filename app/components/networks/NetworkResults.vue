<script setup lang="ts">
defineProps<{ networks: NetworksView }>();
</script>

<template>
  <div class="results scroll-row">
    <button v-for="result in networks.results" :key="result.id" type="button" class="chip" :aria-pressed="result.isCurrent" @click="result.choose">{{ result.name }}<span v-if="result.detail" class="results__detail mono">{{ result.detail }}</span></button>
    <p v-if="!networks.results.length" class="results__none" role="status">Press Enter for an IPv4 lookup</p>
  </div>
</template>

<style scoped>
.results {
  gap: 4px;
}

.results__detail {
  color: var(--ink-muted);
  font-size: 12px;
  font-weight: 400;
}

.chip[aria-pressed="true"] .results__detail {
  color: var(--ink-soft);
}

.results__none {
  flex: none;
  padding: 0 8px;
  color: var(--ink-soft);
  font-size: 14px;
  line-height: var(--chip-height, 40px);
}
</style>
