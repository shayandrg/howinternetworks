<script setup>
import { createPlayback } from "@/explorers/playback";
import lesson from "@/explorers/home";
definePageMeta({ layout: "explorer" });
useHead({ title: "How the Internet Works", titleTemplate: "%s" });
const { mobile, view, model } = useExplorer(() => createPlayback(lesson, navigateTo), true);
const route = useRoute();
watch(
  () => route.hash,
  () => model.value.mount(),
);
onNuxtReady(() => {
  if (location.hash) model.value.mount();
});
</script>
<template>
  <ExplorerHomeMobileView v-if="mobile" :v="view" />
  <ExplorerHomeView v-else :v="view" />
</template>
