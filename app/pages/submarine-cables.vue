<script setup lang="ts">
import { CABLE_LAYERS, CAPTIONS, SOURCE, WHOLE_CABLE } from "@/cables/anatomy";

useHead({ title: "Inside a sea cable" });
useSeoMeta({ description: "Peel a deep-sea cable, layer by layer, down to the glass that carries the internet." });

const STEP_TIME = 2400;
const steps = [WHOLE_CABLE, ...CABLE_LAYERS];
const player = useStepPlayer(steps.length, STEP_TIME, { step: 5, offset: 900 });

const share = (index: number) => index / steps.length;
const timelineSteps = steps.map(({ name }, index) => ({ name, start: share(index), end: share(index + 1) }));
const lanes = CABLE_LAYERS.map(({ name, color }) => ({ name, color }));
const clips = computed(() =>
  CABLE_LAYERS.map(({ name, purpose, color }, index) => ({
    name: purpose,
    label: `${name}: ${purpose.toLowerCase()}`,
    lane: index,
    start: share(index + 1) + 0.003,
    end: share(index + 2) - 0.003,
    color,
    state: player.stepIndex > index ? ("reached" as const) : ("ahead" as const),
    current: player.stepIndex === index + 1,
  })),
);
const stack = computed(() =>
  CABLE_LAYERS.map(({ name, material, color }, index) => ({ name, summary: material, color, state: player.stepIndex > index + 1 ? ("passed" as const) : player.stepIndex < index + 1 ? ("ahead" as const) : undefined })),
);
</script>

<template>
  <AppFrame active="hardware" @go="navigateTo('/')">
    <template #library><SubjectPanel subject="hardware" /></template>
    <main class="sea">
      <div class="sea__top">
        <section class="stage panel" aria-label="Scene">
          <div class="stage__bar">
            <BaseStat value="25" unit="mm" label="Width" />
            <BaseStat value="1.4" unit="t" label="Per kilometre" />
            <BaseStat value="~200" label="Faults a year, worldwide" />
            <BaseStat :value="`${player.stepIndex}/${CABLE_LAYERS.length}`" label="Layers peeled" />
          </div>
          <div class="stage__scene">
            <CableAnatomy class="stage__art" :peeled="player.stepIndex" :time="player.time" />
            <p class="stage__caption" role="status">{{ CAPTIONS[player.stepIndex] }}</p>
          </div>
        </section>
        <section class="layers panel" aria-label="Layers">
          <h1>Sea cable</h1>
          <p class="layers__kind">Deep-sea section</p>
          <LayerStack class="layers__stack" :layers="stack" :selected="player.stepIndex - 1" @select="player.goToStep($event + 1)" />
          <dl class="layers__facts">
            <div v-for="fact in steps[player.stepIndex]!.facts" :key="fact.label">
              <dt>{{ fact.label }}</dt>
              <dd>{{ fact.value }}</dd>
            </div>
          </dl>
          <a class="layers__source" :href="SOURCE.url">Source: {{ SOURCE.label }}</a>
        </section>
      </div>
      <section class="dock panel" aria-label="Timeline">
        <PlaybackKeys class="dock__keys" :playing="player.isPlaying" @previous="player.previous" @toggle="player.toggle" @next="player.next" />
        <TimelineTrack :steps="timelineSteps" :lanes="lanes" :clips="clips" :progress="player.progress" @step="player.goToStep($event)" @clip="player.goToStep($event + 1)" />
      </section>
    </main>
  </AppFrame>
</template>

<style scoped>
.sea {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sea__top {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.stage {
  flex: 1000 1 600px;
  min-width: 0;
  overflow: hidden;
}

.stage__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 32px;
  min-height: 64px;
  padding: 8px 12px 8px 20px;
  border-bottom: 1px solid var(--line);
}

.stage__scene {
  position: relative;
  height: 510px;
  overflow: hidden;
}

.stage__art {
  position: absolute;
  top: 0;
  left: 50%;
  margin-left: -392px;
}

.stage__caption {
  position: absolute;
  right: 24px;
  bottom: 24px;
  left: 24px;
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 32px;
  text-align: center;
}

.layers {
  flex: 1 0 300px;
  display: flex;
  flex-direction: column;
  padding: 12px 16px;
}

.layers h1 {
  font-size: 20px;
  line-height: 40px;
}

.layers__kind {
  margin-top: 2px;
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 20px;
}

.layers__stack {
  flex: none;
  margin-top: 14px;
}

.layers__facts {
  padding-top: 8px;
  border-top: 1px solid var(--line);
}

.layers__facts > div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 0;
  font-size: 14px;
  line-height: 20px;
}

.layers__facts dt {
  color: var(--ink-muted);
}

.layers__source {
  margin-top: auto;
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 32px;
}

.dock {
  flex: 1;
  padding: 12px 16px;
}

.dock__keys {
  margin-bottom: 14px;
}
</style>
