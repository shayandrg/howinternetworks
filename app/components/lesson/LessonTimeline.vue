<script setup lang="ts">
import { isSkipped, isTravelling, totalTime } from "@/lessons/clock";
import { toneColor } from "@/lib/tone";

const { player } = defineProps<{ player: LessonPlayer; compact?: boolean }>();

const { lesson } = player;
const total = totalTime(lesson);
const lanes = lesson.lanes.map(({ name, family }) => ({ name, color: toneColor(family) }));
const steps = computed(() => lesson.steps.map((step) => ({ name: step.name, start: step.start / total, end: step.end / total, skipped: isSkipped(step, player.whatIf) })));
const clips = computed(() =>
  lesson.messages.map((message, index) => ({
    name: message.name,
    label: `Open message ${index + 1}, ${message.name}`,
    lane: message.lane,
    start: message.start / total,
    end: message.end / total,
    color: toneColor(message.family),
    state: steps.value[message.step]!.skipped ? ("skipped" as const) : player.time >= message.start ? ("reached" as const) : ("ahead" as const),
    current: isTravelling(message, player.time),
  })),
);
</script>

<template>
  <TimelineTrack :steps="steps" :lanes="lanes" :clips="clips" :progress="player.progress" :compact="compact" @step="player.goToStep($event)" @clip="player.selectMessage($event)" />
</template>
