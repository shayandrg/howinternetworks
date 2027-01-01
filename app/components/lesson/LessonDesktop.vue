<script setup lang="ts">
import type { LessonScene } from "@/lessons/types";

const { player } = defineProps<{ player: LessonPlayer; scene: LessonScene }>();

const VIEWS = [
  { value: "scene", label: "Scene" },
  { value: "list", label: "List" },
  { value: "packet", label: "Packet" },
] as const;

const view = computed(() => (player.view === "library" ? "scene" : player.view));
const dataMoved = computed(() => (player.dataMoved < 1000 ? { value: player.dataMoved, unit: "B" } : { value: (player.dataMoved / 1000).toFixed(1), unit: "kB" }));
const packet = useOpenedPacket(player);
</script>

<template>
  <AppFrame active="protocols" @go="player.replay">
    <template #library>
      <section class="library panel" aria-label="Library"><ProtocolPanel :current="player.lesson.tile" @play="player.replay" /></section>
    </template>
    <main class="lesson">
      <div class="lesson__top">
        <section class="stage panel" aria-label="Scene">
          <div class="stage__bar">
            <PacketHeading v-if="view === 'packet'" :player="player" :packet="packet" />
            <template v-else>
              <BaseStat :value="player.elapsed" unit="ms" label="Elapsed" />
              <BaseStat :value="`${player.arrived.length}/${player.sent.length}`" label="Messages" />
              <BaseStat v-bind="dataMoved" label="Data moved" />
              <LessonWait :player="player" />
            </template>
            <BaseSegments :model-value="view" label="View" :options="VIEWS" @update:model-value="player.setView($event!)" />
          </div>
          <PacketView v-if="view === 'packet'" :packet="packet" />
          <LessonMessageList v-else-if="view === 'list'" :player="player" />
          <div v-else class="stage__scene">
            <LessonScene class="stage__art" :player="player" :scene="scene" />
            <p class="stage__caption" role="status">{{ player.step.caption }}</p>
          </div>
        </section>
        <LessonInspector v-if="view !== 'packet'" :player="player" />
      </div>
      <section class="dock panel" aria-label="Timeline">
        <LessonControls :player="player">
          <div v-if="player.lesson.whatIf.length" class="dock__what-if">
            <span class="dock__hint">What if</span>
            <BaseSwitch v-for="{ key, label } in player.lesson.whatIf" :key="key" :label="label" :model-value="player.whatIf[key]" @update:model-value="player.setWhatIf(key, $event)" />
          </div>
        </LessonControls>
        <LessonTimeline :player="player" />
      </section>
    </main>
  </AppFrame>
</template>

<style scoped>
.library {
  flex: none;
  display: flex;
  width: 240px;
  padding: 12px;
}

.lesson {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.lesson__top {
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
  gap: 8px 16px;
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
  text-wrap: balance;
}

.dock {
  flex: 1;
  padding: 12px 16px;
}

.dock__what-if {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
}

.dock__hint {
  color: var(--ink-muted);
  font-size: 14px;
}
</style>
