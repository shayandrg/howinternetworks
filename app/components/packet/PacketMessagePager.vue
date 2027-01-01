<script setup lang="ts">
defineProps<{ player: LessonPlayer }>();
</script>

<template>
  <BasePager label="Message" :text="`${player.sent.indexOf(player.message) + 1}/${player.sent.length}`" @previous="player.previousMessage" @next="player.nextMessage" />
</template>
