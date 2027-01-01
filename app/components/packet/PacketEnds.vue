<script setup lang="ts">
defineProps<{ player: LessonPlayer }>();
</script>

<template>
  <span class="ends">{{ player.message.from }}<BaseIcon name="arrow" :size="16" />{{ player.message.to }}</span>
</template>

<style scoped>
.ends {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}
</style>
