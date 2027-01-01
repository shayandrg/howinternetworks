<script setup lang="ts" generic="Value extends string | number">
const { options, label } = defineProps<{ options: readonly { value: Value; label: string }[]; label: string; floating?: boolean }>();
const model = defineModel<Value | null>({ required: true });
</script>

<template>
  <div class="segments" :class="{ 'segments--floating': floating }" role="group" :aria-label="label">
    <button v-for="option in options" :key="option.value" type="button" class="segment" :aria-pressed="model === option.value" @click="model = option.value">
      {{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.segments {
  display: flex;
  flex: none;
  padding: 2px;
  border-radius: var(--radius);
  background: var(--raised);
}

/* On top of a map */
.segments--floating {
  padding: 3px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel);
}

.segment {
  flex: 1 0 auto;
  height: var(--segment-height, 32px);
  padding: 0 12px;
  border-radius: var(--radius-small);
  color: var(--ink-muted);
  font-size: 14px;
  font-weight: 500;
  text-align: center;
  white-space: nowrap;
}

.segment[aria-pressed="true"] {
  background: var(--selected);
  color: var(--ink);
}
</style>
