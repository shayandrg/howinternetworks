<script setup lang="ts">
const route = useRoute();

useHead({
  link: [{ rel: "canonical", href: () => SITE_URL + route.path.replace(/\/?$/, "/") }],
});
</script>

<template>
  <NuxtPage />
</template>
