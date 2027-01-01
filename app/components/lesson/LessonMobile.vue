<script setup lang="ts">
import type { LessonScene } from "@/lessons/types";
import { clamp } from "@/lib/math";

const { player } = defineProps<{ player: LessonPlayer; scene: LessonScene }>();

const TABS = [
  { value: "scene", label: "Play", icon: "play" },
  { value: "packet", label: "Message", icon: "message" },
  { value: "library", label: "Protocols", icon: "protocols" },
] as const;
const LINKS = [
  { to: "/cables/", label: "Cables", icon: "cables" },
  { to: "/networks/", label: "Networks", icon: "networks" },
] as const;

const view = computed(() => (player.view === "list" ? "scene" : player.view));
const packet = useOpenedPacket(player, { phone: true });

/** The scene is wider than the phone, so the camera follows the packet, or waits where the last one arrived. */
const camera = computed(() => {
  const last = player.arrived.at(-1);
  const focus = player.packet?.x ?? (!last || last.to === "Laptop" ? 150 : 600);
  return -clamp(focus - 195, 0, 394);
});
</script>

<template>
  <div class="lesson" :class="{ 'lesson--fixed': view === 'packet' }">
    <AppMobileHeader />
    <div class="lesson__address"><AppAddressBar @go="player.replay" /></div>
    <main class="lesson__main">
      <PacketMobileView v-if="view === 'packet'" :player="player" :packet="packet" />
      <section v-else-if="view === 'library'" class="lesson__library" aria-label="Library"><ProtocolPanel compact :current="player.lesson.tile" @play="player.replay" /></section>
      <template v-else>
        <div class="stage"><LessonScene class="stage__art" :player="player" :scene="scene" mobile :style="{ left: `${camera}px` }" /></div>
        <p class="stage__caption" role="status">{{ player.step.caption }}</p>
        <div class="lesson__controls">
          <LessonControls :player="player">
            <span class="lesson__clock mono">{{ player.elapsed }}<small> ms</small></span>
          </LessonControls>
          <LessonTimeline :player="player" compact />
        </div>
      </template>
    </main>
    <AppTabBar :model-value="view" :tabs="TABS" :links="LINKS" @update:model-value="player.setView" />
  </div>
</template>

<style scoped>
.lesson {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

/* The packet view scrolls inside, so that the meaning of a field stays on screen */
.lesson--fixed {
  height: max(100dvh, 780px);
}

.lesson__address {
  display: flex;
  padding: 4px 16px 8px;
  --address-height: 48px;
  --field-text: 16px;
}

.lesson__main {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  --button-height: 44px;
}

.lesson__library {
  padding: 8px 16px;
  --field-height: 44px;
  --field-text: 16px;
  --family-height: 44px;
  --play-height: 44px;
}

.lesson__controls {
  padding: 0 16px;
}

.lesson__clock {
  font-size: 20px;
  font-weight: 500;
}

.lesson__clock small {
  color: var(--ink-muted);
  font-size: 14px;
}

.stage {
  position: relative;
  height: 384px;
  overflow: hidden;
  background: var(--panel);
}

.stage__art {
  position: absolute;
  top: -14px;
  transition: left 0.25s ease-out;
}

/* Soft edges, where the scene goes on */
.stage::before,
.stage::after {
  content: "";
  position: absolute;
  z-index: 1;
  top: 0;
  bottom: 0;
  width: 14px;
  pointer-events: none;
}

.stage::before {
  left: 0;
  background: linear-gradient(to left, transparent, var(--panel));
}

.stage::after {
  right: 0;
  background: linear-gradient(to right, transparent, var(--panel));
}

.stage__caption {
  padding: 8px 16px 12px;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 32px;
  text-align: center;
  text-wrap: balance;
}
</style>
