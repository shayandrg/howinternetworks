<script setup lang="ts">
/** The route as a strip of stops. It scrolls along with the packet. */
const { networks } = defineProps<{ networks: NetworksView }>();
const strip = useTemplateRef("strip");

watch(
  () => networks.currentStop,
  (stop) => {
    const item = strip.value?.children[stop] as HTMLElement | undefined;
    strip.value?.scrollTo({ left: item ? item.offsetLeft + item.offsetWidth / 2 - strip.value.clientWidth / 2 : 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  },
);
</script>

<template>
  <ol ref="strip" class="stops scroll">
    <li v-for="(stop, index) in networks.stops" :key="index" class="stops__item">
      <button type="button" class="stop" :class="{ 'stop--passed': index <= networks.currentStop }" :aria-pressed="index === networks.currentStop" @click="networks.goToStop(index)">
        <span class="stop__name ellipsis">{{ stop.name }}</span
        ><span class="stop__detail mono">{{ stop.detail }}</span>
      </button>
    </li>
  </ol>
</template>

<style scoped>
.stops {
  position: relative;
  display: flex;
  padding: 8px 2px 2px;
}

.stops__item {
  flex: 1 1 0;
  display: flex;
  align-items: center;
  min-width: var(--stop-width, 112px);
  max-width: 176px;
}

.stops__item + .stops__item::before {
  content: "";
  flex: none;
  width: var(--stop-gap, 20px);
  height: 2px;
  background: var(--control-edge);
}

.stop {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  height: var(--stop-height, 56px);
  padding: 0 12px;
  border-radius: var(--radius);
  background: var(--raised);
  color: var(--ink-soft);
}

.stop--passed {
  color: var(--ink);
}

.stop[aria-pressed="true"] {
  background: var(--selected);
  box-shadow: inset 0 0 0 2px var(--ink);
}

.stop__name {
  font-size: 14px;
  font-weight: 500;
  font-stretch: 92%;
  line-height: 18px;
}

.stop__detail {
  color: var(--ink-muted);
  font-size: 12px;
  line-height: 16px;
}

[aria-pressed="true"] .stop__detail {
  color: var(--ink-soft);
}
</style>
