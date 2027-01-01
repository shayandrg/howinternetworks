<script setup lang="ts">
defineProps<{ value: string | number; label: string; unit?: string }>();
</script>

<template>
  <div class="stat">
    <div class="stat__value mono">
      {{ value }}<span v-if="unit" class="stat__unit">{{ unit }}</span>
    </div>
    <div class="stat__label">{{ label }}</div>
  </div>
</template>

<style scoped>
.stat {
  flex: none;
  min-width: 80px;
}

.stat__value {
  font-size: 22px;
  font-weight: 500;
  line-height: 26px;
  white-space: nowrap;
}

.stat__unit {
  margin-left: 8px;
  color: var(--ink-muted);
  font-size: 14px;
}

.stat__label {
  color: var(--ink-muted);
  font-size: 13px;
  line-height: 16px;
}
</style>
