<script setup lang="ts">
import type { DumpRow } from "@/packets/explain";
import { toneColor } from "@/lib/tone";

/** Every byte of the frame. The bytes of the chosen field are lit and kept in view. */
const { packet } = defineProps<{ packet: OpenedPacketView }>();

const ROW_HEIGHT = 20;
const ROWS_ABOVE = 3;
const list = useTemplateRef("list");

const isLit = (at: number) => at >= packet.field.offset && at < packet.field.offset + packet.field.length;
type Cell = Extract<DumpRow, { kind: "bytes" }>["cells"][number];
const edges = (cells: Cell[], index: number) => ({
  "byte--first": index === 0 || !isLit(cells[index]!.at - 1),
  "byte--last": index === cells.length - 1 || !isLit(cells[index]!.at + 1),
});
const color = (layer: number) => toneColor(packet.layers[layer]!.tone);

watch(
  [() => packet.field.id, () => packet.packet],
  async () => {
    await nextTick();
    const row = packet.dump.findIndex((entry) => entry.kind === "bytes" && entry.cells.some(({ at }) => isLit(at)));
    if (list.value) list.value.scrollTop = Math.max(0, (row - ROWS_ABOVE) * ROW_HEIGHT);
  },
  { immediate: true },
);
</script>

<template>
  <!-- Mouse only: the same fields are reachable by keyboard in the field list -->
  <div ref="list" class="dump scroll mono" role="group" aria-label="Bytes" :style="{ '--lit': toneColor(packet.layer.tone) }">
    <template v-for="(row, index) in packet.dump" :key="index">
      <div v-if="row.kind === 'bytes'" class="dump__row">
        <span class="dump__offset">{{ row.offset }}</span>
        <button v-for="(cell, at) in row.cells" :key="cell.at" type="button" tabindex="-1" class="byte" :class="isLit(cell.at) && ['byte--lit', edges(row.cells, at)]" :style="{ color: isLit(cell.at) ? undefined : color(cell.layer) }" @click="packet.selectField(cell.field.id, cell.layer)">{{ cell.text }}</button>
        <span class="dump__text">{{ row.text }}</span>
      </div>
      <button v-else type="button" tabindex="-1" class="dump__gap" :class="{ 'dump__gap--lit': row.owner.field === packet.field }" @click="packet.selectField(row.owner.field.id, row.owner.layer)">{{ row.text }}</button>
    </template>
  </div>
</template>

<style scoped>
.dump {
  overflow-x: hidden;
  font-size: 12.5px;
  line-height: 20px;
}

.dump__row {
  display: flex;
  height: 20px;
}

.dump__offset {
  flex: none;
  width: 40px;
  color: var(--ink-muted);
}

.dump__text {
  margin-left: 12px;
  color: var(--ink-note);
  white-space: pre;
}

.byte {
  flex: none;
  width: 21px;
  text-align: center;
}

.byte--lit {
  background: var(--lit);
  color: var(--ink-inverse);
}

.byte--first {
  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;
}

.byte--last {
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
}

.dump__gap {
  display: block;
  height: 20px;
  padding-left: 40px;
  color: var(--ink-note);
}

.dump__gap--lit {
  color: var(--lit);
}
</style>
