<script setup lang="ts">
defineProps<{ player: LessonPlayer }>();
</script>

<template>
  <div class="controls">
    <PlaybackKeys :playing="player.isPlaying" @previous="player.previous" @toggle="player.toggle" @next="player.next">
      <button type="button" class="button controls__speed mono" :aria-label="`Speed, now ${player.speed} times`" @click="player.changeSpeed">{{ player.speed }}×</button>
    </PlaybackKeys>
    <slot />
  </div>
</template>

<style scoped>
.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-bottom: 14px;
}

.controls__speed {
  width: 48px;
  padding: 0;
  font-weight: 400;
}
</style>
