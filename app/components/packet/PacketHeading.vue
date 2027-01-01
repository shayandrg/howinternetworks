<script setup lang="ts">
import { toneColor } from "@/lib/tone";

defineProps<{ player: LessonPlayer; packet: OpenedPacketView }>();
</script>

<template>
  <div class="heading">
    <h2 class="heading__title">
      <span class="swatch swatch--large" aria-hidden="true" :style="{ '--tone': toneColor(player.message.family) }" />{{ player.message.name }}<span class="heading__words ellipsis">“{{ packet.packet.says }}”</span>
    </h2>
    <div class="heading__meta"><PacketEnds :player="player" /><span class="mono">{{ packet.size }} B</span></div>
  </div>
  <BasePager v-if="packet.packet.parts > 1" label="Packet" :text="`Part ${packet.part + 1}/${packet.packet.parts}`" @previous="packet.previousPart" @next="packet.nextPart" />
  <BaseSwitch v-if="packet.packet.locked" label="Spy view" :model-value="player.isSpying" @update:model-value="player.setSpying" />
  <PacketMessagePager :player="player" />
</template>

<style scoped>
.heading {
  flex: 1 1 260px;
  min-width: 0;
}

.heading__title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  line-height: 26px;
  white-space: nowrap;
}

.heading__words {
  color: var(--ink-soft);
  font-size: 16px;
  font-weight: 400;
}

.heading__meta {
  display: flex;
  gap: 16px;
  padding-left: 20px;
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 20px;
}

.heading__meta .mono {
  font-size: 13px;
}
</style>
