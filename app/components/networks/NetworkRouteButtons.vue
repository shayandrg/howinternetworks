<script setup lang="ts">
defineProps<{ networks: NetworksView }>();
</script>

<template>
  <button v-if="networks.alternativeCount > 1" type="button" class="button other" @click="networks.nextAlternative">Other route <span class="other__count mono">{{ networks.alternative + 1 }}/{{ networks.alternativeCount }}</span></button>
  <button type="button" class="button button--primary play" @click="networks.toggle"><BaseIcon :name="networks.isPlaying ? 'pause' : 'play'" :size="18" />{{ networks.isPlaying ? "Pause" : "Play route" }}</button>
</template>

<style scoped>
.other {
  font-weight: 500;
}

.other__count {
  color: var(--ink-soft);
  font-size: 13px;
}

.play {
  width: 124px;
  padding: 0;
}
</style>
