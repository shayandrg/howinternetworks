<script setup lang="ts">
import type { LessonScene } from "@/lessons/types";
import { toneColor } from "@/lib/tone";

const { player, scene } = defineProps<{ player: LessonPlayer; scene: LessonScene; mobile?: boolean }>();

const packetColor = computed(() => (player.packet ? toneColor(player.packet.lostness ? "lost" : player.packet.message.family) : ""));
const isActive = (id: string | null) => !id || player.step.activeObjects.includes(id);
const px = (values: Record<string, number>) => Object.fromEntries(Object.entries(values).map(([key, value]) => [key, `${value}px`]));
</script>

<template>
  <div class="lesson-scene">
    <svg v-for="(object, index) in scene.objects" :key="index" class="lesson-scene__object" :class="{ 'lesson-scene__object--resting': !isActive(object.id) }" aria-hidden="true" viewBox="0 0 784 536" v-html="object.svg" />
    <LaptopScreen :text="player.step.screen" :style="px(scene.screen)" />
    <div v-for="label in (mobile && scene.mobileLabels) || scene.labels" :key="label.name" class="lesson-scene__label" :style="{ ...px({ left: label.left, top: label.top, width: label.width }), textAlign: label.align }">
      {{ label.name }}<span v-if="label.detail" class="lesson-scene__detail mono">{{ label.detail }}</span>
    </div>
    <template v-if="player.packet">
      <svg class="lesson-scene__object" aria-hidden="true" viewBox="0 0 784 536" fill="none" :stroke="packetColor" :opacity="1 - player.packet.lostness">
        <path :d="player.packet.route" stroke-width="2" stroke-opacity=".5" />
        <path :d="player.packet.route" stroke-width="5" stroke-linecap="round" :stroke-dasharray="player.packet.trailDash" :stroke-dashoffset="player.packet.trailOffset" />
      </svg>
      <PacketMarker :x="player.packet.x" :y="player.packet.y" :color="packetColor" :label="player.packet.lostness ? 'Lost' : player.packet.message.name" :locked="player.packet.message.sealed && !player.whatIf.plain" />
    </template>
  </div>
</template>

<style scoped>
.lesson-scene {
  position: relative;
  width: 784px;
  height: 536px;
}

.lesson-scene__object {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transition: filter 0.3s;
}

.lesson-scene__object--resting {
  filter: brightness(0.5);
}

.lesson-scene__label {
  position: absolute;
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.lesson-scene__detail {
  display: block;
  color: var(--ink-muted);
  font-size: 12px;
  font-weight: 400;
}
</style>
