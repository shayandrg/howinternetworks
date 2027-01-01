<script setup lang="ts">
import { clamp } from "@/lib/math";
import { SUBJECTS, type SubjectId } from "@/navigation";

const { player } = defineProps<{ player: TopicPlayer }>();

/** The drawing is shown smaller than life, and the camera follows the packet. */
const SCALE = 0.8;
const SCENE_WIDTH = 784 * SCALE;
const PHONE_WIDTH = 390;
const camera = computed(() => -clamp((player.packet?.x ?? 392) * SCALE - PHONE_WIDTH / 2, 0, SCENE_WIDTH - PHONE_WIDTH));

const subject = ref<SubjectId>(player.topic.subject);
const subjects = SUBJECTS.filter(({ id }) => id !== "protocols");
</script>

<template>
  <div class="topic">
    <AppMobileHeader dashboard-link />
    <main>
      <div class="topic__subjects scroll-row" role="group" aria-label="Subjects">
        <button v-for="entry in subjects" :key="entry.id" type="button" class="chip" :aria-pressed="entry.id === subject" @click="subject = entry.id">{{ entry.title }}</button>
      </div>
      <NavigationList class="topic__entries" :subject="subject" layout="row" />
      <div class="topic__stage"><TopicScene class="topic__art" :player="player" :style="{ transform: `translateX(${camera}px) scale(${SCALE})` }" /></div>
      <div class="topic__caption">
        <h1>{{ player.topic.title }}</h1>
        <p role="status">{{ player.step.caption }}</p>
      </div>
      <div class="topic__controls">
        <PlaybackKeys :playing="player.isPlaying" @previous="player.previous" @toggle="player.toggle" @next="player.next" />
        <span class="mono">{{ player.stepIndex + 1 }}/{{ player.topic.steps.length }}</span>
      </div>
      <TopicSteps class="topic__steps" :player="player" />
      <div class="topic__details">
        <p>{{ player.topic.line }}</p>
        <TopicFacts :facts="player.topic.facts" />
        <TopicSources :sources="player.topic.sources" />
      </div>
    </main>
  </div>
</template>

<style scoped>
.topic {
  --chip-height: 44px;
  --button-height: 44px;
  --step-height: 44px;
  --step-width: 152px;
}

.topic__subjects,
.topic__entries {
  gap: 6px;
  padding: 0 16px 8px;
}

.topic__stage {
  position: relative;
  height: 392px;
  overflow: hidden;
  background: var(--panel);
}

.topic__art {
  transform-origin: 0 0;
}

.topic__caption {
  padding: 12px 16px;
}

.topic__caption h1 {
  color: var(--ink-soft);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.topic__caption p {
  min-height: 56px;
  font-size: 22px;
  font-weight: 600;
  line-height: 28px;
}

.topic__controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px 12px;
  color: var(--ink-soft);
  font-size: 14px;
}

.topic__steps {
  padding: 0 16px 12px;
  scrollbar-width: none;
}

.topic__details {
  display: grid;
  gap: 14px;
  padding: 14px 16px;
  border-top: 1px solid var(--line);
}

.topic__details > p {
  color: var(--ink-soft);
  font-size: 15px;
  line-height: 22px;
}
</style>
