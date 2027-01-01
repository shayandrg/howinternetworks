<script setup lang="ts">
import { ICONS, type IconName } from "./icons";

const { name, size = 20 } = defineProps<{ name: IconName; size?: number }>();
</script>

<template>
  <svg class="icon" aria-hidden="true" :width="size" :height="size" viewBox="0 0 20 20" v-html="ICONS[name]" />
</template>

<style scoped>
.icon {
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
