<script setup lang="ts">
import { toneColor } from "@/lib/tone";

defineProps<{ player: LessonPlayer; packet: OpenedPacketView }>();
</script>

<template>
  <section class="packet" aria-label="Message">
    <div class="packet__head">
      <div class="packet__name">
        <h2 class="packet__title"><span class="swatch swatch--large" aria-hidden="true" :style="{ '--tone': toneColor(player.message.family) }" />{{ player.message.name }}</h2>
        <p class="packet__words ellipsis">“{{ packet.packet.says }}”</p>
      </div>
      <PacketMessagePager :player="player" />
    </div>
    <div class="packet__meta">
      <PacketEnds :player="player" />
      <span class="mono">{{ packet.size }} B</span>
      <BasePager v-if="packet.packet.parts > 1" label="Packet" :text="`Part ${packet.part + 1}/${packet.packet.parts}`" @previous="packet.previousPart" @next="packet.nextPart" />
      <BaseSwitch v-if="packet.packet.locked" label="Spy view" :model-value="player.isSpying" @update:model-value="player.setSpying" />
    </div>
    <div class="packet__layers" role="group" aria-label="Layers">
      <button v-for="(layer, index) in packet.layers" :key="index" type="button" class="chip packet__layer" :aria-pressed="index === packet.layerIndex" @click="packet.selectLayer(index)">
        <span class="swatch" aria-hidden="true" :style="{ '--tone': toneColor(layer.isSealed ? 'sealed' : layer.tone) }" />{{ layer.name }}
      </button>
    </div>
    <div class="packet__body">
      <PacketFields :packet="packet" compact />
      <PacketBytes class="packet__bytes" :packet="packet" />
    </div>
    <PacketMeaning class="packet__meaning" :packet="packet" />
    <PacketStops class="packet__road scroll-row" :packet="packet" />
    <PacketChanges v-if="packet.changes.length" class="packet__road scroll-row" :packet="packet" />
  </section>
</template>

<style scoped>
.packet {
  display: flex;
  flex-direction: column;
  height: 100%;
  --pager-size: 44px;
  --switch-height: 44px;
  --chip-height: 44px;
  --meaning-height: 195px;
}

.packet > * {
  flex: none;
}

.packet__head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
}

.packet__name {
  flex: 1;
  min-width: 0;
}

.packet__title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  line-height: 24px;
  white-space: nowrap;
}

.packet__words {
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 20px;
}

.packet__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0 12px;
  padding: 0 16px 8px;
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 20px;
}

.packet__layers {
  display: flex;
  gap: 4px;
  padding: 0 16px 8px;
}

.packet__layer {
  flex: 1 1 auto;
  justify-content: center;
  gap: 6px;
  min-width: 0;
  padding: 0;
  font-stretch: 90%;
}

.packet__body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 16px 12px;
}

.packet__bytes {
  max-height: 240px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}

.packet__meaning {
  padding: 12px 16px 14px;
  border-top: 1px solid var(--line);
  background: var(--panel);
}

.packet__road {
  padding: 8px 16px 4px;
}

.packet__road + .packet__road {
  padding: 0 16px 8px;
}
</style>
