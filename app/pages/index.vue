<script setup lang="ts">
// A client-side return from the Vue library needs a full document load.
definePageMeta({ layout: false });
onMounted(() => window.location.reload());
</script>

<template>
  <a href="/">How the Internet Works</a>
</template>
