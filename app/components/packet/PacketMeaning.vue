<script setup lang="ts">
import { toneColor } from "@/lib/tone";

/** One field in plain words, with a picture of how its bytes carry the value. */
const { packet } = defineProps<{ packet: OpenedPacketView }>();

const NOTE_COLORS = { check: toneColor("security"), unlocked: toneColor("security"), eye: toneColor("transport"), locked: undefined };
const valueSize = computed(() => (packet.valueText.length > 40 ? "14px" : packet.valueText.length > 22 ? "16px" : "22px"));
</script>

<template>
  <div class="meaning" role="status" :style="{ '--tone': toneColor(packet.layer.tone) }">
    <div class="meaning__head">
      <h3>{{ packet.field.plain }}</h3>
      <span v-if="packet.field.example" class="meaning__example">Example</span>
    </div>
    <p class="meaning__name">{{ packet.field.name }}<span>{{ packet.position }}</span></p>
    <p class="meaning__value mono" :style="{ fontSize: valueSize }">{{ packet.valueText }}</p>
    <p v-if="packet.field.was !== null" class="meaning__was">
      was <s class="mono">{{ packet.field.was }}</s>
    </p>
    <p class="meaning__why">{{ packet.field.why }}</p>
    <div v-if="packet.boxes.length" class="boxes" aria-hidden="true">
      <span v-for="(box, index) in packet.boxes" :key="index" class="box mono" :class="`box--${box.style}`" :style="{ flexGrow: box.width }"
        >{{ box.text }}<small v-if="box.caption" class="box__caption">{{ box.caption }}</small></span
      >
    </div>
    <template v-if="packet.field.ttl">
      <div class="hops" aria-hidden="true"><div class="hops__left" :style="{ width: `${(packet.field.ttl / 64) * 100}%` }" /></div>
      <p class="hops__text">{{ packet.routersText }}</p>
    </template>
    <p v-if="packet.note" class="meaning__note"><BaseIcon :name="packet.note.icon" :size="18" :style="{ color: NOTE_COLORS[packet.note.icon] }" />{{ packet.note.text }}</p>
  </div>
</template>

<style scoped>
.meaning {
  min-height: var(--meaning-height, 196px);
}

.meaning__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  line-height: 24px;
}

.meaning__example {
  flex: none;
  padding: 0 6px;
  border-radius: 4px;
  background: var(--selected);
  color: var(--ink-soft);
  font-size: 12px;
  line-height: 18px;
}

.meaning__name {
  color: var(--ink-note);
  font-size: 13px;
  line-height: 18px;
}

.meaning__name span {
  margin-left: 10px;
}

.meaning__value {
  margin: 8px 0 2px;
  font-weight: 500;
  line-height: 28px;
  overflow-wrap: anywhere;
}

.meaning__was {
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}

.meaning__why {
  margin-top: 2px;
  color: var(--ink-soft);
  font-size: 15px;
  line-height: 21px;
}

.meaning__note {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  font-size: 14px;
  line-height: 20px;
}

.boxes {
  display: flex;
  gap: 3px;
  margin-top: 12px;
}

.box {
  flex: 1 0 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 28px;
  padding: 4px 0;
  border-radius: 5px;
  background: var(--line);
  font-size: 13px;
  line-height: 16px;
}

.box__caption {
  color: var(--ink-note);
  font-family: var(--font-sans);
  font-size: 12px;
  line-height: 14px;
  white-space: nowrap;
}

.box--dim {
  background: var(--raised);
  color: var(--ink-muted);
}

.box--bare {
  background: none;
}

.box--lit {
  background: var(--tone);
  color: var(--ink-inverse);
}

.box--lit .box__caption {
  color: inherit;
}

.hops {
  height: 8px;
  margin-top: 14px;
  overflow: hidden;
  border-radius: 4px;
  background: var(--selected);
}

.hops__left {
  height: 100%;
  background: var(--tone);
}

.hops__text {
  margin-top: 6px;
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 18px;
}
</style>
