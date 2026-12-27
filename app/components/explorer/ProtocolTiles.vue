<script setup>
defineProps({ v: { type: Object, required: true } });
const route = useRoute();
const isCurrent = (to) => (route.path.endsWith("/") ? route.path : `${route.path}/`) === to;
function onClick(event, tile) {
  if (isCurrent(tile.to) && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    tile.pick();
  }
}
</script>
<template>
  <NuxtLink
    v-for="tile in v.tiles"
    :key="tile.code"
    :to="tile.to"
    prefetch-on="interaction"
    :aria-label="tile.label"
    :aria-current="tile.active ? 'page' : undefined"
    :style="{ background: tile.background, color: tile.color, opacity: tile.opacity }"
    @click="onClick($event, tile)"
  >
    <span aria-hidden="true" :style="{ background: tile.dot }" />{{ tile.code }}
  </NuxtLink>
</template>
<style scoped>
.explorer a {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  font-stretch: 84%;
  text-decoration: none;
  transition: opacity .15s;
}
.explorer a:active { filter: brightness(0.9) }
span { position: absolute; left: 6px; top: 6px; width: 5px; height: 5px; border-radius: 1px }
</style>
