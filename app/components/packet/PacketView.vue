<script setup lang="ts">
import { number } from "@/lib/format";
import { toneColor } from "@/lib/tone";

const { packet } = defineProps<{ packet: OpenedPacketView }>();

/** Tiny layers still get a visible sliver of the bar. */
const SMALLEST_SHARE = 0.02;
const stack = computed(() => packet.layers.map(({ name, summary, tone, isSealed }) => ({ name, summary, color: toneColor(isSealed ? "sealed" : tone) })));
const shares = computed(() => packet.layers.filter(({ length }) => length).map(({ length, tone }) => ({ size: Math.max(length, packet.packet.frame.length * SMALLEST_SHARE), color: toneColor(tone) })));
</script>

<template>
  <div class="packet">
    <div class="packet__columns">
      <section class="packet__layers" aria-label="Layers">
        <LayerStack class="packet__stack" :layers="stack" :selected="packet.layerIndex" :reserve="5" :row-height="54" @select="packet.selectLayer" />
        <div class="division">
          <div class="division__bar" aria-hidden="true"><span v-for="(share, index) in shares" :key="index" :style="{ flexGrow: share.size, background: share.color }" /></div>
          <p class="division__text">
            <span>Wrapping <b class="mono">{{ number(packet.wrapping.wrapping) }} B</b></span>
            <span>Content <b class="mono">{{ number(packet.wrapping.content) }} B</b></span>
          </p>
        </div>
      </section>
      <section class="packet__fields" aria-label="Fields in wire order">
        <div class="packet__layer">
          <span class="swatch swatch--large" aria-hidden="true" :style="{ '--tone': toneColor(packet.layer.tone) }" />
          <h3>{{ packet.layer.name }}</h3>
          <span class="packet__size mono">{{ packet.layer.sizeText }}</span>
          <span v-if="packet.layer.isSealed" class="packet__seal"><BaseIcon name="locked" :size="16" />Sealed</span>
          <span v-else-if="packet.layer.isOpened" class="packet__seal packet__seal--open"><BaseIcon name="unlocked" :size="16" />Opened</span>
        </div>
        <PacketFields :packet="packet" />
      </section>
      <section class="packet__details" aria-label="Meaning and bytes">
        <PacketMeaning :packet="packet" />
        <PacketBytes class="packet__bytes" :packet="packet" />
      </section>
    </div>
    <div class="packet__road scroll-row"><PacketStops :packet="packet" /><PacketChanges :packet="packet" /></div>
  </div>
</template>

<style scoped>
.packet {
  display: flex;
  flex-direction: column;
  min-height: 510px;
}

.packet__columns {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  padding: 14px 20px 12px;
}

.packet__layers {
  flex: none;
  display: flex;
  flex-direction: column;
  width: 264px;
}

.packet__stack {
  margin-top: 14px;
}

.packet__fields {
  flex: 1000 1 356px;
  min-width: 0;
}

.packet__layer {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 32px;
}

.packet__size {
  color: var(--ink-soft);
  font-size: 13px;
}

.packet__seal {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  color: var(--ink-soft);
  font-size: 13px;
}

.packet__seal--open {
  color: var(--tone-security);
}

.packet__details {
  flex: 1 0 296px;
  display: flex;
  flex-direction: column;
}

.packet__bytes {
  flex: 1 1 0;
  min-height: 176px;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
}

.packet__road {
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 56px;
  padding: 0 16px 0 8px;
  border-top: 1px solid var(--line);
}

.division {
  margin-top: auto;
  padding-bottom: 6px;
}

.division__bar {
  display: flex;
  gap: 2px;
  height: 10px;
}

.division__bar span {
  flex-basis: 0;
  border-radius: 2px;
}

.division__text {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  color: var(--ink-note);
  font-size: 13px;
  line-height: 18px;
}

.division__text b {
  color: var(--ink);
  font-weight: 400;
}
</style>
