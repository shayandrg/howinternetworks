<script setup lang="ts">
/** The links between both ends. The travelled part of the road is lit. */
const { packet } = defineProps<{ packet: OpenedPacketView }>();
const isPassed = (stop: number) => (packet.packet.outbound ? stop <= packet.stop : stop >= packet.stop);
const isRoadPassed = (stop: number) => (packet.packet.outbound ? stop <= packet.stop : stop > packet.stop);
</script>

<template>
  <div class="stops" role="group" aria-label="Where on the way">
    <template v-for="(name, stop) in packet.packet.stops" :key="name">
      <span v-if="stop" class="stops__road" :class="{ 'stops__road--passed': isRoadPassed(stop) }" aria-hidden="true" />
      <button type="button" class="chip stops__stop" :class="{ 'stops__stop--passed': isPassed(stop) }" :aria-pressed="stop === packet.stop" @click="packet.selectStop(stop)"><BaseCube v-if="stop === packet.stop" :size="18" />{{ name }}</button>
    </template>
  </div>
</template>

<style scoped>
.stops {
  display: flex;
  align-items: center;
}

.stops__road {
  flex: none;
  width: 20px;
  height: 2px;
  background: #4a5059;
}

.stops__road--passed {
  background: var(--ink);
}

.stops__stop:not([aria-pressed="true"]) {
  background: none;
  color: var(--ink-muted);
}

.stops__stop--passed:not([aria-pressed="true"]) {
  color: var(--ink-soft);
}
</style>
