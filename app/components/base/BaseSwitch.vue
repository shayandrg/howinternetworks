<script setup lang="ts">
defineProps<{ label: string }>();
const model = defineModel<boolean>({ required: true });
</script>

<template>
  <button type="button" class="switch" role="switch" :aria-checked="model" @click="model = !model">
    <BaseToggle :on="model" />{{ label }}
  </button>
</template>

<style scoped>
.switch {
  display: flex;
  align-items: center;
  gap: 8px;
  height: var(--switch-height, 36px);
  padding: 0 8px;
  border-radius: var(--radius);
  color: var(--ink-soft);
  font-size: 14px;
  white-space: nowrap;
}
</style>
