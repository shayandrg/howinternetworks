<script setup lang="ts" generic="Value extends string">
import type { IconName } from "~/components/base/icons";

/** The bar at the bottom of a phone: views of this page first, then links to others. */
defineProps<{ tabs: readonly { value: Value; label: string; icon: IconName }[]; links?: readonly { to: string; label: string; icon: IconName }[] }>();
const model = defineModel<Value>({ required: true });
</script>

<template>
  <nav class="tab-bar" aria-label="Views">
    <div class="tab-bar__row">
      <button v-for="tab in tabs" :key="tab.value" type="button" class="tab-bar__item" :aria-pressed="model === tab.value" @click="model = tab.value"><BaseIcon :name="tab.icon" />{{ tab.label }}</button>
      <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="tab-bar__item"><BaseIcon :name="link.icon" />{{ link.label }}</NuxtLink>
    </div>
    <slot />
  </nav>
</template>

<style scoped>
.tab-bar {
  flex: none;
  padding: 6px 12px 10px;
  border-top: 1px solid var(--line);
  background: var(--panel);
}

.tab-bar__row {
  display: flex;
  gap: 4px;
}

.tab-bar__item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  height: 56px;
  border-radius: 10px;
  color: var(--ink-muted);
  font-size: 13px;
  font-weight: 500;
  line-height: 16px;
  text-decoration: none;
}

.tab-bar__item[aria-pressed="true"] {
  background: var(--selected);
  color: var(--ink);
}
</style>
