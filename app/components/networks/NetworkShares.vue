<script setup lang="ts">
import type { NetworkShare } from "~/composables/useNetworks";

/** Neighbours of the chosen network, with their share of its routes. */
defineProps<{ title: string; shares: NetworkShare[] }>();
defineEmits<{ select: [asn: number] }>();
</script>

<template>
  <div v-if="shares.length" class="shares">
    <h3>{{ title }}</h3>
    <ul>
      <li v-for="entry in shares" :key="entry.asn">
        <button type="button" class="share" @click="$emit('select', entry.asn)">
          <span class="share__name ellipsis">{{ entry.name }}</span
          ><span class="share__bar" aria-hidden="true"><span :style="{ width: `${Math.max(3, entry.share * 100)}%` }" /></span><span class="share__routes mono">{{ entry.routes }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.shares {
  margin-bottom: 14px;
}

h3 {
  margin-bottom: 4px;
  color: var(--ink-muted);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
}

.share {
  display: flex;
  align-items: center;
  gap: 12px;
  width: calc(100% + 16px);
  height: 30px;
  margin: 0 -8px;
  padding: 0 8px;
  border-radius: var(--radius-small);
  font-size: 14px;
}

.share__name {
  flex: 1;
}

.share__bar {
  flex: none;
  width: 64px;
  height: 4px;
  border-radius: 2px;
  background: var(--selected);
}

.share__bar span {
  display: block;
  height: 100%;
  border-radius: 2px;
  background: var(--tone-routing);
}

.share__routes {
  flex: none;
  width: 28px;
  color: var(--ink-soft);
  font-size: 13px;
  text-align: right;
}
</style>
