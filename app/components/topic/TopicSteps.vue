<script setup lang="ts">
import type { TopicMove } from "@/topics/types";
import { toneColor } from "@/lib/tone";

defineProps<{ player: TopicPlayer }>();

/** More messages than this would make the page scroll. */
const CHIP_LIMIT = 3;
const shownMoves = (moves: TopicMove[]) => (moves.length > CHIP_LIMIT ? moves.slice(0, CHIP_LIMIT - 1) : moves);
</script>

<template>
  <ol class="steps scroll">
    <li v-for="(step, index) in player.topic.steps" :key="index" class="step">
      <button type="button" class="step__button" :class="{ 'step__button--passed': index < player.stepIndex, 'step__button--current': index === player.stepIndex }" :aria-current="index === player.stepIndex ? 'step' : undefined" @click="player.goToStep(index)">
        <span class="step__fill" aria-hidden="true" :style="{ width: `${player.progressOf(index) * 100}%` }" />
        <span class="step__name ellipsis">{{ step.name }}</span>
      </button>
      <div v-if="step.moves.length" class="step__moves">
        <span v-for="(move, at) in shownMoves(step.moves)" :key="at" class="move" :class="{ 'move--started': player.hasStarted(index, at) }" :style="{ '--tone': toneColor(move.tone) }">{{ move.label }}</span>
        <span v-if="step.moves.length > CHIP_LIMIT" class="move move--more">+{{ step.moves.length - CHIP_LIMIT + 1 }}</span>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.steps {
  display: flex;
  gap: 4px;
  padding: 2px 0;
}

.step {
  flex: 1 0 var(--step-width, 130px);
  min-width: 0;
}

.step__button {
  position: relative;
  width: 100%;
  height: var(--step-height, 32px);
  overflow: hidden;
  border-radius: var(--radius-small);
  background: var(--raised);
  color: var(--ink-muted);
}

.step__button--passed {
  color: var(--ink-soft);
}

.step__button--current {
  color: var(--ink);
}

.step__fill {
  position: absolute;
  inset: 0 auto 0 0;
  background: var(--progress);
}

.step__name {
  position: relative;
  display: block;
  padding: 0 10px;
  font-size: 14px;
  font-weight: 500;
}

.step__moves {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 8px;
}

.move {
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--tone) 22%, var(--panel));
  color: var(--tone);
  font-size: 12.5px;
  font-weight: 600;
  font-stretch: 84%;
  line-height: 24px;
  white-space: nowrap;
}

.move--started {
  background: var(--tone);
  color: var(--ink-inverse);
}

.move--more {
  background: var(--selected);
  color: var(--ink-soft);
}
</style>
