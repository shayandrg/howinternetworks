<script setup lang="ts">
import { toneColor } from "@/lib/tone";

/** The messages of this step, around the one that travels now. */
const { player } = defineProps<{ player: TopicPlayer }>();

const SHOWN = 3;
const first = computed(() => Math.max(0, Math.min(player.moveIndex - 1, player.step.moves.length - SHOWN)));
const moves = computed(() => player.step.moves.slice(first.value, first.value + SHOWN));
</script>

<template>
  <ol v-if="moves.length" class="moves">
    <li v-for="(move, index) in moves" :key="first + index" class="move" :class="{ 'move--current': first + index === player.moveIndex }" :style="{ '--tone': toneColor(move.tone) }">
      <span class="swatch swatch--large move__swatch" aria-hidden="true" />
      <div class="move__text">
        <p class="move__label">{{ move.label }}</p>
        <p class="move__ends">{{ player.nameOf(move.path[0]!) }}<BaseIcon name="arrow" :size="14" />{{ player.nameOf(move.path.at(-1)!) }}</p>
      </div>
    </li>
  </ol>
  <p v-else class="moves__none">Nothing travels here. Look at what is lit.</p>
</template>

<style scoped>
.moves {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.move {
  display: flex;
  gap: 10px;
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 20px;
}

.move--current {
  color: var(--ink);
}

.move__swatch {
  margin-top: 5px;
}

.move__text {
  min-width: 0;
}

.move__label {
  font-weight: 600;
}

.move__ends {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 6px;
  color: var(--ink-note);
  font-size: 13px;
}

.moves__none {
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 20px;
}
</style>
