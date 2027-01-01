<script setup lang="ts">
/** Steps along the top, lanes below them, and a playhead. Positions are shares of the whole, from 0 to 1. */
export interface TimelineStep {
  name: string;
  start: number;
  end: number;
  skipped?: boolean;
}

export interface TimelineLane {
  name: string;
  color: string;
}

export interface TimelineClip {
  name: string;
  label: string;
  lane: number;
  start: number;
  end: number;
  color: string;
  state: "ahead" | "reached" | "skipped";
  current: boolean;
}

const { steps, progress } = defineProps<{ steps: TimelineStep[]; lanes: TimelineLane[]; clips: TimelineClip[]; progress: number; compact?: boolean }>();
defineEmits<{ step: [index: number]; clip: [index: number] }>();

const percent = (share: number) => `${(share * 100).toFixed(2)}%`;
const filled = ({ start, end, skipped }: TimelineStep) => (skipped ? 0 : Math.min(1, Math.max(0, (progress - start) / (end - start))));
const isCurrent = ({ start, end }: TimelineStep, index: number) => progress >= start && (progress < end || index === steps.length - 1);
</script>

<template>
  <div class="track scroll" :class="{ 'track--compact': compact }" :style="{ '--lanes': lanes.length }">
    <div class="track__body">
      <div class="track__lanes">
        <div v-for="lane in lanes" :key="lane.name" class="lane lane--name" :style="{ '--tone': lane.color }"><span class="swatch" aria-hidden="true" />{{ lane.name }}</div>
      </div>
      <div class="track__time">
        <div class="track__ruler">
          <button
            v-for="(step, index) in steps"
            :key="step.name"
            type="button"
            class="step"
            :class="{ 'step--current': isCurrent(step, index), 'step--started': filled(step) > 0, 'step--skipped': step.skipped }"
            :style="{ left: percent(step.start), width: `calc(${percent(step.end - step.start)} - 2px)` }"
            :aria-label="`Go to step ${index + 1}, ${step.name}`"
            :aria-current="isCurrent(step, index) ? 'step' : undefined"
            @click="$emit('step', index)"
          >
            <span class="step__fill" aria-hidden="true" :style="{ width: percent(filled(step)) }" /><span class="step__name">{{ step.name }}</span>
          </button>
        </div>
        <div class="track__grid">
          <div v-for="step in steps.slice(1)" :key="step.name" class="track__line" aria-hidden="true" :style="{ left: percent(step.start) }" />
          <div v-for="lane in lanes" :key="lane.name" class="lane" />
          <button
            v-for="(clip, index) in clips"
            :key="index"
            type="button"
            class="clip"
            :class="[`clip--${clip.state}`, { 'clip--current': clip.current }]"
            :style="{ '--tone': clip.color, '--lane': clip.lane, left: percent(clip.start), width: percent(clip.end - clip.start) }"
            :aria-label="clip.label"
            @click="$emit('clip', index)"
          >
            {{ compact ? "" : clip.name }}
          </button>
        </div>
        <div class="playhead" aria-hidden="true" :style="{ left: percent(progress) }" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.track {
  --lane-height: calc(128px / var(--lanes));
  --clip-height: calc(var(--lane-height) * 0.75);

  overflow-y: hidden;
}

.track__body {
  display: flex;
  gap: 12px;
  min-width: 880px;
}

.track__lanes {
  flex: none;
  width: 72px;
  padding-top: 40px;
}

.track__time {
  position: relative;
  flex: 1;
  min-width: 0;
}

.track__ruler {
  position: relative;
  height: 32px;
  margin-bottom: 8px;
}

.track__grid {
  position: relative;
}

.track__line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  margin-left: -1.5px;
  background: var(--line);
}

.lane {
  height: var(--lane-height);
  border-top: 1px solid var(--line);
}

.lane--name {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--ink-soft);
  font-size: 13px;
  font-weight: 500;
}

.step {
  position: absolute;
  top: 0;
  height: 32px;
  overflow: hidden;
  border-radius: var(--radius-small);
  background: var(--raised);
  color: var(--ink-muted);
}

.step--started {
  color: var(--ink-soft);
}

.step--current {
  color: var(--ink);
}

.step--skipped {
  color: var(--control-edge);
  text-decoration: line-through;
}

.step__fill {
  position: absolute;
  inset: 0 auto 0 0;
  background: var(--progress);
}

.step__name {
  position: relative;
  padding-left: 10px;
  font-size: 14px;
  font-weight: 500;
  font-stretch: 92%;
  white-space: nowrap;
}

.clip {
  position: absolute;
  z-index: 1;
  top: calc(var(--lane) * var(--lane-height) + (var(--lane-height) - var(--clip-height)) / 2);
  height: var(--clip-height);
  overflow: hidden;
  border-radius: 5px;
  background: color-mix(in srgb, var(--tone) 22%, var(--panel));
  color: var(--tone);
  font-size: 12.5px;
  font-weight: 600;
  font-stretch: 78%;
  line-height: var(--clip-height);
  text-align: center;
  white-space: nowrap;
}

.clip--reached {
  background: var(--tone);
  color: var(--ink-inverse);
}

.clip--skipped {
  background: var(--raised);
  color: var(--control-edge);
}

.clip--current {
  box-shadow: 0 0 0 2px var(--ink);
}

.playhead {
  position: absolute;
  top: 32px;
  bottom: 0;
  width: 2px;
  margin-left: -1px;
  background: var(--ink);
  pointer-events: none;
}

.playhead::before {
  content: "";
  position: absolute;
  top: 0;
  left: -5px;
  width: 12px;
  height: 7px;
  border-radius: 2px 2px 6px 6px;
  background: var(--ink);
}

.track--compact {
  --lane-height: 28px;
  --clip-height: 26px;

  overflow: visible;
}

.track--compact .track__body {
  min-width: 0;
}

.track--compact .track__lanes {
  width: auto;
}

.track--compact .step {
  text-align: center;
}

.track--compact .step__name {
  padding: 0;
  font-size: 12px;
  font-stretch: 78%;
}
</style>
