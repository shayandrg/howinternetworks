<script setup lang="ts">
import { toneColor } from "@/lib/tone";

/** The fields of one layer, in the order they travel. */
defineProps<{ packet: OpenedPacketView; compact?: boolean }>();
</script>

<template>
  <div class="fields" :class="{ 'fields--compact': compact }" role="group" aria-label="Fields" :style="{ '--tone': toneColor(packet.layer.tone), '--field-size': `${packet.fieldHeight}px` }">
    <div v-for="(row, index) in packet.fieldRows" :key="index" class="fields__row">
      <button
        v-for="field in row"
        :key="field.id"
        type="button"
        class="field"
        :class="{ 'field--selected': field === packet.field, 'field--sealed': field.kind === 'sealed', 'field--whole': packet.isStandIn(field), 'field--changed': field.was !== null }"
        :style="{ flexGrow: compact ? 1 : field.width }"
        :aria-pressed="field === packet.field"
        @click="packet.selectField(field.id)"
      >
        <span class="field__head"
          ><span class="ellipsis">{{ field.name }}</span
          ><span v-if="field.was !== null" class="field__was">{{ packet.wasText(field.was) }}</span></span
        >
        <span class="field__value mono ellipsis">{{ field.value || "\u00a0" }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.fields {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fields__row {
  display: flex;
  gap: 4px;
}

.field {
  flex: 1 0 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  height: var(--field-size);
  padding: 0 10px;
  border-radius: var(--radius-small);
  background: var(--raised);
  color: var(--ink);
}

.field__head {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  color: var(--ink-note);
  font-size: 12px;
  line-height: 15px;
}

.field__was {
  flex: none;
  white-space: nowrap;
}

.field__value {
  font-size: 14px;
  line-height: 18px;
}

.field--sealed {
  background: repeating-linear-gradient(135deg, var(--line) 0 6px, var(--raised) 6px 12px);
}

.field--changed {
  box-shadow: inset 0 0 0 1.5px var(--tone);
}

.field--selected {
  background: var(--tone);
  box-shadow: none;
  color: var(--ink-inverse);
}

.field--selected .field__head {
  color: inherit;
}

/* Stands for a whole locked layer, so it keeps its pattern even when selected */
.field--whole {
  height: 132px;
  background: repeating-linear-gradient(135deg, var(--line) 0 6px, var(--raised) 6px 12px);
  box-shadow: inset 0 0 0 2px var(--ink-muted);
  color: var(--ink);
}

.fields--compact .field {
  padding: 0 8px;
}

.fields--compact .field__value {
  font-size: 13px;
}
</style>
