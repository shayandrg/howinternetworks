<script setup lang="ts">
/** What the routers changed on the way. Each button steps through its fields. */
defineProps<{ packet: OpenedPacketView }>();
</script>

<template>
  <div class="changes" role="group" aria-label="Changed on the way">
    <template v-if="packet.changes.length">
      <span class="changes__label">Changed</span>
      <button v-for="group in packet.changes" :key="group.name" type="button" class="chip" :aria-pressed="group.isSelected" @click="group.showNext">{{ group.name }}</button>
    </template>
    <span v-else class="changes__label">Exactly as it was sent</span>
  </div>
</template>

<style scoped>
.changes {
  display: flex;
  align-items: center;
  gap: 4px;
}

.changes__label {
  flex: none;
  margin-right: 6px;
  color: var(--ink-note);
  font-size: 14px;
}
</style>
