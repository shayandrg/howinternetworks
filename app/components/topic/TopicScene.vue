<script setup lang="ts">
import { toneColor } from "@/lib/tone";

/** The drawing of a topic. It stays the same through all steps, and each step fades what it is not about. */
const { player } = defineProps<{ player: TopicPlayer }>();
const art = useTemplateRef("art");

const lit = computed(() => new Set([...player.step.glow, ...player.step.moves.flatMap(({ path }) => path)]));
watch(
  [art, lit, () => player.scene],
  async () => {
    await nextTick();
    for (const part of art.value?.querySelectorAll<SVGGElement>("[data-object], [data-label], [data-plate]") ?? []) {
      const { object, label, plate } = part.dataset;
      part.classList.toggle("faded", lit.value.size > 0 && !lit.value.has(object ?? label ?? plate ?? ""));
    }
  },
  { immediate: true, flush: "post" },
);
</script>

<template>
  <div class="topic-scene" role="img" :aria-label="`${player.topic.title}: ${player.step.caption}`">
    <div v-if="player.hasFailed" class="topic-scene__message">
      <p>The scene did not load.</p>
      <button type="button" class="button" @click="player.reload">Try again</button>
    </div>
    <p v-else-if="!player.scene" class="topic-scene__message">Drawing the scene</p>
    <template v-else>
      <div ref="art" v-html="player.scene.svg" />
      <template v-if="player.packet">
        <svg class="topic-scene__trail" aria-hidden="true" viewBox="0 0 784 536"><path :d="player.packet.route" :style="{ stroke: toneColor(player.packet.tone) }" /></svg>
        <PacketMarker :x="player.packet.x" :y="player.packet.y" :color="toneColor(player.packet.tone)" :label="player.packet.label" />
      </template>
    </template>
  </div>
</template>

<style scoped>
.topic-scene {
  position: relative;
  width: 784px;
  height: 536px;
}

.topic-scene__message {
  position: absolute;
  inset: 200px 0 auto;
  display: grid;
  justify-items: center;
  gap: 10px;
  color: var(--ink-soft);
  font-size: 14px;
}

.topic-scene__trail {
  position: absolute;
  inset: 0;
  fill: none;
  opacity: 0.55;
  pointer-events: none;
  stroke-linecap: round;
  stroke-width: 3;
}

.topic-scene :deep(g) {
  transition: opacity 0.3s;
}

.topic-scene :deep(.faded) {
  opacity: 0.4;
}

.topic-scene :deep([data-label].faded) {
  opacity: 0.6;
}
</style>
