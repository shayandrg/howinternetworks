<script setup lang="ts">
import type { RailItem } from "./AppRail.vue";

/** The desktop page: top bar, subjects, an optional library, and the page itself. */
defineProps<{ active: RailItem }>();
defineEmits<{ go: [] }>();
defineSlots<{ library?: () => unknown; default: () => unknown }>();
</script>

<template>
  <div class="frame">
    <header class="frame__header">
      <AppLogo />
      <AppAddressBar @go="$emit('go')" />
      <AppSourceLink />
    </header>
    <div class="frame__body" :class="{ 'frame__body--library': $slots.library }">
      <div class="frame__side">
        <AppRail :active="active" />
        <slot name="library" />
      </div>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.frame {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 900px;
  padding: 8px;
}

.frame__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
  min-height: 48px;
  padding: 0 4px 0 12px;
}

.frame__body {
  flex: 1;
  display: flex;
  gap: 8px;
  min-height: 828px;
}

.frame__body--library {
  flex-wrap: wrap;
}

.frame__side {
  flex: none;
  display: flex;
  gap: 8px;
}

/* The page, whatever component it is */
.frame__body > :slotted(main) {
  flex: 1000 1 600px;
  min-width: 0;
}
</style>
