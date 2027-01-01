<script setup lang="ts">
import type { IconName } from "./icons";

const { type = "search", icon = "search" } = defineProps<{ label: string; placeholder?: string; type?: "search" | "text"; icon?: IconName; mono?: boolean }>();
const model = defineModel<string>({ required: true });
const id = useId();
</script>

<template>
  <label class="field" :for="id">
    <BaseIcon :name="icon" :size="18" />
    <span class="visually-hidden">{{ label }}</span>
    <slot />
    <input :id="id" v-model="model" class="field__input" :class="{ mono }" :type="type" :placeholder="placeholder" autocomplete="off" spellcheck="false" />
  </label>
</template>

<style scoped>
.field {
  display: flex;
  align-items: center;
  gap: 8px;
  height: var(--field-height, 36px);
  padding: 0 10px;
  border: 1px solid var(--control-edge);
  border-radius: var(--radius);
  background: var(--raised);
  color: var(--ink-muted);
}

.field__input {
  flex: 1;
  min-width: 0;
  height: 30px;
  color: var(--ink);
  font-size: var(--field-text, 14px);
}

.field__input::placeholder {
  color: #757575;
}
</style>
