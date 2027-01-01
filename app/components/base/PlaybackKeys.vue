<script setup lang="ts">
defineProps<{ playing: boolean }>();
defineEmits<{ previous: []; toggle: []; next: [] }>();
</script>

<template>
  <div class="keys">
    <button type="button" class="button button--icon" aria-label="Previous step" @click="$emit('previous')"><BaseIcon name="back" /></button>
    <button type="button" class="button button--primary keys__play" :aria-label="playing ? 'Pause' : 'Play'" @click="$emit('toggle')"><BaseIcon :name="playing ? 'pause' : 'play'" :size="22" /></button>
    <button type="button" class="button button--icon" aria-label="Next step" @click="$emit('next')"><BaseIcon name="next" /></button>
    <slot />
  </div>
</template>

<style scoped>
.keys {
  display: flex;
  gap: 4px;
}

.keys__play {
  width: 56px;
  padding: 0;
}
</style>
