<script setup lang="ts">
import { isSkipped } from "@/lessons/clock";
import { toneColor } from "@/lib/tone";

const { player } = defineProps<{ player: LessonPlayer }>();

/** Rough width of the bar, to decide which pieces have room for words. */
const BAR_WIDTH = 280;
const parts = player.lesson.steps.filter((step) => step.cost);
const total = parts.reduce((sum, step) => sum + step.waitMs, 0);

const pieces = parts.map((step) => {
  const width = (BAR_WIDTH * step.waitMs) / total;
  const { label, tone } = step.cost!;
  return { step, color: toneColor(tone), label: width >= label.length * 5.6 + 22 ? label : "", showTime: step.waitMs >= 8 && width >= 18 };
});
const wait = computed(() => parts.reduce((sum, step) => sum + (isSkipped(step, player.whatIf) ? 0 : step.waitMs), 0));
</script>

<template>
  <div class="wait">
    <div class="wait__bar">
      <div v-for="{ step, color, label, showTime } in pieces" :key="step.name" class="wait__piece" :style="{ flexGrow: isSkipped(step, player.whatIf) ? 0 : step.waitMs, background: color }">
        <span v-if="label">{{ label }}</span><span v-if="showTime">{{ step.waitMs }}</span>
      </div>
    </div>
    <p class="wait__text">Where {{ wait }} ms go</p>
  </div>
</template>

<style scoped>
.wait {
  flex: 1 1 130px;
  min-width: 0;
}

.wait__bar {
  display: flex;
  gap: 2px;
  height: 24px;
  overflow: hidden;
  border-radius: var(--radius-small);
}

/* When only one of the two words fits, the number wraps out of sight */
.wait__piece {
  flex: 0 1 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  column-gap: 4px;
  min-width: 0;
  overflow: hidden;
  color: var(--ink-inverse);
  font-size: 12px;
  font-weight: 600;
  font-stretch: 80%;
  line-height: 24px;
  white-space: nowrap;
}

.wait__text {
  margin-top: 2px;
  color: var(--ink-muted);
  font-size: 13px;
  line-height: 16px;
}
</style>
