<script setup lang="ts">
const { size = 24 } = defineProps<{ size?: number }>();
</script>

<template>
  <svg class="cube" aria-hidden="true" :width="size" :height="size" viewBox="0 0 24 24">
    <path d="M12 2 22 7 12 12 2 7z" fill="#fff" />
    <path d="M2 7l10 5v10L2 17z" fill="#b3b8c0" />
    <path d="M22 7 12 12v10l10-5z" fill="#6f7681" />
  </svg>
</template>

<style scoped>
.cube {
  flex: none;
}
</style>
