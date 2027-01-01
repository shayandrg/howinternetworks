<script setup lang="ts">
/** The search box, with a button that asks RIPE for the state of an address right now. */
defineProps<{ networks: NetworksView }>();
</script>

<template>
  <form class="search" @submit.prevent="networks.lookUp">
    <BaseField class="search__field" label="Find an address or network" placeholder="Address, name or AS number" :model-value="networks.query" @update:model-value="networks.setQuery">
      <button type="submit" class="search__live" title="Look up an IPv4 address or prefix with RIPE RIS" :disabled="networks.isLookingUp">RIS ↗</button>
    </BaseField>
    <span class="search__status" role="status">{{ networks.lookupStatus }}</span>
  </form>
</template>

<style scoped>
.search {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search__field {
  flex: 1 1 260px;
  min-width: 0;
  padding: 0 12px;
}

.search__live {
  flex: none;
  padding: 5px;
  border-radius: var(--radius-small);
  background: var(--raised-strong);
  color: var(--tone-routing);
  font-size: 13px;
  white-space: nowrap;
}

.search__status {
  color: var(--ink-soft);
  font-size: 12px;
}

.search__status:empty {
  display: none;
}
</style>
